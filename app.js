/* ============================================================
   LexiNote · 应用逻辑
   状态管理 → 路由 → 视图渲染 → 练习引擎 → 翻译批改 → 复习建议
   ============================================================ */

/* ---------- 工具 ---------- */
function $(sel) { return document.querySelector(sel); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function flatWords() {
  const out = [];
  VOCAB.stages.forEach(function (st) {
    st.themes.forEach(function (t) {
      t.words.forEach(function (w) { out.push({ w: w, theme: t, stage: st }); });
    });
  });
  return out;
}
function findTheme(id) {
  for (let i = 0; i < VOCAB.stages.length; i++) {
    for (let j = 0; j < VOCAB.stages[i].themes.length; j++) {
      if (VOCAB.stages[i].themes[j].id === id) return VOCAB.stages[i].themes[j];
    }
  }
  return null;
}
function findWord(id) {
  const hit = flatWords().filter(function (x) { return x.w.id === id; });
  return hit.length ? hit[0] : null;
}
function grammarById(id) {
  const hit = GRAMMAR.filter(function (g) { return g.id === id; });
  return hit.length ? hit[0] : null;
}
function transById(id) {
  const hit = TRANSLATION.filter(function (t) { return t.id === id; });
  return hit.length ? hit[0] : null;
}

/* ---------- 状态 ---------- */
const STATE_KEY = "lexinote_state_v1";
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.vocab && s.grammar && s.translation) return s;
    }
  } catch (e) { /* 首次使用或数据损坏时重建 */ }
  return { vocab: {}, grammar: {}, translation: {} };
}
function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) { /* 存储不可用时静默 */ }
}
function recVocab(wid, ok) {
  const r = state.vocab[wid] || (state.vocab[wid] = { seen: true, right: 0, wrong: 0 });
  r.seen = true;
  if (ok) r.right++; else r.wrong++;
  saveState();
}
function recGrammar(gid, ok) {
  const r = state.grammar[gid] || (state.grammar[gid] = { seen: true, right: 0, wrong: 0 });
  r.seen = true;
  if (ok) r.right++; else r.wrong++;
  saveState();
}
function recTranslation(tid, failed, score) {
  const r = state.translation[tid] || (state.translation[tid] = { seen: true, submitted: 0, vocab: 0, grammar: 0, structure: 0, scores: [] });
  r.seen = true;
  r.submitted++;
  if (failed.vocab) r.vocab++;
  if (failed.grammar) r.grammar++;
  if (failed.structure) r.structure++;
  r.scores.push(score);
  saveState();
}
function markWordsSeen(theme) {
  theme.words.forEach(function (w) {
    const r = state.vocab[w.id] || (state.vocab[w.id] = { seen: true, right: 0, wrong: 0 });
    r.seen = true;
  });
  saveState();
}
function markGrammarSeen(g) {
  const r = state.grammar[g.id] || (state.grammar[g.id] = { seen: true, right: 0, wrong: 0 });
  r.seen = true;
  saveState();
}
function markTransSeen(t) {
  const r = state.translation[t.id] || (state.translation[t.id] = { seen: true, submitted: 0, vocab: 0, grammar: 0, structure: 0, scores: [] });
  r.seen = true;
  saveState();
}

/* ---------- 汇总统计 ---------- */
const TOTAL = { words: flatWords().length, grammar: GRAMMAR.length, trans: TRANSLATION.length, all: flatWords().length + GRAMMAR.length + TRANSLATION.length };
function seenCounts() {
  let w = 0, g = 0, t = 0;
  Object.keys(state.vocab).forEach(function (k) { if (state.vocab[k].seen) w++; });
  Object.keys(state.grammar).forEach(function (k) { if (state.grammar[k].seen) g++; });
  Object.keys(state.translation).forEach(function (k) { if (state.translation[k].seen) t++; });
  return { w: w, g: g, t: t };
}
function moduleAccuracy(kind) {
  let right = 0, wrong = 0;
  const map = kind === "vocab" ? state.vocab : state.grammar;
  Object.keys(map).forEach(function (k) { right += map[k].right; wrong += map[k].wrong; });
  if (right + wrong === 0) return null;
  return Math.round((right / (right + wrong)) * 100);
}
function transAvgScore() {
  const arr = [];
  Object.keys(state.translation).forEach(function (k) { arr = arr.concat(state.translation[k].scores); });
  if (!arr.length) return null;
  return Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length);
}
function weakWords() {
  const out = [];
  flatWords().forEach(function (x) {
    const r = state.vocab[x.w.id];
    if (r && r.wrong > 0) out.push({ w: x.w, theme: x.theme, stage: x.stage, wrong: r.wrong, right: r.right });
  });
  return out.sort(function (a, b) { return b.wrong - a.wrong; });
}
function weakGrammars() {
  const out = [];
  GRAMMAR.forEach(function (g) {
    const r = state.grammar[g.id];
    if (r && r.wrong > 0) out.push({ g: g, wrong: r.wrong, right: r.right });
  });
  return out.sort(function (a, b) { return b.wrong - a.wrong; });
}
function transWeakDim() {
  let v = 0, g = 0, s = 0;
  Object.keys(state.translation).forEach(function (k) {
    v += state.translation[k].vocab;
    g += state.translation[k].grammar;
    s += state.translation[k].structure;
  });
  return { vocab: v, grammar: g, structure: s };
}
function weakCount() {
  return weakWords().length + weakGrammars().length + [transWeakDim().vocab, transWeakDim().grammar, transWeakDim().structure].filter(function (n) { return n > 0; }).length;
}

/* ---------- 图标 ---------- */
function icon(name, size) {
  size = size || 17;
  const paths = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    grammar: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 0-2-2V5a2 2 0 0 0-2-2h-1"/>',
    trans: '<path d="M3 5h9"/><path d="M7.5 3L6 5l1.5 2"/><path d="M12 3l6 12"/><path d="M15 7.5L21 15"/><path d="M6 21l6-6"/><path d="M3 21l3-3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 3v6h-6"/>',
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    leaf: '<path d="M4 20c0-9 5-16 16-16 0 11-7 16-16 16z"/><path d="M4 20c4-6 8-10 12-12"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/>'
  };
  return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.book) + "</svg>";
}

