// Knowledge checks, practice exams and progress. Notes are readable without this file.

// Storage

const KEY = "cert-path:v1";
const EMPTY = () => ({ answers: {}, exams: [], topics: {} });
const state = load();

function load() {
  try {
    return { ...EMPTY(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return EMPTY();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode: progress lasts until the tab is closed.
  }
}

// Sync with the database
//
// Every change is saved in this browser first, then queued as an event and sent to /api/events.
// Events have their own id, so sending one twice never counts it twice. When the API is not set
// up (local preview, or no database yet), the site keeps working with browser storage only.

const OUTBOX = "cert-path:outbox";
const IMPORT_ID = "cert-path:import-id";
const sync = { mode: "connecting", user: "", pending: 0, error: "" };
let outbox = (() => { try { return JSON.parse(localStorage.getItem(OUTBOX) ?? "[]"); } catch { return []; } })();
let flushing = null;

const uid = () => crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

function queue(event) {
  outbox.push({ id: uid(), ...event });
  saveOutbox();
  flushSoon();
}

function saveOutbox() {
  try { localStorage.setItem(OUTBOX, JSON.stringify(outbox)); } catch { /* ignore */ }
  sync.pending = outbox.length;
  showSync();
}

let flushTimer = null;
function flushSoon() {
  clearTimeout(flushTimer);
  flushTimer = setTimeout(() => flush(), 400);
}

async function api(path, options = {}) {
  const response = await fetch(`api/${path}`, {
    credentials: "same-origin",
    ...options,
    headers: options.body ? { "content-type": "application/json" } : {}
  });
  const type = response.headers.get("content-type") ?? "";
  const data = type.includes("application/json") ? await response.json() : null;
  if (!response.ok || !data) {
    const error = new Error(data?.error ?? `HTTP ${response.status}`);
    error.status = data ? response.status : 404;
    throw error;
  }
  return data;
}

async function flush() {
  if (sync.mode !== "server" || !outbox.length) return;
  if (flushing) return flushing;
  flushing = (async () => {
    try {
      while (outbox.length) {
        const batch = outbox.slice(0, 100);
        const result = await api("events", { method: "POST", body: JSON.stringify({ events: batch }) });
        const done = new Set([...result.accepted, ...result.rejected.map(r => r.id)]);
        if (result.rejected.length) console.warn("Cert Path: some events were rejected", result.rejected);
        outbox = outbox.filter(e => !done.has(e.id));
        saveOutbox();
      }
      sync.error = "";
    } catch (error) {
      sync.error = navigator.onLine === false ? "offline" : error.message;
    } finally {
      flushing = null;
      showSync();
    }
  })();
  return flushing;
}

async function startSync() {
  try {
    const remote = await api("state");
    sync.mode = "server";
    sync.user = remote.user;
    await flush();
    await uploadBrowserProgress(remote, false);
    const fresh = await api("state");
    state.answers = fresh.answers;
    state.exams = mergeExams(fresh.exams, state.exams);
    state.topics = fresh.topics;
    applyPending();
    save();
    refreshAll();
  } catch (error) {
    sync.mode = error.status === 401 || error.status === 403 ? "signed-out" : "local";
    sync.error = error.status === 503 || error.status === 404 ? "" : error.message;
  }
  showSync();
}

// Exams finished here keep their questions locally, so a review works even offline.
function mergeExams(remote, local) {
  const byId = new Map(local.filter(e => e.id).map(e => [e.id, e]));
  const merged = remote.map(e => ({ ...e, items: byId.get(e.id)?.items }));
  const known = new Set(remote.map(e => e.id));
  return [...merged, ...local.filter(e => e.id && !known.has(e.id) && outbox.some(o => o.id === e.id || o.examId === e.id))];
}

// Events not yet accepted by the server are applied again on top of the server state.
function applyPending() {
  for (const e of outbox) {
    if (e.type === "answer") addAnswer(e.question, e.correct);
    if (e.type === "exam") e.items.forEach(i => addAnswer(i.question, i.correct));
    if (e.type === "topic") e.done === false ? delete state.topics[e.topic] : state.topics[e.topic] = e.at;
  }
}

function addAnswer(question, ok) {
  const previous = state.answers[question] ?? { right: 0, wrong: 0 };
  state.answers[question] = { right: previous.right + (ok ? 1 : 0), wrong: previous.wrong + (ok ? 0 : 1), last: ok ? "right" : "wrong", at: today() };
}

// Progress that existed only in this browser is uploaded once.
async function uploadBrowserProgress(remote, force) {
  const hasLocal = Object.keys(state.answers).length || state.exams.length || Object.keys(state.topics).length;
  if (!hasLocal) return null;
  let importId = localStorage.getItem(IMPORT_ID);
  if (importId && !force) return null;
  const remoteEmpty = !Object.keys(remote?.answers ?? {}).length && !(remote?.exams ?? []).length;
  if (!force && !remoteEmpty) {
    // The account already has progress: do not add this browser's totals on top automatically.
    localStorage.setItem(IMPORT_ID, "skipped");
    return null;
  }
  importId = uid();
  const local = { answers: state.answers, exams: state.exams.filter(e => !e.id), topics: state.topics };
  const result = await api("import", { method: "POST", body: JSON.stringify({ id: importId, ...local }) });
  localStorage.setItem(IMPORT_ID, importId);
  return result;
}

function showSync() {
  const text = sync.mode === "server"
    ? sync.error === "offline" ? `Offline. ${sync.pending} change${sync.pending === 1 ? "" : "s"} will sync when you are back online.`
      : sync.error ? `Could not sync: ${sync.error}. Changes are kept in this browser and will be sent again.`
      : sync.pending ? "Saving…" : `Progress saved to your account (${sync.user}).`
    : sync.mode === "signed-out" ? "Not signed in: progress is saved in this browser only. Reload the page to sign in."
    : sync.mode === "connecting" ? "Progress is saved in this browser."
    : "Progress is saved in this browser.";
  document.querySelectorAll("[data-sync-status]").forEach(n => { n.textContent = text; n.dataset.mode = sync.mode; });
  document.querySelectorAll("[data-server-only]").forEach(n => { n.hidden = sync.mode !== "server"; });
}

window.addEventListener("online", () => { sync.error = ""; flush(); });
const refreshers = [];
const refreshAll = () => refreshers.forEach(f => f());

// Helpers

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "html") node.innerHTML = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child !== null && child !== undefined && child !== false) node.append(child);
  }
  return node;
}

