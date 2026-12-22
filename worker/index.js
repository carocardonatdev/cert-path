// Cert Path API: saves study progress in Cloudflare D1.
//
// Only /api/* reaches this Worker (see run_worker_first in wrangler.jsonc); every other path is a
// static file from dist/. Cloudflare Access signs the user in before any request arrives, and this
// Worker checks the Access token again, so the API never trusts a header it cannot verify.
//
// Routes
//   GET  /api/state          progress in the same shape the site keeps in the browser
//   POST /api/events         answers, finished exams and studied topics, sent in batches
//   GET  /api/exams/:id      one exam attempt with its questions and answers
//   POST /api/import         progress that was only in the browser, uploaded once
//   GET  /api/export         everything, as a JSON backup

const MAX_EVENTS = 500;
const MAX_TEXT = 200;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    try {
      const user = await signedInUser(request, env);
      const route = `${request.method} ${url.pathname.replace(/\/+$/, "")}`;

      if (route === "GET /api/state") return json(await readState(env.DB, user));
      if (route === "POST /api/events") return json(await saveEvents(env.DB, user, await body(request)));
      if (route === "POST /api/import") return json(await importProgress(env.DB, user, await body(request)));
      if (route === "GET /api/export") return json(await exportAll(env.DB, user), 200, { "content-disposition": "attachment; filename=cert-path-backup.json" });
      const exam = route.match(/^GET \/api\/exams\/([\w:-]{1,80})$/);
      if (exam) return json(await readExam(env.DB, user, exam[1]));

      throw new HttpError(404, "There is no such API route.");
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status);
      console.error(error);
      return json({ error: "Something went wrong saving your progress. Try again." }, 500);
    }
  }
};

// Sign-in -------------------------------------------------------------------

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

let cachedKeys = null;
let cachedAt = 0;

async function signedInUser(request, env) {
  // Local development only: set DEV_USER in .dev.vars (never in wrangler.jsonc).
  if (env.DEV_USER) return env.DEV_USER.toLowerCase();

  const team = (env.ACCESS_TEAM_DOMAIN ?? "").replace(/\/+$/, "");
  const audience = env.ACCESS_AUD ?? "";
  if (!team || !audience || !env.DB) {
    throw new HttpError(503, "Saving to the database is not set up yet. Progress stays in this browser.");
  }

  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token) throw new HttpError(401, "You are not signed in with Cloudflare Access.");

  const payload = await verifyAccessToken(token, team, audience);
  const email = String(payload.email ?? "").toLowerCase();
  if (!email) throw new HttpError(403, "The sign-in token has no email.");

  const allowed = (env.ALLOWED_EMAILS ?? "").split(",").map(e => e.trim().toLowerCase()).filter(Boolean);
  if (allowed.length && !allowed.includes(email)) throw new HttpError(403, "This account cannot use Cert Path.");
  return email;
}

async function verifyAccessToken(token, team, audience) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new HttpError(401, "The sign-in token is not valid.");
  const [head, claims, signature] = parts;
  let header, payload;
  try {
    header = JSON.parse(text(base64url(head)));
    payload = JSON.parse(text(base64url(claims)));
  } catch {
    throw new HttpError(401, "The sign-in token is not valid.");
  }
  if (header.alg !== "RS256") throw new HttpError(401, "The sign-in token is not valid.");

  let key = (await accessKeys(team, false)).find(k => k.kid === header.kid);
  key ??= (await accessKeys(team, true)).find(k => k.kid === header.kid);
  if (!key) throw new HttpError(401, "The sign-in token is not valid.");

  const publicKey = await crypto.subtle.importKey("jwk", { kty: key.kty, n: key.n, e: key.e, alg: "RS256", ext: true },
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", publicKey, base64url(signature), new TextEncoder().encode(`${head}.${claims}`));
  const now = Math.floor(Date.now() / 1000);
  const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!ok || payload.iss !== team || !audiences.includes(audience) || !(payload.exp > now) || (payload.nbf && payload.nbf > now + 60)) {
    throw new HttpError(401, "The sign-in token is not valid or has expired. Reload the page.");
  }
  return payload;
}