/* ---------- 顶栏 ---------- */
function renderNav() {
  const count = weakCount();
  const items = [
    { h: "#/vocab", key: "vocab", label: "词汇", ic: "book" },
    { h: "#/grammar", key: "grammar", label: "语法", ic: "grammar" },
    { h: "#/translation", key: "translation", label: "翻译", ic: "trans" },
    { h: "#/review", key: "review", label: "复习中心", ic: "target", badge: count }
  ];
  const cur = routeKey();
  $("#nav").innerHTML = items.map(function (it) {
    const act = cur === it.key ? " active" : "";
    const badge = it.badge && it.badge > 0 ? '<span class="badge">' + it.badge + "</span>" : "";
    return '<a href="' + it.h + '" class="' + act.trim() + '">' + icon(it.ic) + it.label + badge + "</a>";
  }).join("");
  const seen = seenCounts();
  const pct = Math.round(((seen.w + seen.g + seen.t) / TOTAL.all) * 100);
  $("#headProgress").innerHTML = '<i style="width:' + pct + '%"></i>';
}
function routeKey() {
  const h = location.hash.replace(/^#\/?/, "");
  const p = h.split("/")[0];
  if (p === "vocab" || p === "grammar" || p === "translation" || p === "review") return p;
  return "vocab";
}

/* ---------- 路由 ---------- */
function route() {
  renderNav();
  const h = location.hash.replace(/^#\/?/, "");
  const parts = h.split("/").filter(Boolean);
  const p0 = parts[0] || "vocab";
  window.scrollTo(0, 0);
  if (p0 === "vocab") {
    if (parts[1] === "theme" && parts[2]) renderVocabTheme(parts[2]);
    else if (parts[1] === "quiz" && parts[2]) startVocabQuiz(parts[2]);
    else renderVocab();
  } else if (p0 === "grammar") {
    if (parts[1] === "quiz" && parts[2]) startGrammarQuiz(parts[2]);
    else if (parts[1]) renderGrammarDetail(parts[1]);
    else renderGrammar();
  } else if (p0 === "translation") {
    if (parts[1]) renderTranslationDetail(parts[1]);
    else renderTranslation();
  } else if (p0 === "review") {
    renderReview();
  } else {
    renderVocab();
  }
}
window.addEventListener("hashchange", route);

/* ---------- 视图容器 ---------- */
const app = $("#app");
function setView(html) { app.innerHTML = html; }

/* ============================================================
   词汇模块
   ============================================================ */
let vocabStage = "foundation";

function stageName(id) {
  for (let i = 0; i < VOCAB.stages.length; i++) if (VOCAB.stages[i].id === id) return VOCAB.stages[i];
  return VOCAB.stages[0];
}
function themeProgress(t) {
  let seen = 0;
  t.words.forEach(function (w) { if (state.vocab[w.id] && state.vocab[w.id].seen) seen++; });
  return { seen: seen, total: t.words.length };
}

function renderVocab() {
  const st = stageName(vocabStage);
  const stagePills = VOCAB.stages.map(function (s) {
    return '<button class="stage-pill' + (s.id === vocabStage ? " active" : "") + '" data-stage="' + s.id + '">' + s.name + "</button>";
  }).join("");
  const cards = st.themes.map(function (t) {
    const pr = themeProgress(t);
    const pct = Math.round((pr.seen / pr.total) * 100);
    return '<div class="card card-hover theme-card" data-theme="' + t.id + '">' +
      '<div class="theme-card-top">' +
        '<div class="theme-icon">' + icon(t.icon, 20) + "</div>" +
        '<div style="text-align:right">' +
          '<div class="theme-name">' + esc(t.name) + "</div>" +
          '<div class="theme-meta">' + t.words.length + " 个单词 · " + esc(st.name) + "</div>" +
        "</div>" +
      "</div>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="theme-progress">已学 ' + pr.seen + " / " + pr.total + " 词</div>" +
      '<div><button class="btn btn-primary btn-sm btn-block">开始学习</button></div>' +
    "</div>";
  }).join("");
  setView(
    '<section class="view">' +
      '<header class="view-head">' +
        '<p class="kicker">Module 01 · Vocabulary</p>' +
        '<h1 class="view-title">词汇学习</h1>' +
        '<p class="view-sub">按学习阶段整理单词，学习词根词缀、常见搭配与例句，随后进入对应练习。答错的单词会被记录为薄弱词，在复习中心集中巩固。</p>' +
      "</header>" +
      '<div class="stages" id="stages">' + stagePills + "</div>" +
      '<div class="theme-grid">' + cards + "</div>" +
    "</section>"
  );
  document.querySelectorAll("#stages .stage-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      vocabStage = btn.dataset.stage;
      renderVocab();
    });
  });
  document.querySelectorAll(".theme-card").forEach(function (card) {
    card.addEventListener("click", function () {
      location.hash = "#/vocab/theme/" + card.dataset.theme;
    });
  });
}

function themeStage(tid) {
  for (let i = 0; i < VOCAB.stages.length; i++) {
    for (let j = 0; j < VOCAB.stages[i].themes.length; j++) {
      if (VOCAB.stages[i].themes[j].id === tid) return VOCAB.stages[i];
    }
  }
  return VOCAB.stages[0];
}

