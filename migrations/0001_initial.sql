-- Cert Path progress database (Cloudflare D1, SQLite).
-- Every row belongs to one user: the email Cloudflare Access signed in.
-- Apply once: paste this file in the D1 Console in the Cloudflare dashboard, or run
--   npx wrangler d1 migrations apply cert-path --remote

-- Every answer ever given: in practice, mistakes review or an exam. One row per attempt.
CREATE TABLE answers (
  id          TEXT PRIMARY KEY,           -- event id from the browser, so a retry never duplicates
  user        TEXT NOT NULL,
  cert        TEXT NOT NULL,              -- gh-300
  question    TEXT NOT NULL,              -- gh-300-pdf-12
  version     TEXT NOT NULL DEFAULT '',   -- fingerprint of the question when it was answered
  question_set TEXT NOT NULL DEFAULT '',  -- source file, such as certyiq
  domain      TEXT NOT NULL DEFAULT '',
  chosen      TEXT NOT NULL,              -- JSON array of option indexes, [1] or [0,2]
  correct     INTEGER NOT NULL,           -- 1 or 0
  mode        TEXT NOT NULL,              -- practice, mistakes, exam, check
  session     TEXT,                       -- practice session or exam id
  answered_at TEXT NOT NULL               -- ISO 8601
);
CREATE INDEX answers_by_question ON answers (user, question, answered_at);
CREATE INDEX answers_by_session ON answers (user, session);

-- Running totals per question, kept in step with answers. This is what the site reads.
CREATE TABLE question_stats (
  user          TEXT NOT NULL,
  question      TEXT NOT NULL,
  cert          TEXT NOT NULL,
  right_count   INTEGER NOT NULL DEFAULT 0,
  wrong_count   INTEGER NOT NULL DEFAULT 0,
  last_correct  INTEGER,
  last_at       TEXT,
  PRIMARY KEY (user, question)
);

-- Exam attempts. Each attempt keeps its questions and answers in exam_items.
CREATE TABLE exams (
  id            TEXT PRIMARY KEY,
  user          TEXT NOT NULL,
  cert          TEXT NOT NULL,
  started_at    TEXT,
  finished_at   TEXT NOT NULL,
  minutes       INTEGER,                  -- time allowed
  seconds_used  INTEGER,
  time_up       INTEGER NOT NULL DEFAULT 0,
  score         INTEGER NOT NULL,
  correct       INTEGER NOT NULL,
  total         INTEGER NOT NULL,
  passing_score INTEGER NOT NULL DEFAULT 700,
  passed        INTEGER NOT NULL,
  by_domain     TEXT NOT NULL DEFAULT '{}', -- JSON: {"domain": [right, total]}
  filters       TEXT NOT NULL DEFAULT '{}', -- JSON: skill areas and question sources used
  imported      INTEGER NOT NULL DEFAULT 0  -- 1 when it came from browser-only progress
);
CREATE INDEX exams_by_cert ON exams (user, cert, finished_at);

CREATE TABLE exam_items (
  exam_id   TEXT NOT NULL,
  position  INTEGER NOT NULL,
  question  TEXT NOT NULL,
  version   TEXT NOT NULL DEFAULT '',
  chosen    TEXT NOT NULL,
  correct   INTEGER NOT NULL,
  flagged   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (exam_id, position)
);

-- Topics marked as studied.
CREATE TABLE topics (
  user       TEXT NOT NULL,
  topic      TEXT NOT NULL,               -- gh-300/copilot-features/agent-mode
  studied_at TEXT NOT NULL,
  PRIMARY KEY (user, topic)
);

-- Uploads of browser-only progress, so the same upload is never counted twice.
CREATE TABLE imports (
  id          TEXT PRIMARY KEY,
  user        TEXT NOT NULL,
  imported_at TEXT NOT NULL
);