async function accessKeys(team, refresh) {
  if (!refresh && cachedKeys && Date.now() - cachedAt < 3600_000) return cachedKeys;
  const response = await fetch(`${team}/cdn-cgi/access/certs`);
  if (!response.ok) throw new HttpError(503, "Could not check the sign-in right now. Try again.");
  cachedKeys = (await response.json()).keys ?? [];
  cachedAt = Date.now();
  return cachedKeys;
}

function base64url(value) {
  const b64 = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(b64), c => c.charCodeAt(0));
}

const text = bytes => new TextDecoder().decode(bytes);

// Reading ---------------------------------------------------------------------

async function readState(db, user) {
  const [stats, exams, topics] = await db.batch([
    db.prepare("SELECT question, right_count, wrong_count, last_correct, last_at FROM question_stats WHERE user = ?").bind(user),
    db.prepare(`SELECT id, cert, started_at, finished_at, minutes, seconds_used, time_up, score, correct, total, passing_score, passed, by_domain, filters, imported
                FROM exams WHERE user = ? ORDER BY finished_at`).bind(user),
    db.prepare("SELECT topic, studied_at FROM topics WHERE user = ?").bind(user)
  ]);

  const answers = {};
  for (const s of stats.results) {
    answers[s.question] = { right: s.right_count, wrong: s.wrong_count, last: s.last_correct ? "right" : "wrong", at: (s.last_at ?? "").slice(0, 10) };
  }
  return {
    user,
    answers,
    exams: exams.results.map(examRow),
    topics: Object.fromEntries(topics.results.map(t => [t.topic, t.studied_at]))
  };
}

function examRow(e) {
  return {
    id: e.id,
    cert: e.cert,
    date: e.finished_at,
    startedAt: e.started_at,
    minutes: e.minutes,
    secondsUsed: e.seconds_used,
    timeUp: !!e.time_up,
    score: e.score,
    correct: e.correct,
    total: e.total,
    passingScore: e.passing_score,
    passed: !!e.passed,
    byDomain: parse(e.by_domain, {}),
    filters: parse(e.filters, {}),
    imported: !!e.imported
  };
}

async function readExam(db, user, id) {
  const exam = await db.prepare("SELECT * FROM exams WHERE id = ? AND user = ?").bind(id, user).first();
  if (!exam) throw new HttpError(404, "That exam attempt does not exist.");
  const items = await db.prepare("SELECT position, question, version, chosen, correct, flagged FROM exam_items WHERE exam_id = ? ORDER BY position").bind(id).all();
  return {
    ...examRow(exam),
    items: items.results.map(i => ({ question: i.question, version: i.version, chosen: parse(i.chosen, []), correct: !!i.correct, flagged: !!i.flagged }))
  };
}

async function exportAll(db, user) {
  const [answers, exams, items, topics] = await db.batch([
    db.prepare("SELECT * FROM answers WHERE user = ? ORDER BY answered_at").bind(user),
    db.prepare("SELECT * FROM exams WHERE user = ? ORDER BY finished_at").bind(user),
    db.prepare("SELECT i.* FROM exam_items i JOIN exams e ON e.id = i.exam_id WHERE e.user = ? ORDER BY i.exam_id, i.position").bind(user),
    db.prepare("SELECT * FROM topics WHERE user = ?").bind(user)
  ]);
  return { exportedAt: new Date().toISOString(), user, answers: answers.results, exams: exams.results, examItems: items.results, topics: topics.results };
}

// Writing ---------------------------------------------------------------------

async function saveEvents(db, user, input) {
  const events = Array.isArray(input?.events) ? input.events : [];
  if (events.length > MAX_EVENTS) throw new HttpError(413, `Send at most ${MAX_EVENTS} events at a time.`);

  const accepted = [];
  const rejected = [];
  for (const event of events) {
    try {
      if (event?.type === "answer") await saveAnswer(db, user, cleanAnswer(event));
      else if (event?.type === "exam") await saveExam(db, user, cleanExam(event));
      else if (event?.type === "topic") await saveTopic(db, user, event);
      else throw new HttpError(400, "unknown event type");
      accepted.push(event.id);
    } catch (error) {
      if (!(error instanceof HttpError)) throw error;
      rejected.push({ id: event?.id, error: error.message });
    }
  }
  return { accepted, rejected };
}