function renderVocabTheme(tid) {
  const t = findTheme(tid);
  if (!t) { renderVocab(); return; }
  markWordsSeen(t);
  renderNav();
  const stage = themeStage(tid);
  const cards = t.words.map(function (w) {
    const rootsHtml = w.roots && w.roots.length
      ? w.roots.map(function (r) { return '<span class="root-chip">' + esc(r.p) + " · " + esc(r.m) + "</span>"; }).join("")
      : "";
    const memoHtml = w.memo ? '<span class="memo-chip">' + esc(w.memo) + "</span>" : "";
    const collocs = w.collocations.map(function (c) {
      return '<div class="colloc"><b>' + esc(c.p) + "</b><span class=\"m\">" + esc(c.m) + "</span></div>";
    }).join("");
    const ex = w.examples.map(function (e) {
      return '<div class="exam"><div class="en">' + esc(e.en) + "</div><div class=\"zh\">" + esc(e.zh) + "</div></div>";
    }).join("");
    return '<div class="card word-card">' +
      '<div class="word-head"><span class="w">' + esc(w.word) + "</span><span class=\"phon\">" + esc(w.phonetic) + "</span></div>" +
      '<div class="word-mean"><span class="pos">' + esc(w.pos) + "</span>" + esc(w.meaning) + "</div>" +
      (rootsHtml || memoHtml ? '<div class="root-row">' + rootsHtml + memoHtml + "</div>" : "") +
      '<div class="colloc-list">' + collocs + "</div>" +
      ex +
    "</div>";
  }).join("");
  setView(
    '<section class="view">' +
      '<div class="flow">' +
        '<span class="step on"><b>1</b>知识学习</span><span class="arrow">→</span>' +
        '<span class="step"><b>2</b>对应练习</span><span class="arrow">→</span>' +
        '<span class="step"><b>3</b>结果反馈</span>' +
      "</div>" +
      '<div class="theme-hero">' +
        '<p class="kicker">' + esc(stage.name) + " · " + esc(t.name) + "</p>" +
        "<h2>" + esc(t.name) + "</h2>" +
        "<p>" + t.words.length + " 个单词 · 逐词学习词根词缀、常见搭配与例句，学完进入练习。</p>" +
      "</div>" +
      '<div class="word-grid">' + cards + "</div>" +
      '<div class="learn-cta"><button class="btn btn-primary" id="goQuiz">进入练习（' + (t.words.length + 2) + " 题）</button></div>" +
    "</section>"
  );
  $("#goQuiz").addEventListener("click", function () {
    location.hash = "#/vocab/quiz/" + tid;
  });
}

/* ---------- 练习引擎（词汇 / 语法共用） ---------- */
let Q = null; // { kind, refId, qs, idx, ok, wrongItems, done, answered, label }

function buildVocabQuiz(theme) {
  const qs = [];
  theme.words.forEach(function (w) {
    const dist = shuffle(theme.words.filter(function (o) { return o.id !== w.id; }).map(function (o) { return o.meaning; })).slice(0, 3);
    const options = shuffle([w.meaning].concat(dist));
    qs.push({
      q: "“" + w.word + "” 的正确释义是？",
      options: options,
      answer: w.meaning,
      explain: w.word + " " + w.pos + " " + w.meaning + (w.roots && w.roots.length ? "；词根词缀：" + w.roots.map(function (r) { return r.p + "（" + r.m + "）"; }).join("、") : ""),
      wordId: w.id
    });
  });
  const cand = theme.words.filter(function (w) { return w.collocations.length >= 2; }).slice(0, 2);
  cand.forEach(function (w) {
    const c = w.collocations[0];
    const pool = shuffle(theme.words.filter(function (o) { return o.id !== w.id; }).reduce(function (acc, o) { return acc.concat(o.collocations.map(function (x) { return x.p; })); }, [])).slice(0, 3);
    const options = shuffle([c.p].concat(pool));
    qs.push({
      q: "选择与“" + c.m + "”对应的搭配短语：",
      options: options,
      answer: c.p,
      explain: c.p + " = " + c.m + "（" + w.word + " 的常见搭配）",
      wordId: w.id
    });
  });
  return shuffle(qs);
}
function buildGrammarQuiz(g) {
  return g.quiz.map(function (x) {
    return { q: x.q, options: shuffle(x.options), answer: x.answer, explain: x.explain, wordId: null };
  });
}

function startVocabQuiz(tid) {
  const t = findTheme(tid);
  if (!t) { renderVocab(); return; }
  Q = { kind: "vocab", refId: tid, label: t.name, qs: buildVocabQuiz(t), idx: 0, ok: 0, wrongItems: [], done: false, answered: false };
  renderQuiz();
}
function startGrammarQuiz(gid) {
  const g = grammarById(gid);
  if (!g) { renderGrammar(); return; }
  Q = { kind: "grammar", refId: gid, label: g.title, qs: buildGrammarQuiz(g), idx: 0, ok: 0, wrongItems: [], done: false, answered: false };
  renderQuiz();
}

function renderQuiz() {
  if (!Q) return;
  const q = Q.qs[Q.idx];
  const total = Q.qs.length;
  const cur = Q.idx + 1;
  const pct = Math.round((cur / total) * 100);
  const optHtml = q.options.map(function (op, i) {
    return '<button class="qopt" data-i="' + i + '">' + esc(op) + "</button>";
  }).join("");
  const headLabel = Q.kind === "vocab" ? "词汇练习 · " + Q.label : "语法练习 · " + Q.label;
  setView(
    '<section class="view quiz-shell">' +
      '<div class="quiz-top">' +
        '<span class="quiz-count">' + esc(headLabel) + "</span>" +
        '<div class="bar quiz-bar"><i style="width:' + pct + '%"></i></div>' +
        '<span class="quiz-count">' + cur + " / " + total + "</span>" +
      "</div>" +
      '<div class="card quiz-card" id="quizCard">' +
        '<div class="quiz-q">' + esc(q.q) + "</div>" +
        '<div class="quiz-options" id="quizOptions">' + optHtml + "</div>" +
        '<div class="quiz-explain" id="quizExplain" hidden></div>' +
        '<div class="quiz-next" id="quizNext" hidden><button class="btn btn-primary" id="nextBtn">' + (cur === total ? "查看结果" : "下一题") + "</button></div>" +
      "</div>" +
    "</section>"
  );
  $("#quizOptions").addEventListener("click", function (e) {
    const btn = e.target.closest(".qopt");
    if (!btn || Q.answered || Q.done) return;
    answerQuiz(parseInt(btn.dataset.i, 10));
  });
  $("#nextBtn") && $("#nextBtn").addEventListener("click", function () {
    if (Q.idx + 1 >= Q.qs.length) {
      Q.done = true;
      renderQuizResult();
    } else {
      Q.idx++;
      Q.answered = false;
      renderQuiz();
    }
  });
}