const button = (text, onclick, extra = {}) => el("button", { type: "button", class: "button button-small", onclick, ...extra }, text);
const LETTERS = "ABCDEFGH";
const escape = text => text.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Small Markdown subset for questions and explanations: code blocks, `code`, **bold**, links and line breaks. */
function rich(text) {
  const parts = text.split(/```[a-z]*\n?([\s\S]*?)```/);
  return parts.map((part, i) => {
    if (i % 2 === 1) return `<pre><code>${escape(part.replace(/\n$/, ""))}</code></pre>`;
    return escape(part)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  }).join("");
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const sameSet = (a, b) => a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);
const today = () => new Date().toLocaleDateString("en-CA");

// Knowledge checks inside the notes: ```quiz blocks. Several "+" options make a multiple-answer question.

for (const code of document.querySelectorAll("pre > code.language-quiz")) {
  const blocks = code.textContent.replace(/\n$/, "").split(/\n\s*\n/).map(b => b.split("\n").map(l => l.trim()).filter(Boolean)).filter(b => b.length);
  const name = `q${Math.random().toString(36).slice(2)}`;
  let firstTry = 0;
  let answered = 0;
  const score = el("p", { class: "status", role: "status" });
  const questions = blocks.map((lines, qi) => {
    const options = lines.filter(l => /^[-+] /.test(l)).map(l => ({ text: l.slice(2), right: l.startsWith("+") }));
    const right = options.map((o, i) => o.right ? i : -1).filter(i => i >= 0);
    const multiple = right.length > 1;
    const explanation = lines.filter(l => l.startsWith("> ")).map(l => l.slice(2)).join(" ");
    const feedback = el("div", { class: "feedback", hidden: true });
    const inputs = options.map((o, oi) => el("input", { type: multiple ? "checkbox" : "radio", name: `${name}-${qi}`, value: oi }));
    const labels = options.map((o, oi) => el("label", { class: "choice" }, inputs[oi], el("span", { class: "letter" }, LETTERS[oi]), el("span", { html: rich(o.text) })));
    let tried = false;
    const check = () => {
      const chosen = inputs.filter(i => i.checked).map(i => Number(i.value));
      if (!chosen.length) return;
      const ok = sameSet(chosen, right);
      labels.forEach((label, i) => {
        label.classList.toggle("right", right.includes(i));
        label.classList.toggle("wrong", chosen.includes(i) && !right.includes(i));
      });
      feedback.hidden = false;
      feedback.className = `feedback ${ok ? "ok" : "bad"}`;
      feedback.innerHTML = `<p><strong>${ok ? "Correct." : `Not quite. Answer: ${right.map(i => LETTERS[i]).join(", ")}.`}</strong></p>${explanation ? rich(explanation) : ""}`;
      if (!tried) {
        tried = true;
        answered++;
        if (ok) firstTry++;
        if (answered === blocks.length) score.textContent = `${firstTry} of ${blocks.length} right on the first try.`;
      }
    };
    if (!multiple) inputs.forEach(i => i.addEventListener("change", check));
    return el("fieldset", { class: "question" },
      el("legend", { html: `${qi + 1}. ${rich(lines[0].replace(/^\?\s*/, "")).replace(/^<p>|<\/p>$/g, "")}` }),
      multiple ? el("p", { class: "hint" }, `Choose ${right.length} answers.`) : null,
      labels,
      multiple ? el("p", { class: "controls" }, button("Check", check)) : null,
      feedback);
  });
  code.parentElement.replaceWith(el("div", { class: "widget quiz" }, el("p", { class: "widget-title" }, "Knowledge check"), questions, score));
}