function cleanAnswer(e) {
  return {
    id: id(e.id),
    cert: slug(e.cert),
    question: name(e.question),
    version: short(e.version),
    set: short(e.set),
    domain: short(e.domain),
    chosen: indexes(e.chosen),
    correct: e.correct ? 1 : 0,
    mode: ["practice", "mistakes", "exam", "check"].includes(e.mode) ? e.mode : "practice",
    session: e.session ? id(e.session) : null,
    at: date(e.at)
  };
}

function cleanExam(e) {
  const items = Array.isArray(e.items) ? e.items.slice(0, 500) : [];
  const total = int(e.total, 1, 1000);
  return {
    id: id(e.id),
    cert: slug(e.cert),
    startedAt: e.startedAt ? date(e.startedAt) : null,
    finishedAt: date(e.finishedAt ?? e.date),
    minutes: e.minutes == null ? null : int(e.minutes, 0, 1000),
    secondsUsed: e.secondsUsed == null ? null : int(e.secondsUsed, 0, 100000),
    timeUp: e.timeUp ? 1 : 0,
    score: int(e.score, 0, 1000),
    correct: int(e.correct, 0, total),
    total,
    passingScore: int(e.passingScore ?? 700, 0, 1000),
    passed: e.passed ? 1 : 0,
    byDomain: JSON.stringify(e.byDomain ?? {}).slice(0, 4000),
    filters: JSON.stringify(e.filters ?? {}).slice(0, 4000),
    items: items.map((i, position) => ({
      position,
      question: name(i.question),
      version: short(i.version),
      set: short(i.set),
      domain: short(i.domain),
      chosen: indexes(i.chosen),
      correct: i.correct ? 1 : 0,
      flagged: i.flagged ? 1 : 0
    }))
  };
}