function answerQuiz(i) {
  const q = Q.qs[Q.idx];
  const chosen = q.options[i];
  const ok = chosen === q.answer;
  Q.answered = true;
  if (ok) { Q.ok++; } else { Q.wrongItems.push({ q: q.q, answer: q.answer, explain: q.explain, chosen: chosen }); }
  if (Q.kind === "vocab") recVocab(q.wordId, ok);
  else recGrammar(Q.refId, ok);
  const opts = document.querySelectorAll(".qopt");
  opts.forEach(function (op, idx) {
    op.classList.add("disabled");
    if (op.textContent === q.answer) op.classList.add("correct");
    if (idx === i && !ok) op.classList.add("wrong");
  });
  const ex = $("#quizExplain");
  ex.hidden = false;
  ex.innerHTML = (ok
    ? '<span style="color:var(--ok);font-weight:700">回答正确。</span> '
    : '<span style="color:var(--err);font-weight:700">回答错误，正确答案：' + esc(q.answer) + "。</span> ") + esc(q.explain);
  $("#quizNext").hidden = false;
  renderNav();
}

function renderQuizResult() {
  const total = Q.qs.length;
  const score = Math.round((Q.ok / total) * 100);
  const C = 2 * Math.PI * 56;
  const color = score >= 80 ? "var(--ok)" : score >= 60 ? "var(--brand)" : "var(--accent)";
  const wrongHtml = Q.wrongItems.length
    ? Q.wrongItems.map(function (w) {
        return '<div class="wrong-item"><div class="qq">' + esc(w.q) + "</div>" +
          '<div class="aa">正确答案：' + esc(w.answer) + "</div>" +
          '<div class="ee">' + esc(w.explain) + "</div></div>";
      }).join("")
    : '<p style="color:var(--ok);font-size:14px">全部答对，本轮没有需要复习的题目。</p>';
  let suggest = "";
  if (Q.kind === "vocab") {
    const weak = weakWords().filter(function (x) { return x.theme.id === Q.refId; }).slice(0, 3);
    if (weak.length) {
      suggest = '<p style="font-size:13.5px;color:var(--ink-2);margin-top:10px">本主题已记录薄弱词：<b>' + weak.map(function (x) { return x.w.word; }).join("、") + "</b>。建议先回到单词卡重看，再重做练习巩固。</p>";
    }
  } else {
    const g = grammarById(Q.refId);
    const r = state.grammar[g.id];
    if (r && r.wrong > 0) {
      suggest = '<p style="font-size:13.5px;color:var(--ink-2);margin-top:10px">该语法点已记录答错 <b>' + r.wrong + "</b> 次，建议重新阅读「" + esc(g.title) + "」的结构说明与例句分析，再重做练习。</p>";
    }
  }
  setView(
    '<section class="view result">' +
      '<div class="card result-head">' +
        '<div class="score-ring">' +
          '<svg width="132" height="132" viewBox="0 0 132 132">' +
            '<circle cx="66" cy="66" r="56" fill="none" stroke="var(--paper-deep)" stroke-width="12"/>' +
            '<circle cx="66" cy="66" r="56" fill="none" stroke="' + color + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (score / 100 * C) + " " + C + '"/>' +
          "</svg>" +
          '<span class="num">' + score + "<small>分</small></span>" +
        "</div>" +
        '<div class="result-title">' + (score >= 80 ? "掌握得很好" : score >= 60 ? "整体不错" : "还需要巩固") + "</div>" +
        '<div class="result-sub">' + esc(Q.label) + " · 共 " + total + " 题，答对 " + Q.ok + " 题。答题情况已记录，薄弱内容同步到复习中心。</div>" +
      "</div>" +
      '<div class="result-stats">' +
        '<div class="stat-cell"><b>' + Q.ok + "</b><span>答对</span></div>" +
        '<div class="stat-cell"><b>' + (total - Q.ok) + "</b><span>答错</span></div>" +
        '<div class="stat-cell"><b>' + total + "</b><span>总题数</span></div>" +
      "</div>" +
      '<div class="card result-panel">' +
        "<h3>结果反馈</h3>" + wrongHtml + suggest +
      "</div>" +
      '<div class="result-actions">' +
        '<button class="btn" id="again">重新练习</button>' +
        (Q.kind === "vocab"
          ? '<button class="btn" id="back">返回单词卡</button>'
          : '<button class="btn" id="back">返回语法详解</button>') +
        '<button class="btn btn-primary" id="toReview">去复习中心</button>' +
      "</div>" +
    "</section>"
  );
  $("#again").addEventListener("click", function () {
    if (Q.kind === "vocab") startVocabQuiz(Q.refId);
    else startGrammarQuiz(Q.refId);
  });
  $("#back").addEventListener("click", function () {
    if (Q.kind === "vocab") location.hash = "#/vocab/theme/" + Q.refId;
    else location.hash = "#/grammar/" + Q.refId;
  });
  $("#toReview").addEventListener("click", function () { location.hash = "#/review"; });
}

/* ============================================================
   语法模块
   ============================================================ */