// Topic pages

const topicPage = document.querySelector("[data-topic-page]");
if (topicPage) {
  const id = topicPage.dataset.topicPage;
  const status = document.querySelector("[data-topic-status]");
  const done = document.querySelector("[data-topic-done]");
  const show = () => {
    if (state.topics[id]) {
      status.textContent = `Studied on ${String(state.topics[id]).slice(0, 10)}.`;
      done.textContent = "Studied ✓";
    }
  };
  done.addEventListener("click", () => {
    state.topics[id] = new Date().toISOString();
    save();
    queue({ type: "topic", topic: id, done: true, at: state.topics[id] });
    show();
  });
  show();
  refreshers.push(show);
}

// Cert page: tabs, folds and topic progress per skill area -------------------

const tabs = document.querySelector("[data-tabs]");
if (tabs) {
  const panels = [...document.querySelectorAll("[data-panel]")];
  const buttons = [...tabs.querySelectorAll("[data-tab]")];
  const show = (id, focus) => {
    const panel = panels.find(p => p.dataset.panel === id) ?? panels[0];
    panels.forEach(p => { p.hidden = p !== panel; });
    buttons.forEach(b => {
      const on = b.dataset.tab === panel.dataset.panel;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    return panel;
  };
  // A link to a section, a skill area or a sub-section opens its tab (and its fold).
  const openHash = () => {
    const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    const panel = show(target?.closest("[data-panel]")?.dataset.panel ?? "skill-areas");
    if (target && target !== panel) {
      target.querySelectorAll("details").forEach((d, i) => { if (i === 0) d.open = true; });
      target.closest("details")?.setAttribute("open", "");
      if (target.matches("details")) target.open = true;
      target.scrollIntoView({ block: "start" });
    }
  };
  tabs.hidden = false;
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => {
      show(b.dataset.tab);
      history.replaceState(null, "", location.pathname + (b.dataset.tab === "skill-areas" ? "" : `#${b.dataset.tab}`));
    });
    b.addEventListener("keydown", e => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) show(buttons[(i + step + buttons.length) % buttons.length].dataset.tab, true);
    });
  });
  window.addEventListener("hashchange", openHash);
  openHash();
}

for (const button of document.querySelectorAll("[data-toggle-folds]")) {
  const panel = button.closest("[data-panel], section");
  const folds = () => [...panel.querySelectorAll("details")];
  const label = () => { button.textContent = folds().every(d => d.open) ? "Collapse all" : "Expand all"; };
  button.addEventListener("click", () => {
    const open = !folds().every(d => d.open);
    folds().forEach(d => { d.open = open; });
    label();
  });
  panel.addEventListener("toggle", label, true);
}