async function saveAnswer(db, user, a) {
  const inserted = await db.prepare(`INSERT OR IGNORE INTO answers (id, user, cert, question, version, question_set, domain, chosen, correct, mode, session, answered_at)
                                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(a.id, user, a.cert, a.question, a.version, a.set, a.domain, JSON.stringify(a.chosen), a.correct, a.mode, a.session, a.at).run();
  if (inserted.meta.changes) await addToStats(db, user, a.cert, a.question, a.correct, 1 - a.correct, a.correct, a.at);
}

async function addToStats(db, user, cert, question, right, wrong, lastCorrect, at) {
  await statsStatement(db, user, cert, question, right, wrong, lastCorrect, at).run();
}

function statsStatement(db, user, cert, question, right, wrong, lastCorrect, at) {
  return db.prepare(`INSERT INTO question_stats (user, question, cert, right_count, wrong_count, last_correct, last_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT (user, question) DO UPDATE SET
                      right_count = right_count + excluded.right_count,
                      wrong_count = wrong_count + excluded.wrong_count,
                      last_correct = CASE WHEN question_stats.last_at IS NULL OR excluded.last_at >= question_stats.last_at
                                          THEN excluded.last_correct ELSE question_stats.last_correct END,
                      last_at = MAX(COALESCE(question_stats.last_at, ''), excluded.last_at)`)
    .bind(user, question, cert, right, wrong, lastCorrect, at);
}

async function saveExam(db, user, e) {
  const inserted = await db.prepare(`INSERT OR IGNORE INTO exams (id, user, cert, started_at, finished_at, minutes, seconds_used, time_up, score, correct, total, passing_score, passed, by_domain, filters)
                                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(e.id, user, e.cert, e.startedAt, e.finishedAt, e.minutes, e.secondsUsed, e.timeUp, e.score, e.correct, e.total, e.passingScore, e.passed, e.byDomain, e.filters).run();
  if (!inserted.meta.changes) return;

  if (e.items.length) {
    await db.batch(e.items.map(i => db.prepare(`INSERT OR IGNORE INTO exam_items (exam_id, position, question, version, chosen, correct, flagged)
                                                VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .bind(e.id, i.position, i.question, i.version, JSON.stringify(i.chosen), i.correct, i.flagged)));
  }
  for (const i of e.items) {
    await saveAnswer(db, user, {
      id: `${e.id}:${i.position}`, cert: e.cert, question: i.question, version: i.version, set: i.set, domain: i.domain,
      chosen: i.chosen, correct: i.correct, mode: "exam", session: e.id, at: e.finishedAt
    });
  }
}

async function saveTopic(db, user, e) {
  const topic = name(e.topic);
  if (e.done === false) {
    await db.prepare("DELETE FROM topics WHERE user = ? AND topic = ?").bind(user, topic).run();
  } else {
    await db.prepare(`INSERT INTO topics (user, topic, studied_at) VALUES (?, ?, ?)
                      ON CONFLICT (user, topic) DO UPDATE SET studied_at = excluded.studied_at`)
      .bind(user, topic, date(e.at)).run();
  }
}

// Everything is checked first and written in one batch, which D1 runs as a single transaction,
// so a failed import leaves nothing behind and can simply be sent again.
async function importProgress(db, user, input) {
  const importId = id(input?.id);
  const done = await db.prepare("SELECT 1 FROM imports WHERE id = ? AND user = ?").bind(importId, user).first();
  if (done) return { imported: false, reason: "already imported" };

  const statements = [db.prepare("INSERT INTO imports (id, user, imported_at) VALUES (?, ?, ?)").bind(importId, user, new Date().toISOString())];
  const answers = Object.entries(input.answers ?? {});
  for (const [question, a] of answers) {
    statements.push(statsStatement(db, user, slug(String(question).split("/")[0]), name(question),
      int(a.right ?? 0, 0, 100000), int(a.wrong ?? 0, 0, 100000), a.last === "right" ? 1 : 0, a.at ? date(a.at) : new Date().toISOString()));
  }
  const exams = input.exams ?? [];
  for (const e of exams) {
    const finished = date(e.date);
    const total = int(e.total, 1, 1000);
    const examId = `import-${slug(e.cert)}-${finished.replace(/\D/g, "")}`;
    statements.push(db.prepare(`INSERT OR IGNORE INTO exams (id, user, cert, finished_at, score, correct, total, passed, by_domain, imported)
                                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`)
      .bind(examId, user, slug(e.cert), finished, int(e.score, 0, 1000), int(e.correct, 0, total), total, e.passed ? 1 : 0, JSON.stringify(e.byDomain ?? {}).slice(0, 4000)));
  }
  const topics = Object.entries(input.topics ?? {});
  for (const [topic, at] of topics) {
    statements.push(db.prepare("INSERT OR IGNORE INTO topics (user, topic, studied_at) VALUES (?, ?, ?)").bind(user, name(topic), date(at)));
  }
  await db.batch(statements);
  return { imported: true, questions: answers.length, exams: exams.length, topics: topics.length };
}

// Validation --------------------------------------------------------------------

function id(value) {
  const s = String(value ?? "");
  if (!/^[\w:.-]{1,80}$/.test(s)) throw new HttpError(400, "invalid id");
  return s;
}

function slug(value) {
  const s = String(value ?? "");
  if (!/^[a-z0-9-]{1,40}$/.test(s)) throw new HttpError(400, "invalid certification");
  return s;
}

function name(value) {
  const s = String(value ?? "");
  if (!s || s.length > MAX_TEXT || /[\u0000-\u001f]/.test(s)) throw new HttpError(400, "invalid name");
  return s;
}

const short = value => String(value ?? "").slice(0, MAX_TEXT);

function indexes(value) {
  if (!Array.isArray(value) || value.length > 10 || !value.every(n => Number.isInteger(n) && n >= 0 && n < 26)) throw new HttpError(400, "invalid answer");
  return value;
}

function int(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new HttpError(400, "invalid number");
  return Math.min(max, Math.max(min, Math.round(n)));
}

function date(value) {
  const d = new Date(value ?? Date.now());
  if (Number.isNaN(d.getTime())) throw new HttpError(400, "invalid date");
  return d.toISOString();
}

const parse = (value, fallback) => { try { return JSON.parse(value); } catch { return fallback; } };

async function body(request) {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) throw new HttpError(415, "Send JSON.");
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "The request is not valid JSON.");
  }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