function renderGrammar() {
  const rows = GRAMMAR.map(function (g) {
    const r = state.grammar[g.id];
    const done = r && r.wrong > 0 ? "需巩固" : r && r.seen ? "已学" : "未学";
    const doneCls = r && r.wrong > 0 ? " done" : r && r.seen ? " done" : "";
    const acc = r && (r.right + r.wrong) > 0 ? Math.round((r.right / (r.right + r.wrong)) * 100) + "% 正确" : "未练习";
    return '<div class="card card-hover grammar-row" data-g="' + g.id + '">' +
      '<span class="g-num">' + g.order + "</span>" +
      '<div class="g-main">' +
        '<div class="g-title">' + esc(g.title) + "</div>" +
        '<div class="g-desc">' + esc(g.structure.name) + "</div>" +
        '<div class="g-meta">' +
          '<span class="chip cat">' + esc(g.category) + "</span>" +
          '<span class="chip">' + esc(g.level) + " · " + g.quiz.length + " 题</span>" +
          '<span class="chip' + doneCls + '">' + done + " · " + acc + "</span>" +
        "</div>" +
      "</div>" +
      '<span class="g-status">' + icon("arrow") + "</span>" +
    "</div>";
  }).join("");
  setView(
    '<section class="view">' +
      '<header class="view-head">' +
        '<p class="kicker">Module 02 · Grammar</p>' +
        '<h1 class="view-title">语法学习</h1>' +
        '<p class="view-sub">按真实学习顺序梳理语法：先讲结构与用法，再拆解例句，最后通过练习检验理解。回答错误的语法点会被记录，并在复习中心给出巩固建议。</p>' +
      "</header>" +
      '<div class="grammar-list">' + rows + "</div>" +
    "</section>"
  );
  document.querySelectorAll(".grammar-row").forEach(function (row) {
    row.addEventListener("click", function () { location.hash = "#/grammar/" + row.dataset.g; });
  });
}

function renderGrammarDetail(gid) {
  const g = grammarById(gid);
  if (!g) { renderGrammar(); return; }
  markGrammarSeen(g);
  renderNav();
  const patterns = g.structure.patterns.map(function (p) {
    return '<div><span class="ph">▸</span> ' + esc(p) + "</div>";
  }).join("");
  const notes = g.structure.note.split(/[；;]/).filter(Boolean).map(function (n) {
    return '<div class="note-line">' + esc(n) + "</div>";
  }).join("");
  const analyses = g.analyses.map(function (a) {
    const bd = a.breakdown.map(function (b) {
      return '<span class="bd"><b>' + esc(b.p) + "</b><span>" + esc(b.l) + "</span></span>";
    }).join("");
    return '<div class="card analysis-card">' +
      '<div class="sentence">' + esc(a.sentence) + "</div>" +
      '<div class="breakdown">' + bd + "</div>" +
      '<div class="analysis-note"><b>分析：</b>' + esc(a.note) + "</div>" +
    "</div>";
  }).join("");
  const tips = g.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  setView(
    '<section class="view">' +
      '<div class="flow">' +
        '<span class="step on"><b>1</b>知识学习</span><span class="arrow">→</span>' +
        '<span class="step"><b>2</b>对应练习</span><span class="arrow">→</span>' +
        '<span class="step"><b>3</b>结果反馈</span>' +
      "</div>" +
      '<div class="g-detail-hero">' +
        '<p class="kick">' + esc(g.category) + " · 第 " + g.order + " 讲 · " + esc(g.level) + "</p>" +
        "<h2>" + esc(g.title) + "</h2>" +
        '<div class="chips"><span class="chip cat">' + esc(g.category) + "</span><span class=\"chip\">" + g.quiz.length + " 道练习</span></div>" +
      "</div>" +
      '<div class="g-section">' +
        "<h3>结构说明</h3>" +
        '<div class="pattern-box">' + patterns + "</div>" +
        '<div class="pattern-note">' + notes + "</div>" +
      "</div>" +
      '<div class="g-section">' +
        "<h3>例句分析</h3>" + analyses +
      "</div>" +
      '<div class="tips-box">' +
        "<h3>常见错误提醒</h3><ul style=\"margin:0;padding-left:18px\">" + tips + "</ul>" +
      "</div>" +
      '<div class="learn-cta"><button class="btn btn-primary" id="goQuiz">进入练习（' + g.quiz.length + " 题）</button></div>" +
    "</section>"
  );
  $("#goQuiz").addEventListener("click", function () { location.hash = "#/grammar/quiz/" + gid; });
}

/* ============================================================
   翻译模块
   ============================================================ */
let transLevel = "all";
const LV_NAME = { basic: "基础", intermediate: "进阶", advanced: "高阶" };

function renderTranslation() {
  const chips = [{ v: "all", n: "全部" }, { v: "basic", n: "基础" }, { v: "intermediate", n: "进阶" }, { v: "advanced", n: "高阶" }].map(function (c) {
    return '<button class="stage-pill' + (transLevel === c.v ? " active" : "") + '" data-lv="' + c.v + '">' + c.n + "</button>";
  }).join("");
  const list = TRANSLATION.filter(function (t) { return transLevel === "all" || t.level === transLevel; });
  const cards = list.map(function (t) {
    const r = state.translation[t.id];
    const status = r && r.submitted
      ? '<span class="chip done">已完成 · 平均 ' + Math.round(r.scores.reduce(function (a, b) { return a + b; }, 0) / r.scores.length) + " 分</span>"
      : r && r.seen ? '<span class="chip">已查看</span>' : '<span class="chip">未完成</span>';
    return '<div class="card card-hover trans-card" data-t="' + t.id + '">' +
      '<div class="zh">' + esc(t.original) + "</div>" +
      '<div class="foot-row">' +
        '<span class="lv-badge lv-' + t.level + '">' + LV_NAME[t.level] + "</span>" +
        status +
        '<button class="btn btn-sm btn-primary">开始翻译</button>' +
      "</div>" +
    "</div>";
  }).join("");
  setView(
    '<section class="view">' +
      '<header class="view-head">' +
        '<p class="kicker">Module 03 · Translation</p>' +
        '<h1 class="view-title">翻译练习</h1>' +
        '<p class="view-sub">提供符合学习者水平的句子练习。提交译文后，系统会对照原句、你的译文与参考表达，指出词汇、语法或句子结构方面的问题，并记录薄弱维度。</p>' +
      "</header>" +
      '<div class="level-chips" id="lvChips">' + chips + "</div>" +
      '<div class="trans-grid">' + cards + "</div>" +
    "</section>"
  );
  document.querySelectorAll("#lvChips .stage-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      transLevel = btn.dataset.lv;
      renderTranslation();
    });
  });
  document.querySelectorAll(".trans-card").forEach(function (card) {
    card.addEventListener("click", function () { location.hash = "#/translation/" + card.dataset.t; });
  });
}