const markDomains = () => {
  for (const node of document.querySelectorAll("[data-domain-topics]")) {
    const slug = node.dataset.domainTopics;
    const items = [...document.querySelectorAll(`#${CSS.escape(slug)} [data-topic]`)];
    const done = items.filter(i => state.topics[i.dataset.topic]).length;
    node.textContent = `${done} / ${items.length} topics studied`;
    document.querySelector(`[data-domain-bar="${CSS.escape(slug)}"]`)?.style.setProperty("--done", items.length ? done / items.length : 0);
  }
};
refreshers.push(markDomains);

const markTopics = () => {
  for (const item of document.querySelectorAll("[data-topic]")) item.classList.toggle("is-done", !!state.topics[item.dataset.topic]);
};
markTopics();
markDomains();
refreshers.push(markTopics);

// Stats on the home, certification and progress pages

const answersOf = cert => Object.entries(state.answers).filter(([id]) => id.startsWith(`${cert}-`)).map(([, a]) => a);
const examsOf = cert => state.exams.filter(e => e.cert === cert);
const mistakesOf = cert => Object.entries(state.answers).filter(([id, a]) => id.startsWith(`${cert}-`) && a.last === "wrong").map(([id]) => id);

function renderStats() {
for (const box of document.querySelectorAll("[data-cert-stats]")) {
  const cert = box.dataset.certStats;
  const answers = answersOf(cert);
  const set = (name, value) => box.querySelectorAll(`[data-stat="${name}"]`).forEach(n => { n.textContent = value; });
  set("seen", `${answers.length} / ${box.dataset.total}`);
  set("accuracy", answers.length ? `${Math.round(answers.filter(a => a.last === "right").length / answers.length * 100)}%` : "–");
  const best = Math.max(...examsOf(cert).map(e => e.score), -1);
  set("best", best >= 0 ? best : "–");
  set("mistakes", mistakesOf(cert).length);
  const topicsDone = Object.keys(state.topics).filter(id => id.startsWith(`${cert}/`)).length;
  box.querySelectorAll('[data-stat="topics"]').forEach(n => { n.textContent = n.textContent.replace(/^\d+/, topicsDone); });
}

for (const node of document.querySelectorAll("[data-cert-progress]")) {
  const cert = node.dataset.certProgress;
  const seen = answersOf(cert).length;
  const best = Math.max(...examsOf(cert).map(e => e.score), -1);
  node.textContent = seen ? `${seen} of ${node.dataset.total} answered${best >= 0 ? ` · best exam ${best}` : ""}` : "Not started";
  node.style.setProperty("--done", node.dataset.total > 0 ? seen / node.dataset.total : 0);
}
}
renderStats();
refreshers.push(renderStats);

// Practice and exams

const app = document.querySelector("[data-practice]");
if (app) {
  fetch(`certs/${app.dataset.practice}/questions.json`)
    .then(response => response.json())
    .then(data => startPractice(app, data))
    .catch(() => app.querySelector("[data-setup-note]")?.replaceChildren("The questions did not load. Reload the page to try again."));
}