function highlightTerms(text, keys) {
  const terms = keys.reduce(function (acc, k) { return acc.concat(k.terms); }, []);
  const escRe = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
  const re = new RegExp("\\b(" + terms.map(escRe).join("|") + ")\\b", "gi");
  return text.replace(re, function (m) { return '<span class="mark">' + m + "</span>"; });
}

function normalizeInput(s) {
  return s.toLowerCase().replace(/[\u2018\u2019']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
}

function checkTranslation(t, input) {
  const norm = normalizeInput(input);
  const issues = [];
  t.keys.forEach(function (k) {
    const pass = k.terms.some(function (term) { return norm.indexOf(term.toLowerCase()) >= 0; });
    issues.push({ type: "vocab", name: k.name, note: k.note, pass: pass });
  });
  if (t.grammar) {
    const pass = t.grammar.mode === "all"
      ? t.grammar.patterns.every(function (p) { return p.test(norm); })
      : t.grammar.patterns.some(function (p) { return p.test(norm); });
    issues.push({ type: "grammar", name: t.grammar.name, note: t.grammar.note, pass: pass });
  }
  if (t.structure) {
    let pass = t.structure.require.test(norm);
    if (pass && t.structure.also) pass = t.structure.also.test(norm);
    if (pass && t.structure.forbid) pass = !t.structure.forbid.test(norm);
    issues.push({ type: "structure", name: t.structure.name, note: t.structure.note, pass: pass });
  }
  const words = norm.length ? norm.split(" ").length : 0;
  const refWords = t.reference.split(/\s+/).length;
  if (words > 0 && words < Math.max(3, Math.ceil(refWords * 0.45))) {
    issues.push({ type: "structure", name: "内容完整度", note: "译文篇幅明显短于参考表达，可能遗漏了部分信息，请对照原句检查是否译全。", pass: false });
  }
  const passCount = issues.filter(function (i) { return i.pass; }).length;
  const score = issues.length ? Math.round((passCount / issues.length) * 100) : 100;
  return { issues: issues, score: score };
}

function rateText(score) {
  if (score >= 90) return "译文质量很高，与参考表达几乎一致，继续保持。";
  if (score >= 70) return "整体不错！对照反馈修正少数表达即可，你的译文已经能准确传达原意。";
  if (score >= 50) return "译文基本达意，但仍有需要加强的地方，建议按反馈逐条修改后再对照参考表达。";
  return "建议先对照参考表达逐句理解原句结构，再重做本题。";
}

const TYPE_NAME = { vocab: "词汇", grammar: "语法", structure: "结构", complete: "完整度" };
const TYPE_CLS = { vocab: "v", grammar: "g", structure: "s" };

function renderTranslationDetail(tid) {
  const t = transById(tid);
  if (!t) { renderTranslation(); return; }
  markTransSeen(t);
  renderNav();
  setView(
    '<section class="view trans-work">' +
      '<div class="flow">' +
        '<span class="step on"><b>1</b>翻译句子</span><span class="arrow">→</span>' +
        '<span class="step"><b>2</b>提交译文</span><span class="arrow">→</span>' +
        '<span class="step"><b>3</b>对照反馈</span>' +
      "</div>" +
      '<div class="trans-original">' +
        '<div class="lb">原句 · ' + LV_NAME[t.level] + "</div>" +
        '<div class="sent">' + esc(t.original) + "</div>" +
      "</div>" +
      '<div class="trans-input-wrap">' +
        '<textarea class="trans-input" id="transInput" placeholder="在这里输入你的英文译文…" aria-label="英文译文输入框"></textarea>' +
        '<div class="hint-toggle" id="hintToggle">显示提示</div>' +
        '<div class="hint-box" id="hintBox" hidden>' + t.hints.map(function (h) { return "<div>· " + esc(h) + "</div>"; }).join("") + "</div>" +
      "</div>" +
      '<div class="trans-actions">' +
        '<button class="btn btn-primary" id="submitBtn">提交译文</button>' +
        '<button class="btn" id="backBtn">返回列表</button>' +
        '<span style="font-size:12px;color:var(--ink-3)">快捷键：Ctrl + Enter 提交</span>' +
      "</div>" +
      '<div id="feedbackWrap"></div>' +
    "</section>"
  );
  $("#hintToggle").addEventListener("click", function () {
    const box = $("#hintBox");
    box.hidden = !box.hidden;
    $("#hintToggle").textContent = box.hidden ? "显示提示" : "隐藏提示";
  });
  const input = $("#transInput");
  input.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitTrans();
  });
  $("#submitBtn").addEventListener("click", submitTrans);
  $("#backBtn").addEventListener("click", function () { location.hash = "#/translation"; });
}