function startPractice(root, data) {
  const form = root.querySelector("[data-setup]");
  const runner = root.querySelector("[data-runner]");
  const results = root.querySelector("[data-results]");
  const note = root.querySelector("[data-setup-note]");
  const domainTitle = Object.fromEntries(data.domains.map(d => [d.slug, d.title]));
  domainTitle[""] = "Not classified";
  let timer = null;

  const preselect = new URLSearchParams(location.search).get("domain");
  if (preselect) form.querySelectorAll('[name="domain"]').forEach(box => { box.checked = box.value === preselect; });
  if (location.hash === "#exam") form.elements.mode.value = "exam";

  const refreshSetup = () => {
    const mode = form.elements.mode.value;
    root.querySelectorAll("[data-exam-only]").forEach(n => { n.hidden = mode !== "exam"; });
    root.querySelector("[data-mistake-count]").textContent = mistakesOf(data.slug).length;
  };
  form.addEventListener("change", refreshSetup);
  refreshSetup();
  renderHistory();
  refreshers.push(() => { refreshSetup(); renderHistory(); });
  const byId = new Map(data.questions.map(q => [q.id, q]));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const mode = form.elements.mode.value;
    const domains = [...form.querySelectorAll('[name="domain"]:checked')].map(b => b.value);
    const setBoxes = [...form.querySelectorAll('[name="set"]')];
    const sets = setBoxes.filter(b => b.checked).map(b => b.value);
    let pool = data.questions.filter(q => domains.includes(q.domain) && (!setBoxes.length || sets.includes(q.set)));
    if (mode === "mistakes") {
      const wrong = new Set(mistakesOf(data.slug));
      pool = pool.filter(q => wrong.has(q.id));
    }
    if (!pool.length) {
      note.textContent = mode === "mistakes" ? "No mistakes to review in these skill areas and sources. Well done!" : "Choose at least one skill area and one source.";
      return;
    }
    note.textContent = "";
    if (form.elements.shuffle.checked) pool = shuffle(pool);
    const count = Math.max(1, Math.min(Number(form.elements.count.value) || pool.length, pool.length));
    run({ mode, questions: pool.slice(0, count), minutes: Number(form.elements.minutes.value) || data.examMinutes, filters: { domains, sets } });
  });

  // Practice answers are sent one by one; exam answers travel inside the exam event.
  function record(question, chosen, ok, mode, session) {
    addAnswer(question.id, ok);
    if (mode !== "exam") {
      queue({ type: "answer", cert: data.slug, question: question.id, version: question.v, set: question.set, domain: question.domain,
        chosen, correct: ok, mode, session, at: new Date().toISOString() });
    }
  }

  function run(session) {
    const { mode, questions } = session;
    const exam = mode === "exam";
    const chosen = questions.map(() => []);
    const checked = questions.map(() => false);
    const flagged = questions.map(() => false);
    let index = 0;
    let warned = false;
    const deadline = exam ? Date.now() + session.minutes * 60000 : null;
    const sessionId = uid();
    const startedAt = new Date().toISOString();

    form.hidden = true;
    results.hidden = true;
    runner.hidden = false;
    root.querySelector("[data-history-section]").hidden = true;
    window.scrollTo({ top: 0 });

    const clock = el("span", { class: "clock" });
    if (exam) {
      const tick = () => {
        const left = Math.max(0, deadline - Date.now());
        clock.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")} left`;
        clock.classList.toggle("low", left < 5 * 60000);
        if (left === 0) finish(true);
      };
      tick();
      timer = setInterval(tick, 1000);
    }

    const show = () => {
      const q = questions[index];
      const multiple = q.answers.length > 1;
      const inputs = q.options.map((o, i) => {
        const input = el("input", { type: multiple ? "checkbox" : "radio", name: "answer", value: i });
        input.checked = chosen[index].includes(i);
        input.disabled = checked[index];
        input.addEventListener("change", () => {
          chosen[index] = inputs.filter(x => x.checked).map(x => Number(x.value));
          if (exam) nav.replaceChildren(...navButtons());
        });
        return input;
      });
      const labels = q.options.map((o, i) => el("label", { class: "choice" }, inputs[i], el("span", { class: "letter" }, LETTERS[i]), el("span", { html: rich(o) })));
      const feedback = el("div", { class: "feedback", hidden: true });

      const reveal = () => {
        const ok = sameSet(chosen[index], q.answers);
        labels.forEach((label, i) => {
          label.classList.toggle("right", q.answers.includes(i));
          label.classList.toggle("wrong", chosen[index].includes(i) && !q.answers.includes(i));
        });
        feedback.hidden = false;
        feedback.className = `feedback ${ok ? "ok" : "bad"}`;
        feedback.innerHTML = explain(q, ok);
      };

      const check = () => {
        if (!chosen[index].length) return;
        checked[index] = true;
        inputs.forEach(i => { i.disabled = true; });
        record(q, chosen[index], sameSet(chosen[index], q.answers), mode, sessionId);
        save();
        reveal();
        checkButton.hidden = true;
        nextButton.hidden = false;
        nextButton.focus();
      };

      const checkButton = button("Check", check, { class: "button button-small button-main", hidden: exam || checked[index] });
      const nextButton = button(index + 1 < questions.length ? "Next" : exam ? "Review and finish" : "See results",
        () => index + 1 < questions.length ? (index++, show()) : finish(false),
        { class: "button button-small button-main", hidden: !exam && !checked[index] });
      const backButton = exam && index > 0 ? button("Previous", () => { index--; show(); }) : null;
      const flagButton = exam ? button(flagged[index] ? "Unflag" : "Flag for review", () => { flagged[index] = !flagged[index]; show(); }) : null;
      const quit = button(exam ? "Finish exam" : "Stop", () => finish(false), { class: "button button-small button-quiet-danger" });
      const nav = el("div", { class: "qnav" });
      const navButtons = () => questions.map((_, i) => el("button", {
        type: "button",
        class: ["qnav-item", i === index && "current", chosen[i].length && "answered", flagged[i] && "flagged"].filter(Boolean).join(" "),
        "aria-label": `Question ${i + 1}`,
        onclick: () => { index = i; show(); }
      }, String(i + 1)));
      if (exam) nav.replaceChildren(...navButtons());

      runner.replaceChildren(...[
        el("div", { class: "runner-head" },
          el("span", {}, `Question ${index + 1} of ${questions.length}`),
          el("span", { class: "pill" }, domainTitle[q.domain] ?? q.domain),
          exam ? clock : el("span", { class: "status" }, `${checked.filter(Boolean).length} answered`)),
        el("div", { class: "card question-card" },
          el("div", { class: "question-text", html: rich(q.text) }),
          multiple ? el("p", { class: "hint" }, `Choose ${q.answers.length} answers.`) : null,
          el("div", { class: "choices" }, labels),
          feedback,
          el("p", { class: "controls" }, backButton, checkButton, nextButton, flagButton, el("span", { class: "spacer" }), quit)),
        exam ? nav : null,
        el("p", { class: "hint" }, exam ? "Keys: A–H choose, Enter next, ← previous." : "Keys: A–H choose, Enter check and next.")].filter(Boolean));

      if (checked[index]) reveal();
      if (warned) {
        const missing = chosen.filter(c => !c.length).length;
        runner.prepend(el("p", { class: "feedback bad" }, missing
          ? `${missing} ${missing === 1 ? "question has" : "questions have"} no answer and will count as wrong. Press "Finish exam" again to finish.`
          : "All questions answered. Press \"Finish exam\" to see your score."));
      }

      runner.onkeydown = null;
      document.onkeydown = event => {
        if (runner.hidden || event.target.tagName === "INPUT" && event.target.type === "number") return;
        const letter = LETTERS.indexOf(event.key.toUpperCase());
        if (letter >= 0 && letter < inputs.length && !inputs[letter].disabled) {
          inputs[letter].checked = multiple ? !inputs[letter].checked : true;
          inputs[letter].dispatchEvent(new Event("change"));
        } else if (event.key === "Enter") {
          event.preventDefault();
          if (!checkButton.hidden) check();
          else if (!nextButton.hidden) nextButton.click();
        } else if (event.key === "ArrowLeft" && backButton) {
          backButton.click();
        }
      };
    };

    function finish(timeUp) {
      if (exam && !timeUp && chosen.some(c => !c.length) && !warned) {
        warned = true;
        show();
        return;
      }
      clearInterval(timer);
      document.onkeydown = null;
      const answered = questions.map((q, i) => ({ q, chosen: chosen[i], flagged: flagged[i], done: exam ? true : checked[i] })).filter(a => a.done);
      const graded = answered.map(a => ({ ...a, ok: sameSet(a.chosen, a.q.answers) }));
      if (exam) {
        graded.forEach(g => record(g.q, g.chosen, g.ok, "exam", sessionId));
        const correct = graded.filter(g => g.ok).length;
        const byDomain = {};
        graded.forEach(g => {
          byDomain[g.q.domain] ??= [0, 0];
          byDomain[g.q.domain][1]++;
          if (g.ok) byDomain[g.q.domain][0]++;
        });
        const score = Math.round(correct / questions.length * 1000);
        const finishedAt = new Date().toISOString();
        const items = graded.map(g => ({ question: g.q.id, version: g.q.v, set: g.q.set, domain: g.q.domain, chosen: g.chosen, correct: g.ok, flagged: g.flagged }));
        const attempt = {
          id: sessionId, cert: data.slug, date: finishedAt, startedAt, minutes: session.minutes,
          secondsUsed: Math.round((Date.parse(finishedAt) - Date.parse(startedAt)) / 1000), timeUp,
          score, correct, total: questions.length, passingScore: data.passingScore, passed: score >= data.passingScore,
          byDomain, filters: session.filters, items
        };
        state.exams.push(attempt);
        const { date, ...event } = attempt;
        queue({ ...event, type: "exam", id: sessionId, finishedAt: date });
      }
      save();
      showResults(graded, exam, timeUp);
    }

    show();
  }

  function explain(q, ok) {
    const answer = q.answers.map(i => LETTERS[i]).join(", ");
    return `<p><strong>${ok ? "Correct." : `Not quite. The answer is ${answer}.`}</strong></p>`
      + (q.es ? `<div class="explain-es"><span class="lang">ES</span>${rich(q.es)}</div>` : "")
      + (q.en ? `<div class="explain-en"><span class="lang">EN</span>${rich(q.en)}</div>` : "")
      + (q.note ? `<div class="explain-note"><span class="lang">Note</span>${rich(q.note)}</div>` : "");
  }

  function showResults(graded, exam, timeUp, past = null, missing = 0) {
    runner.hidden = true;
    results.hidden = false;
    const correct = graded.filter(g => g.ok).length;
    const total = exam ? graded.length : graded.length;
    const score = total ? Math.round(correct / total * 1000) : 0;
    const passed = score >= data.passingScore;
    const domains = {};
    graded.forEach(g => {
      domains[g.q.domain] ??= [0, 0];
      domains[g.q.domain][1]++;
      if (g.ok) domains[g.q.domain][0]++;
    });
    let onlyWrong = true;
    const review = el("ol", { class: "review" });
    const fillReview = () => review.replaceChildren(...graded.filter(g => !onlyWrong || !g.ok).map(g =>
      el("li", { class: g.ok ? "is-right" : "is-wrong" },
        g.changed ? el("p", { class: "hint" }, "This question was edited after this attempt.") : null,
        el("div", { class: "question-text", html: rich(g.q.text) }),
        el("ul", { class: "review-options" }, g.q.options.map((o, i) => el("li", {
          class: [g.q.answers.includes(i) && "right", g.chosen.includes(i) && !g.q.answers.includes(i) && "wrong"].filter(Boolean).join(" ")
        }, el("span", { class: "letter" }, LETTERS[i]), el("span", { html: rich(o) }),
          g.chosen.includes(i) ? el("span", { class: "yours" }, "your answer") : null))),
        el("div", { class: `feedback ${g.ok ? "ok" : "bad"}`, html: explain(g.q, g.ok) }))));
    fillReview();
    const toggle = button("Show all questions", () => {
      onlyWrong = !onlyWrong;
      toggle.textContent = onlyWrong ? "Show all questions" : "Show only mistakes";
      fillReview();
    });

    results.replaceChildren(
      el("div", { class: `card score-card ${passed ? "pass" : "fail"}` },
        el("p", { class: "status" }, past ? `Attempt from ${new Date(past.date).toLocaleString()}${timeUp ? " (time was up)" : ""}` : timeUp ? "Time is up." : exam ? "Exam finished." : "Practice finished."),
        el("p", { class: "score" }, String(score)),
        el("p", {}, exam ? `${passed ? "Pass" : "Not yet"}: ${data.passingScore} is needed. ${correct} of ${total} right.` : `${correct} of ${total} right.`),
        el("p", { class: "hint" }, "The real exam uses scaled scores; this is a simple percentage out of 1000."),
        missing ? el("p", { class: "hint" }, `${missing} question${missing === 1 ? " is" : "s are"} no longer in the question bank and not shown.`) : null),
      el("h2", { class: "section-title" }, "By skill area"),
      el("table", { class: "domain-table" },
        el("tbody", {}, Object.entries(domains).map(([slug, [c, t]]) => el("tr", {},
          el("td", {}, domainTitle[slug] ?? slug),
          el("td", {}, `${c} / ${t}`),
          el("td", {}, el("span", { class: "bar", style: `--value:${t ? c / t : 0}` })))))),
      el("h2", { class: "section-title" }, "Review"),
      el("p", { class: "controls" }, toggle,
        button("Practice again", () => { results.hidden = true; form.hidden = false; root.querySelector("[data-history-section]").hidden = false; refreshSetup(); renderHistory(); window.scrollTo({ top: 0 }); }, { class: "button button-small button-main" })),
      review);
    if (!graded.some(g => !g.ok)) {
      onlyWrong = false;
      fillReview();
      toggle.hidden = true;
    }
    window.scrollTo({ top: 0 });
  }

  function renderHistory() {
    const list = root.querySelector("[data-history]");
    const exams = examsOf(data.slug).slice().reverse();
    list.replaceChildren(...(exams.length ? exams.map((e, n) => el("li", { class: e.passed ? "pass" : "fail" },
      el("span", { class: "history-score" }, String(e.score)),
      el("span", {}, `Attempt ${exams.length - n} · ${e.correct} / ${e.total}${e.timeUp ? " · time up" : ""}`),
      el("span", { class: "status" }, new Date(e.date).toLocaleString()),
      e.id && !e.imported ? button("Review", () => reviewAttempt(e)) : null)) : [el("li", { class: "empty" }, "No exams yet.")]));
  }

  // Shows an earlier attempt with the answers given then, against today's version of each question.
  async function reviewAttempt(attempt) {
    let items = attempt.items;
    if (!items && sync.mode === "server") {
      try {
        items = (await api(`exams/${encodeURIComponent(attempt.id)}`)).items;
      } catch {
        items = null;
      }
    }
    if (!items) {
      note.textContent = "The details of this attempt are not available here.";
      return;
    }
    const graded = items.map(i => {
      const q = byId.get(i.question);
      return q ? { q, chosen: i.chosen, ok: i.correct, changed: i.version && q.v !== i.version } : null;
    });
    const missing = graded.filter(g => !g).length;
    form.hidden = true;
    showResults(graded.filter(Boolean), true, attempt.timeUp, attempt, missing);
  }
}