function submitTrans() {
  const t = transById(location.hash.split("/").pop());
  const input = $("#transInput").value;
  if (!input.trim()) {
    $("#feedbackWrap").innerHTML = '<div class="empty" style="margin-top:18px"><b>译文不能为空</b>请先输入你的译文，再点击提交。</div>';
    return;
  }
  const res = checkTranslation(t, input);
  const failed = { vocab: false, grammar: false, structure: false };
  res.issues.forEach(function (i) { if (!i.pass) failed[i.type] = true; });
  recTranslation(t.id, failed, res.score);
  renderNav();
  const color = res.score >= 80 ? "var(--ok)" : res.score >= 60 ? "var(--brand)" : "var(--accent)";
  const refHtml = highlightTerms(esc(t.reference), t.keys);
  const issuesHtml = res.issues.map(function (i) {
    const cls = i.pass ? "ok" : "no";
    const tagCls = TYPE_CLS[i.type] || "s";
    const statusText = i.pass ? "通过" : "需改进";
    return '<div class="issue ' + cls + '">' +
      '<div class="issue-head">' +
        '<span class="issue-tag ' + tagCls + '">' + TYPE_NAME[i.type] + "</span>" +
        '<span class="issue-name">' + esc(i.name) + "</span>" +
        '<span style="margin-left:auto;font-size:12px;font-weight:600;color:' + (i.pass ? "var(--ok)" : "var(--err)") + '">' + statusText + "</span>" +
      "</div>" +
      '<div class="note">' + esc(i.note) + "</div>" +
    "</div>";
  }).join("");
  const sugg = buildTransSuggestions(t, res.issues);
  $("#feedbackWrap").innerHTML =
    '<div class="feedback">' +
      '<div class="card fb-score-row">' +
        '<div class="fb-score-big">' + res.score + "<small> / 100</small></div>" +
        '<div class="fb-rate">' + rateText(res.score) + "</div>" +
      "</div>" +
      '<div class="fb-compare">' +
        '<div class="fb-col"><div class="lb">原句</div><div class="body" style="font-family:var(--serif);font-weight:600">' + esc(t.original) + "</div></div>" +
        '<div class="fb-col yours"><div class="lb">你的译文</div><div class="body">' + esc(input.trim()) + "</div></div>" +
        '<div class="fb-col ref"><div class="lb">参考表达 <span style="color:var(--ink-3);font-weight:400">（高亮为核心词）</span></div><div class="body">' + refHtml + '</div></div>' +
      "</div>" +
      '<div class="fb-issues">' + issuesHtml + "</div>" +
      '<div class="fb-suggest"><h3>复习建议</h3><ul>' + sugg.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul></div>" +
      '<div class="result-actions">' +
        '<button class="btn" id="redo">重做本题</button>' +
        '<button class="btn" id="goReview">去复习中心</button>' +
        (t.relGrammar ? '<button class="btn" id="goGrammar">重学相关语法</button>' : "") +
      "</div>" +
    "</div>";
  $("#redo").addEventListener("click", function () {
    $("#transInput").value = "";
    $("#feedbackWrap").innerHTML = "";
    $("#transInput").focus();
  });
  $("#goReview").addEventListener("click", function () { location.hash = "#/review"; });
  if (t.relGrammar) {
    $("#goGrammar").addEventListener("click", function () { location.hash = "#/grammar/" + t.relGrammar; });
  }
}

function buildTransSuggestions(t, issues) {
  const out = [];
  const failedVocab = issues.filter(function (i) { return i.type === "vocab" && !i.pass; });
  const failedGram = issues.filter(function (i) { return i.type === "grammar" && !i.pass; });
  const failedStr = issues.filter(function (i) { return i.type === "structure" && !i.pass; });
  if (failedVocab.length) out.push("本题有 " + failedVocab.length + " 处词汇要点未到位，建议对照参考表达核对用词，并回到对应主题复习相关单词。");
  if (failedGram.length && t.relGrammar) out.push("语法检查未通过：建议重学语法点「" + esc(grammarById(t.relGrammar).title) + "」，再完成其对应练习。");
  else if (failedGram.length) out.push("语法检查未通过，建议回顾本题涉及的语法要点后再重做。");
  if (failedStr.length) out.push("句式结构检查未通过（" + esc(failedStr[0].name) + "），建议复习相关句型后重做本题。");
  if (!out.length) out.push("三个维度全部达标。可尝试不看提示再译一遍，检验是否真正掌握。");
  return out;
}

/* ============================================================
   复习中心
   ============================================================ */