// Export and import

document.querySelector("[data-export]")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = el("a", { href: URL.createObjectURL(blob), download: `cert-path-progress-${today()}.json` });
  document.body.append(link);
  link.click();
  link.remove();
});

document.querySelector("[data-import]")?.addEventListener("change", async event => {
  const status = document.querySelector("[data-import-status]");
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (typeof data !== "object" || !data.answers) throw new Error("not a progress file");
    if (sync.mode === "server") {
      // Add the file to the account; the server ignores the same file sent twice.
      const result = await api("import", { method: "POST", body: JSON.stringify({ id: `file-${await fingerprint(data)}`, ...data, exams: (data.exams ?? []).filter(e => !e.id) }) });
      status.textContent = result.imported ? "Progress added to your account. Reloading…" : "This file was already added to your account.";
      if (!result.imported) return;
    } else {
      Object.assign(state, EMPTY(), data);
      save();
      status.textContent = "Progress imported. Reloading…";
    }
    setTimeout(() => location.reload(), 800);
  } catch (error) {
    status.textContent = error.status ? `Could not import: ${error.message}` : "That file is not a Cert Path progress file.";
  }
});

async function fingerprint(data) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(data)));
  return [...new Uint8Array(bytes)].slice(0, 12).map(b => b.toString(16).padStart(2, "0")).join("");
}

// Sends what this browser has to the account, for a browser that had progress before sign-in.
document.querySelector("[data-upload-local]")?.addEventListener("click", async () => {
  const status = document.querySelector("[data-import-status]");
  try {
    localStorage.removeItem(IMPORT_ID);
    const result = await uploadBrowserProgress(null, true);
    status.textContent = result?.imported ? "This browser's progress was added to your account. Reloading…" : "There was nothing new to add.";
    if (result?.imported) setTimeout(() => location.reload(), 800);
  } catch (error) {
    status.textContent = `Could not upload: ${error.message}`;
  }
});

showSync();
startSync();