function renderReview() {
  const seen = seenCounts();
  const allPct = Math.round(((seen.w + seen.g + seen.t) / TOTAL.all) * 100);
  const accV = moduleAccuracy("vocab");
  const accG = moduleAccuracy("grammar");
  const accT = transAvgScore();
  const overallAcc = [accV, accG, accT].filter(function (x) { return x !== null; });
  const accAvg = overallAcc.length ? Math.round(overallAcc.reduce(function (a, b) { return a + b; }, 0) / overallAcc.length) : null;
  const wc = weakCount();
  const suggs = buildSuggestions();

  const wWords = weakWords();
  const wGrams = weakGrammars();
  const tDim = transWeakDim();

  const weakWordsHtml = wWords.length
    ? wWords.map(function (x) {
        return '<div class="card weak-row">' +
          '<span class="ww">' + esc(x.w.word) + "</span>" +
          '<span class="wm">' + esc(x.w.meaning) + " · " + esc(x.theme.name) + "</span>" +
          '<span class="cnt">答错 ' + x.wrong + " 次</span>" +
          '<button class="btn btn-sm" data-go="#/vocab/theme/' + x.theme.id + '">去复习</button>' +
        "</div>";
      }).join("")
    : '<div class="empty"><b>暂无薄弱词汇</b>多做词汇练习，答错的单词会自动出现在这里。</div>';

  const weakGramsHtml = wGrams.length
    ? wGrams.map(function (x) {
        return '<div class="card weak-row">' +
          '<span class="ww">' + esc(x.g.title) + "</span>" +
          '<span class="wm">' + esc(x.g.category) + " · " + x.g.quiz.length + " 题练习</span>" +
          '<span class="cnt">答错 ' + x.wrong + " 次</span>" +
          '<button class="btn btn-sm" data-go="#/grammar/' + x.g.id + '">去重学</button>' +
        "</div>";
      }).join("")
    : '<div class="empty"><b>暂无薄弱语法点</b>完成语法练习后，未掌握的知识点会自动记录在这里。</div>';

  const dims = [];
  if (tDim.vocab > 0) dims.push('<a class="chip" href="#/translation">词汇表达 ×' + tDim.vocab + "</a>");
  if (tDim.grammar > 0) dims.push('<a class="chip" href="#/translation">时态语法 ×' + tDim.grammar + "</a>");
  if (tDim.structure > 0) dims.push('<a class="chip" href="#/translation">句式结构 ×' + tDim.structure + "</a>");
  const dimsHtml = dims.length
    ? '<div class="tag-cloud">' + dims.join("") + "</div>"
    : '<div class="empty"><b>暂无翻译薄弱维度</b>完成翻译练习后，问题集中的维度会自动汇总。</div>';

  const suggHtml = suggs.map(function (s, i) {
    return '<div class="suggest">' +
      '<span class="s-icon">' + icon("bulb", 18) + "</span>" +
      '<div class="s-main">' +
        '<div class="s-title">' + esc(s.title) + "</div>" +
        '<div class="s-detail">' + esc(s.detail) + "</div>" +
      "</div>" +
      (s.href ? '<button class="btn btn-sm btn-primary" data-go="' + s.href + '">' + esc(s.action) + "</button>" : "") +
    "</div>";
  }).join("");

  const barV = accV === null ? 0 : accV;
  const barG = accG === null ? 0 : accG;
  const barT = accT === null ? 0 : accT;

  setView(
    '<section class="view">' +
      '<header class="view-head">' +
        '<p class="kicker">Module 04 · Review</p>' +
        '<h1 class="view-title">复习中心</h1>' +
        '<p class="view-sub">根据你的学习与答题情况，汇总薄弱内容并生成针对性复习建议。</p>' +
      "</header>" +
      '<div class="stats-grid">' +
        '<div class="card stat-card"><div class="lb">学习完成度</div><div class="num">' + allPct + "<small>%</small></div><div class=\"sub\">已学 " + (seen.w + seen.g + seen.t) + " / " + TOTAL.all + " 项</div></div>" +
        '<div class="card stat-card"><div class="lb">平均正确率</div><div class="num">' + (accAvg === null ? "--" : accAvg + "<small>%</small>") + "</div><div class=\"sub\">词汇 / 语法 / 翻译综合</div></div>" +
        '<div class="card stat-card"><div class="lb">薄弱点</div><div class="num">' + wc + "<small>个</small></div><div class=\"sub\">待巩固的词汇与语法点</div></div>" +
        '<div class="card stat-card"><div class="lb">复习建议</div><div class="num">' + suggs.length + "<small>条</small></div><div class=\"sub\">按薄弱程度生成</div></div>" +
      "</div>" +
      '<div class="card mastery">' +
        "<h3>模块掌握度</h3>" +
        '<div class="mrow"><span class="name">词汇</span><div class="bar"><i style="width:' + barV + '%"></i></div><span class="pct">' + (accV === null ? "未练习" : "正确率 " + accV + "% · 已学 " + seen.w + "/" + TOTAL.words) + '</span></div>' +
        '<div class="mrow"><span class="name">语法</span><div class="bar"><i style="width:' + barG + '%"></i></div><span class="pct">' + (accG === null ? "未练习" : "正确率 " + accG + "% · 已学 " + seen.g + "/" + TOTAL.grammar) + '</span></div>' +
        '<div class="mrow"><span class="name">翻译</span><div class="bar"><i style="width:' + barT + '%"></i></div><span class="pct">' + (accT === null ? "未练习" : "平均 " + accT + " 分 · 已做 " + seen.t + "/" + TOTAL.trans) + '</span></div>' +
      "</div>" +
      '<div class="sec-block"><h3>薄弱词汇</h3><div class="sec-sub">按答错次数排序</div>' + '<div class="weak-list">' + weakWordsHtml + "</div></div>" +
      '<div class="sec-block"><h3>薄弱语法点</h3><div class="sec-sub">按答错次数排序</div>' + '<div class="weak-list">' + weakGramsHtml + "</div></div>" +
      '<div class="sec-block"><h3>翻译薄弱维度</h3><div class="sec-sub">翻译练习中反复出现的问题类型</div>' + dimsHtml + "</div>" +
      '<div class="sec-block"><h3>复习建议</h3><div class="sec-sub">根据薄弱内容生成的下一步学习计划</div>' + '<div class="suggest-list">' + suggHtml + "</div></div>" +
    "</section>"
  );
  document.querySelectorAll("[data-go]").forEach(function (btn) {
    btn.addEventListener("click", function () { location.hash = btn.dataset.go; });
  });
}

function buildSuggestions() {
  const out = [];
  weakWords().slice(0, 6).forEach(function (x) {
    out.push({
      title: "复习单词 “" + x.w.word + "”",
      detail: "答错 " + x.wrong + " 次，释义为“" + x.w.meaning + "”。建议回到主题《" + x.theme.name + "》重看单词卡（词根词缀 + 搭配），再重做练习。",
      href: "#/vocab/theme/" + x.theme.id,
      action: "去复习"
    });
  });
  weakGrammars().slice(0, 5).forEach(function (x) {
    out.push({
      title: "重学语法点「" + x.g.title + "」",
      detail: "答错 " + x.wrong + " 次。建议重新阅读结构说明与例句分析，重点关注常见错误提醒，再完成练习。",
      href: "#/grammar/" + x.g.id,
      action: "去重学"
    });
  });
  const dim = transWeakDim();
  if (dim.vocab > 0) out.push({
    title: "翻译：巩固词汇表达",
    detail: dim.vocab + " 次翻译练习出现词汇不到位，建议复习对应主题单词，并留意参考表达中的精选用词。",
    href: "#/translation",
    action: "去翻译"
  });
  if (dim.grammar > 0) out.push({
    title: "翻译：强化时态语法",
    detail: dim.grammar + " 次翻译练习出现时态或语法问题，建议回到对应语法点重新学习后，再回来翻译。",
    href: "#/grammar",
    action: "去语法"
  });
  if (dim.structure > 0) out.push({
    title: "翻译：注意句式结构",
    detail: dim.structure + " 次翻译练习出现句式结构问题，建议重点复习 not…until、not only…but also、only + 倒装等句型。",
    href: "#/grammar/g10",
    action: "去学习"
  });
  if (!out.length) out.push({
    title: "暂无待复习内容",
    detail: "学习状态良好。继续保持节奏：先学知识，再练对应练习，薄弱点会自动汇总到这里。",
    href: null,
    action: null
  });
  return out;
}

/* ---------- 启动 ---------- */
route();
