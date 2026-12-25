(function () {
  "use strict";

  const App = window.TakkenApp;
  const Store = window.TakkenStore;
  const HW = window.TakkenHandwriting;

  const STORAGE_KEY = "takken_store_state_v1";
  const DEFAULT_STATE = {
    theme: "light",
    welcomeSeen: false,
    completedLessons: {},
    progress: {},
    mockHistory: [],
    memo: "",
    studyDays: {},
    examDate: "",
    celebrated: {}
  };

  let state = loadState();
  let view = "home";
  let selectedStage = 1;
  let activeLessonId = null;
  let activeSlideIdx = 0;
  let quizSession = null;
  let activeDeckId = "tk-judge-gyoho";
  let judgeIdx = 0;
  let judgePicked = null;
  let judgeCombo = 0;
  let mockSession = null;
  let mockTimerInterval = null;
  let tutoStep = 0;
  let lastFocusedInput = null;
  let calcDisplay = "0", calcExpr = "", calcPendingOp = null, calcPrevVal = null, calcResetNext = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const stripBrackets = (s) => String(s == null ? "" : s).replace(/\[\[([^\]]+)\]\]/g, "$1");
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
    } catch { return structuredClone(DEFAULT_STATE); }
  }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function markStudyToday() { state.studyDays[todayStr()] = true; saveState(); }
  function getStreak() {
    let n = 0; const d = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (state.studyDays[key]) { n++; d.setDate(d.getDate() - 1); }
      else if (i === 0) d.setDate(d.getDate() - 1);
      else break;
    }
    return n;
  }

  function showToast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => { t.hidden = true; }, 2400);
  }

  function parseNumeric(raw) {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/,/g, "").replace(/[０-９．－]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
    if (s.startsWith("△") || s.startsWith("▲")) s = "-" + s.slice(1);
    if (!s || s === "-") return NaN;
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function renderRich(text) {
    return esc(text || "").replace(/\[\[([^\]]+)\]\]/g, (_, term) =>
      `<button type="button" class="glossary-chip" data-term="${esc(term)}">${esc(term)}</button>`
    );
  }

  function getLessonById(id) { return App.lessons.find((l) => l.id === id); }
  function getStageById(id) { return App.stages.find((s) => s.id === id); }
  function getReviewCount() { return App.questions.filter((q) => state.progress[q.id]?.status === "review").length; }
  function getCompletedCount() { return Object.keys(state.completedLessons).filter((k) => state.completedLessons[k]).length; }

  function calcPredictedScore() {
    let total = 0;
    const byStage = {};
    for (const s of App.stages) {
      const sqs = App.questions.filter((q) => q.stage === s.id);
      const mastered = sqs.filter((q) => state.progress[q.id]?.status === "mastered").length;
      const ratio = sqs.length ? mastered / sqs.length : 0;
      const pts = Math.round(s.examQuestions * ratio * 10) / 10;
      byStage[s.id] = { mastered, total: sqs.length, ratio, pts, max: s.examQuestions };
      total += pts;
    }
    return { total: Math.round(total), byStage };
  }

  function updateChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const ti = $("#theme-icon"); if (ti) ti.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const pro = Store.isPro();
    const pill = $("#header-plan-pill"); if (pill) pill.textContent = pro ? "👑 フル版" : "無料体験中";
    const meta = $("#nav-learn-meta"); if (meta) meta.textContent = `${getCompletedCount()}/${App.lessons.length}`;
    const rc = getReviewCount();
    const nb = $("#nav-review-badge"); const bb = $("#bottom-review-badge");
    if (nb) { nb.hidden = rc === 0; nb.textContent = rc; }
    if (bb) { bb.hidden = rc === 0; bb.textContent = rc; }
    $$(".bp-nav-item, .bottom-nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  }

  function renderDiagram(d) {
    if (!d) return "";
    if (d.type === "compare_cards") {
      return `<div class="diag-cards">${(d.cards || []).map((c) => `
        <div class="diag-card">
          <h4>${esc(c.title)}</h4>
          <ul>${(c.items || []).map((it) => `<li>${renderRich(it)}</li>`).join("")}</ul>
        </div>`).join("")}</div>`;
    }
    if (d.type === "flow_steps") {
      return `<div class="diag-flow">${(d.steps || []).map((st, idx) => `
        <div class="diag-step"><strong>STEP ${idx + 1}｜${esc(st.label || "")}</strong><div>${renderRich(st.text || st.value || "")}</div></div>`).join("")}</div>`;
    }
    if (d.type === "formula_box") {
      return `<div class="diag-formula">${renderRich(d.formula || "")}${d.note ? `<div style="font-size:11px;font-weight:600;margin-top:4px;opacity:0.85;">${renderRich(d.note)}</div>` : ""}</div>`;
    }
    if (d.type === "key_table") {
      return `<table class="diag-tbl">${(d.rows || []).map((r) => `<tr><th>${renderRich(r.label)}</th><td>${renderRich(r.value)}</td></tr>`).join("")}</table>`;
    }
    return "";
  }

  // ===== VIEWS =====
  function renderHome() {
    const pred = calcPredictedScore();
    const nextLesson = App.lessons.find((l) => !state.completedLessons[l.id] && Store.isLessonUnlocked(l.id)) || App.lessons[0];
    const rc = getReviewCount();
    const daysLeft = state.examDate ? Math.max(0, Math.ceil((new Date(state.examDate) - new Date(todayStr())) / 86400000)) : null;

    return `
      <section class="score-hero">
        <div class="hero-top">
          <span class="hero-eyebrow">2026年法令対応｜宅建業法20・権利14・法令8・税他8</span>
          <button type="button" class="plan-pill-btn ${Store.isPro() ? "pro" : ""}" id="hero-plan-btn">${Store.isPro() ? "👑 フル版解放済み" : "👑 フル版 ¥1,000"}</button>
        </div>
        <div class="score-title-row">
          <h1>50点ターゲット盤</h1>
          <div class="score-big">${pred.total} <small>/ 50点（予想）</small></div>
        </div>
        <div style="padding-top:16px;">
          <div class="gauge-wrap">
            <div class="gauge-bar">
              ${App.stages.map((s) => `<div class="gauge-seg" style="width:${(pred.byStage[s.id].pts / 50) * 100}%;background:${s.color};"></div>`).join("")}
            </div>
            <div class="gauge-pass-line"></div>
            <span class="gauge-pass-tag">合格目安 37点</span>
          </div>
        </div>
        <div class="gauge-legend">
          ${App.stages.map((s) => `<span><i class="legend-dot" style="background:${s.color};"></i>${esc(s.short)} ${Math.round(pred.byStage[s.id].pts)}/${s.examQuestions}</span>`).join("")}
        </div>
        <div class="hero-stats">
          <span class="stat-chip">🔥 連続 ${getStreak()}日</span>
          <span class="stat-chip">📑 単元 ${getCompletedCount()}/${App.lessons.length}</span>
          ${rc > 0 ? `<button type="button" class="stat-chip warn" id="home-review-btn">🔁 要復習 ${rc}問</button>` : `<span class="stat-chip">✨ 要復習 0問</span>`}
        </div>
        <div class="hero-date-row">
          <label for="exam-date-input">📅 試験目標日：</label>
          <input id="exam-date-input" type="date" value="${esc(state.examDate)}" />
          ${daysLeft !== null ? `<span class="stat-chip">あと ${daysLeft}日</span>` : ""}
        </div>
        <div class="hero-actions">
          ${nextLesson ? `<button type="button" class="btn btn-primary btn-sm" data-start-lesson="${esc(nextLesson.id)}">📑 次：${esc(nextLesson.id)} を開く</button>` : ""}
          <button type="button" class="btn btn-cedar btn-sm" data-view="flash">⚖️ ひっかけ一問一答</button>
          <button type="button" class="btn btn-outline btn-sm" id="home-open-stamp-btn" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.28);">🗺️ 関係図メモ</button>
          <button type="button" class="btn btn-outline btn-sm" id="home-tuto-btn" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.28);">💡 使い方</button>
        </div>
      </section>

      <h2 class="sec-title"><span>4分野スコア配分（全50問）</span><span class="muted-small">タップで図解へ</span></h2>
      <div class="pillar-grid">
        ${App.stages.map((s) => {
          const st = pred.byStage[s.id];
          const sls = App.lessons.filter((l) => l.stage === s.id);
          const doneCnt = sls.filter((l) => state.completedLessons[l.id]).length;
          return `
            <button type="button" class="pillar-card" style="--pc:${s.color};" data-select-stage="${s.id}">
              <div class="pillar-head">
                <span class="pillar-name">${s.icon} ${esc(s.name)}</span>
                <span class="pillar-pts">目標 ${s.targetPoints}/${s.examQuestions}点</span>
              </div>
              <div class="pillar-desc">${esc(s.desc)}</div>
              <div class="pbar"><i style="width:${Math.round(st.ratio * 100)}%;background:${s.color};"></i></div>
              <div class="pillar-meta"><span>単元 ${doneCnt}/${sls.length}</span><span>習得 ${st.mastered}/${st.total}問</span></div>
            </button>`;
        }).join("")}
      </div>`;
  }

  function renderLearn() {
    if (activeLessonId) return renderSlideViewer(getLessonById(activeLessonId));
    const stageLessons = App.lessons.filter((l) => l.stage === selectedStage);
    return `
      <div class="stage-tabs">
        ${App.stages.map((s) => `<button type="button" class="stage-tab ${s.id === selectedStage ? "active" : ""}" data-stage-tab="${s.id}">${s.icon} ${esc(s.short)}（${s.examQuestions}問）</button>`).join("")}
      </div>
      <div class="lesson-list">
        ${stageLessons.map((l) => {
          const unlocked = Store.isLessonUnlocked(l.id);
          const done = !!state.completedLessons[l.id];
          return `
            <div class="lesson-row ${done ? "done" : ""} ${unlocked ? "" : "locked"}">
              <div class="lesson-info">
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="pill ${unlocked ? "free" : "pro"}">${unlocked ? "無料" : "フル版"}</span>
                  <span class="muted-small">単元 ${esc(l.id)} ・ 約${l.estimatedMinutes}分</span>
                  ${done ? `<span class="pill free">✓ 完了</span>` : ""}
                </div>
                <div class="lesson-title">${esc(l.title)}</div>
                <div class="lesson-sub">${esc(l.subtitle)}</div>
              </div>
              <div class="lesson-btns">
                <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-lesson="${esc(l.id)}">${unlocked ? "📑 図解" : "🔒 解放"}</button>
                <button type="button" class="btn btn-outline btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? "💼 6問" : "🔒 演習"}</button>
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }

  function renderSlideViewer(lesson) {
    if (!lesson) { activeLessonId = null; return renderLearn(); }
    const sl = lesson.slides[activeSlideIdx] || lesson.slides[0];
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="back-learn-btn">← 単元一覧へ</button>
        <span class="pill">${esc(lesson.id)} ｜ スライド ${activeSlideIdx + 1} / ${lesson.slides.length}</span>
      </div>
      <div class="slide-box">
        <h2 style="margin:0;font-size:18px;">${esc(sl.title)}</h2>
        ${renderDiagram(sl.diagram)}
        <div class="slide-body">${renderRich(sl.body)}</div>
        ${sl.keyPoint ? `<div class="slide-kp">📌 急所：${renderRich(sl.keyPoint)}</div>` : ""}
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="slide-prev-btn" ${activeSlideIdx === 0 ? "disabled" : ""}>← 前へ</button>
          ${activeSlideIdx < lesson.slides.length - 1
            ? `<button type="button" class="btn btn-primary" id="slide-next-btn">次へ →</button>`
            : `<button type="button" class="btn btn-cedar" id="slide-finish-btn">✓ 完了して演習6問へ</button>`}
        </div>
      </div>`;
  }

  function renderFlash() {
    const deck = App.flashDecks.find((d) => d.id === activeDeckId) || App.flashDecks[0];
    const card = deck.cards[judgeIdx % deck.cards.length];
    const okPick = judgePicked !== null;
    const hit = okPick && judgePicked === card.isValid;
    return `
      <div class="card">
        <div style="font-size:16px;font-weight:900;">⚖️ ひっかけ一問一答（全80肢・無料）</div>
        <div class="muted-small">4択の1肢ずつを「正しい / 誤り」で高速判定。本試験のひっかけパターンを体に覚えさせましょう。</div>
      </div>
      <div class="deck-grid">
        ${App.flashDecks.map((d) => `
          <button type="button" class="deck-card ${d.id === deck.id ? "active" : ""}" data-select-deck="${esc(d.id)}">
            <span class="pill free" style="align-self:flex-start;">${esc(d.badge)}</span>
            <strong style="font-size:14px;">${esc(d.title)}</strong>
            <span class="muted-small">${esc(d.desc)}</span>
          </button>`).join("")}
      </div>
      <div class="judge-stage">
        <div class="judge-top">
          <span class="pill">${esc(card.tag)}</span>
          <span class="muted-small">肢 ${(judgeIdx % deck.cards.length) + 1} / ${deck.cards.length}</span>
          <span class="pill pro">🔥 ${judgeCombo} 連続正解</span>
        </div>
        <div class="judge-prompt">${esc(card.prompt)}</div>
        <div class="judge-btns">
          <button type="button" class="judge-btn ${okPick ? (card.isValid ? "ok-sel" : judgePicked === true ? "ng-sel" : "") : ""}" data-judge="true" ${okPick ? "disabled" : ""}>⭕ 正しい</button>
          <button type="button" class="judge-btn ${okPick ? (!card.isValid ? "ok-sel" : judgePicked === false ? "ng-sel" : "") : ""}" data-judge="false" ${okPick ? "disabled" : ""}>❌ 誤り</button>
        </div>
        ${okPick ? `
          <div class="judge-result ${hit ? "ok" : "ng"}">
            <strong>${hit ? "⭕ 正解！" : `✕ 不正解（正解は「${card.isValid ? "正しい" : "誤り"}」）`}</strong><br/>
            <span>急所：${esc(card.trapPoint)}</span><br/>
            <span class="muted-small">${esc(card.detail)}</span>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-primary" id="judge-next-btn">次の肢へ →</button>
          </div>` : ""}
      </div>`;
  }

  function startQuiz(title, items, useShuffle) {
    if (!items.length) { showToast("該当する問題がありません"); return; }
    quizSession = {
      title,
      instances: items.map((q) => (typeof q.generator === "function" ? Object.assign({}, q, q.generator(!!useShuffle)) : Object.assign({}, q))),
      idx: 0,
      selectedChoice: null,
      values: {},
      checked: false,
      hits: 0
    };
    view = "practice";
    render();
  }

  function renderPractice() {
    if (quizSession) return renderQuizSession();
    const rc = getReviewCount();
    return `
      <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <strong style="font-size:15px;">💼 演習・数字シャッフル復習</strong>
          <div class="muted-small">間違えた問題は自動で「要復習」に入ります。計算問題は数字を変えて再出題可能！</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="start-review-btn" ${rc === 0 ? "disabled" : ""}>🔁 要復習 ${rc}問を解く</button>
      </div>
      <h2 class="sec-title"><span>分野別・特訓道場（5種）</span></h2>
      <div class="dojo-grid">
        ${App.dojos.map((d) => {
          const unlocked = Store.isDojoUnlocked(d);
          const cnt = App.questions.filter(d.filter).length;
          return `<button type="button" class="dojo-card" style="--dc:${unlocked ? "#9a3412" : "#78716c"};" data-start-dojo="${esc(d.id)}">
            <span class="pill ${unlocked ? "free" : "pro"}" style="align-self:flex-start;">${unlocked ? "無料" : "フル版"}</span>
            <strong style="font-size:14px;">${esc(d.title)}</strong>
            <span class="muted-small">${esc(d.desc)}（${cnt}問）</span>
          </button>`;
        }).join("")}
      </div>
      <h2 class="sec-title"><span>単元別 6問ドリル</span></h2>
      <div class="lesson-list">
        ${App.lessons.map((l) => {
          const unlocked = Store.isLessonUnlocked(l.id);
          return `<div class="lesson-row ${unlocked ? "" : "locked"}">
            <div class="lesson-info">
              <div class="lesson-title">${esc(l.id)}｜${esc(l.title)}</div>
              <div class="lesson-sub">${esc(l.subtitle)}</div>
            </div>
            <div class="lesson-btns">
              <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? "解く" : "🔒 解放"}</button>
              ${unlocked ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-shuffle="${esc(l.id)}">🔀 数字変え</button>` : ""}
            </div>
          </div>`;
        }).join("")}
      </div>`;
  }

  function renderQuizSession() {
    const q = quizSession.instances[quizSession.idx];
    const isLast = quizSession.idx === quizSession.instances.length - 1;
    let bodyHtml = "";
    if (q.type === "choice") {
      bodyHtml = `<div class="quiz-opts">${q.options.map((opt, idx) => {
        let cls = "opt-btn";
        if (quizSession.checked) {
          if (idx === q.answerIndex) cls += " correct";
          else if (idx === quizSession.selectedChoice) cls += " wrong";
        } else if (idx === quizSession.selectedChoice) cls += " selected";
        return `<button type="button" class="${cls}" data-quiz-choice="${idx}" ${quizSession.checked ? "disabled" : ""}>${idx + 1}. ${esc(stripBrackets(opt))}</button>`;
      }).join("")}</div>`;
    } else {
      bodyHtml = (q.fields || []).map((f, idx) => `
        <div class="num-field">
          <label class="muted-small" for="qnum-${idx}">${esc(f.label)}（${esc(f.unit || "")}）</label>
          <div class="num-row">
            <input id="qnum-${idx}" class="quiz-num-input" data-qnum="${idx}" inputmode="decimal" value="${esc(quizSession.values[idx] || "")}" ${quizSession.checked ? "disabled" : ""} placeholder="数値を入力" />
            <button type="button" class="sign-btn" data-sign-target="qnum-${idx}" ${quizSession.checked ? "disabled" : ""}>±</button>
          </div>
        </div>`).join("");
    }
    const isHit = quizSession.checked && isQuizHit(q);
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="quiz-exit-btn">← 演習一覧へ</button>
        <span class="pill">${esc(quizSession.title)} ｜ Q${quizSession.idx + 1}/${quizSession.instances.length}</span>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:15px;font-weight:800;line-height:1.65;">${renderRich(q.question)}</div>
        ${bodyHtml}
        ${!quizSession.checked
          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="quiz-check-btn">判定する</button>
              <button type="button" class="btn btn-outline" id="quiz-open-memo-btn">🗺️ 関係図メモ</button>
            </div>`
          : `<div class="expl-box ${isHit ? "ok" : "ng"}"><strong>${isHit ? "⭕ 正解！" : "✕ 不正解"}</strong>\n${renderRich(q.explanation)}${q.commonMistake ? `\n\n⚠ よくあるミス：${renderRich(q.commonMistake)}` : ""}</div>
             <div style="display:flex;justify-content:flex-end;">
               <button type="button" class="btn btn-cedar" id="quiz-next-btn">${isLast ? "結果を見る" : "次の問題へ →"}</button>
             </div>`}
      </div>`;
  }

  function isQuizHit(q) {
    if (q.type === "choice") return quizSession.selectedChoice === q.answerIndex;
    return (q.fields || []).every((f, idx) => {
      const v = parseNumeric(quizSession.values[idx]);
      return !isNaN(v) && Math.abs(v - f.answer) < 0.01;
    });
  }

  function startMockExam(examId) {
    const ex = App.mockExams.find((m) => m.id === examId);
    if (!ex) return;
    if (!Store.isMockUnlocked(ex)) { openPaywall(); return; }
    clearInterval(mockTimerInterval);
    mockSession = { exam: ex, secIdx: 0, answers: {}, remainingSec: ex.durationMinutes * 60, submitted: false, result: null };
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.submitted) return;
      mockSession.remainingSec--;
      const t = document.getElementById("mock-timer");
      if (t) t.textContent = formatTime(Math.max(0, mockSession.remainingSec));
      if (mockSession.remainingSec <= 0) submitMock();
    }, 1000);
    view = "mock";
    render();
  }
  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function submitMock() {
    if (!mockSession || mockSession.submitted) return;
    clearInterval(mockTimerInterval);
    const ex = mockSession.exam;
    let totalScore = 0, totalMax = 0;
    const secResults = ex.sections.map((sec) => {
      let sScore = 0, sMax = 0;
      sec.items.forEach((it) => {
        const ans = mockSession.answers[it.id] || {};
        sMax += it.points;
        if (it.type === "choice") {
          if (ans.choiceIndex === it.answerIndex) sScore += it.points;
        } else {
          const fs = it.fields || [];
          if (fs.length && fs.every((f, idx) => {
            const v = parseNumeric(ans.values?.[idx]);
            return !isNaN(v) && Math.abs(v - f.answer) < 0.01;
          })) sScore += it.points;
        }
      });
      totalScore += sScore; totalMax += sMax;
      return { label: sec.tabLabel || sec.title, score: sScore, max: sMax };
    });
    const passed = totalScore >= ex.passingScore;
    mockSession.submitted = true;
    mockSession.result = { totalScore, totalMax, passed, secResults };
    state.mockHistory.unshift({ examId: ex.id, title: ex.title, score: totalScore, max: totalMax, passed, date: todayStr() });
    state.mockHistory = state.mockHistory.slice(0, 12);
    markStudyToday();
    render();
  }

  function renderMock() {
    if (mockSession) return renderMockSession();
    return `
      <div class="card">
        <strong style="font-size:15px;">⏱️ 宅建士 本番形式 模試（全3回）</strong>
        <div class="muted-small">第1・2回はハーフ模試（25問×2点＝50点満点）、第3回は<strong>本試験フル模試（全50問×1点＝50点満点・120分）</strong>です。</div>
      </div>
      <div class="lesson-list">
        ${App.mockExams.map((ex) => {
          const unlocked = Store.isMockUnlocked(ex);
          return `<div class="lesson-row ${unlocked ? "" : "locked"}">
            <div class="lesson-info">
              <span class="pill ${unlocked ? "free" : "pro"}">${unlocked ? "無料" : "フル版"}</span>
              <div class="lesson-title">${esc(ex.title)}</div>
              <div class="lesson-sub">制限時間：${ex.durationMinutes}分 ／ ${ex.totalPoints}点満点（${ex.passingScore}点合格）</div>
            </div>
            <button type="button" class="btn ${unlocked ? "btn-cedar" : "btn-outline"} btn-sm" data-start-mock="${esc(ex.id)}">${unlocked ? "模試をはじめる" : "🔒 フル版で解放"}</button>
          </div>`;
        }).join("")}
      </div>
      ${state.mockHistory.length ? `<div class="card"><strong>受験履歴</strong><div class="muted-small" style="margin-top:6px;">${state.mockHistory.map((h) => `${esc(h.date)}｜${esc(h.title)}：<strong>${h.score}/${h.max}点</strong>（${h.passed ? "合格" : "再挑戦"}）`).join("<br/>")}</div></div>` : ""}`;
  }

  function renderMockSession() {
    const ex = mockSession.exam;
    const sec = ex.sections[mockSession.secIdx];
    const r = mockSession.result;
    return `
      <div class="card mock-header">
        <button type="button" class="btn btn-outline btn-sm" id="mock-exit-btn">← 一覧へ</button>
        <strong>${esc(ex.title)}</strong>
        <span class="timer-chip" id="mock-timer">${formatTime(Math.max(0, mockSession.remainingSec))}</span>
      </div>
      ${r ? `<div class="expl-box ${r.passed ? "ok" : "ng"}"><strong>${r.passed ? "🎉 合格ライン突破！" : "💪 あと少し！"} ${r.totalScore} / ${r.totalMax}点</strong>\n${r.secResults.map((x) => `・${x.label}：${x.score}/${x.max}点`).join("\n")}</div>` : ""}
      <div class="mock-tabs">
        ${ex.sections.map((s, idx) => `<button type="button" class="mock-tab ${idx === mockSession.secIdx ? "active" : ""}" data-mock-sec="${idx}">${esc(s.tabLabel || s.label || s.title)} (${s.points}点)</button>`).join("")}
      </div>
      <div class="card">
        <strong style="font-size:15px;">${esc(sec.title)}</strong>
        ${sec.referenceHtml ? `<div style="margin-top:8px;">${sec.referenceHtml}</div>` : ""}
        ${sec.items.map((it, i) => {
          const ans = mockSession.answers[it.id] || {};
          return `<div class="mock-item">
            <div style="font-weight:800;font-size:14px;">問${i + 1}（${it.points}点）：${esc(stripBrackets(it.question))}</div>
            ${it.type === "choice" ? `<div class="quiz-opts">${it.options.map((o, oi) => {
              let cls = "opt-btn";
              if (mockSession.submitted) {
                if (oi === it.answerIndex) cls += " correct";
                else if (oi === ans.choiceIndex) cls += " wrong";
              } else if (oi === ans.choiceIndex) cls += " selected";
              return `<button type="button" class="${cls}" data-mock-choice="${esc(it.id)}" data-oi="${oi}" ${mockSession.submitted ? "disabled" : ""}>${oi + 1}. ${esc(stripBrackets(o))}</button>`;
            }).join("")}</div>` : (it.fields || []).map((f, fi) => `
              <div class="num-field">
                <label class="muted-small" for="mnum-${esc(it.id)}-${fi}">${esc(f.label)}（${esc(f.unit || "")}）</label>
                <div class="num-row">
                  <input id="mnum-${esc(it.id)}-${fi}" class="mock-num-input" data-mock-num="${esc(it.id)}" data-fi="${fi}" inputmode="decimal" value="${esc(ans.values?.[fi] || "")}" ${mockSession.submitted ? "disabled" : ""} />
                  <button type="button" class="sign-btn" data-sign-target="mnum-${esc(it.id)}-${fi}" ${mockSession.submitted ? "disabled" : ""}>±</button>
                </div>
              </div>`).join("")}
            ${mockSession.submitted ? `<div class="expl-box">${esc(stripBrackets(it.explanation))}</div>` : ""}
          </div>`;
        }).join("")}
        ${!mockSession.submitted ? `<div style="margin-top:14px;"><button type="button" class="btn btn-cedar btn-full" id="mock-submit-btn">採点して結果を見る</button></div>` : ""}
      </div>`;
  }

  function render() {
    updateChrome();
    const main = $("#main-content");
    if (!main) return;
    if (view === "home") main.innerHTML = renderHome();
    else if (view === "learn") main.innerHTML = renderLearn();
    else if (view === "flash") main.innerHTML = renderFlash();
    else if (view === "practice") main.innerHTML = renderPractice();
    else if (view === "mock") main.innerHTML = renderMock();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ===== MODALS & TOOLS =====
  function openPaywall() {
    const pp = $("#paywall-price"); if (pp) pp.textContent = Store.getPrice();
    $("#paywall-modal").hidden = false;
  }
  function openLegal(kind) {
    const titles = { privacy: "プライバシーポリシー", terms: "利用規約", support: "サポート" };
    const bodies = {
      privacy: "本アプリは氏名・メールアドレス・位置情報などの個人データを一切収集しません。学習データやメモは端末内（localStorage）にのみ保存されます。買い切り課金はApple StoreKit 2で安全に処理されます。",
      terms: "本アプリは個人開発による非公式の学習支援アプリであり、不動産適正取引推進機構・国土交通省とは一切関係ありません。フル版は買い切り ¥1,000（追加課金なし）です。",
      support: "購入の復元は「設定・購入管理」または購入画面から行えます。お問い合わせ：ramuza0113@gmail.com"
    };
    $("#legal-title").textContent = titles[kind] || "ご案内";
    $("#legal-body").textContent = bodies[kind] || "";
    $("#legal-modal").hidden = false;
  }
  const TUTO = [
    { t: "50点ターゲット盤で合格力を把握", b: "本試験配点（宅建業法20・権利14・法令8・税他8）に合わせて、現在の予想得点と合格目安37点ラインをひと目で確認できます。" },
    { t: "関係図スタンプ付き・方眼手書きメモ", b: "右上の「✏️ メモ」を開くと、「＋A→B→C図」「＋貸主・抵当図」「＋報酬速算枠」を1タップで方眼用紙に自動描画！上から指やApple Pencilで書き込めます。" },
    { t: "無料の一問一答80肢＆×1.1電卓", b: "ひっかけ一問一答80肢と35/37条早見表はずっと無料。報酬計算は「🧮 電卓」の「×1.1」ボタンから解答欄へ自動転記できます！" }
  ];
  function showTutorial(stepIdx) {
    tutoStep = stepIdx || 0;
    const item = TUTO[tutoStep];
    $("#tuto-title").textContent = item.t;
    $("#tuto-body").textContent = item.b;
    $("#tuto-dots").innerHTML = TUTO.map((_, i) => `<i class="tuto-dot ${i === tutoStep ? "active" : ""}"></i>`).join("");
    $("#tuto-next-btn").textContent = tutoStep === TUTO.length - 1 ? "はじめる！" : "次へ →";
    $("#welcome-modal").hidden = false;
  }

  // Calculator
  function calcKey(k) {
    const disp = () => { $("#calc-display").textContent = calcDisplay; $("#calc-expr").textContent = calcExpr || "\u00a0"; };
    if (k === "C") { calcDisplay = "0"; calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = false; return disp(); }
    if (k === "BS") {
      if (calcResetNext || calcDisplay === "エラー") { calcDisplay = "0"; calcResetNext = false; }
      else { calcDisplay = calcDisplay.length > 1 ? calcDisplay.slice(0, -1) : "0"; }
      return disp();
    }
    if (k === "TAX") {
      if (calcDisplay === "エラー") return disp();
      if (calcPendingOp && !calcResetNext) calcKey("=");
      if (calcDisplay === "エラー") return disp();
      const v = Number(calcDisplay);
      if (Number.isFinite(v)) { calcExpr = `${calcDisplay} × 1.1`; calcDisplay = String(Number((v * 1.1).toPrecision(12))); calcResetNext = true; }
      return disp();
    }
    if (["+", "-", "*", "/"].includes(k)) {
      if (calcDisplay === "エラー") return disp();
      if (calcPendingOp && !calcResetNext) calcKey("=");
      if (calcDisplay === "エラー") return disp();
      calcPrevVal = Number(calcDisplay); calcPendingOp = k;
      calcExpr = `${calcDisplay} ${{ "+": "＋", "-": "−", "*": "×", "/": "÷" }[k]}`;
      calcResetNext = true; return disp();
    }
    if (k === "=") {
      if (!calcPendingOp || calcPrevVal === null || calcDisplay === "エラー") return disp();
      const b = Number(calcDisplay);
      if (calcPendingOp === "/" && b === 0) {
        calcDisplay = "エラー"; calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = true; return disp();
      }
      let r = b;
      if (calcPendingOp === "+") r = calcPrevVal + b;
      else if (calcPendingOp === "-") r = calcPrevVal - b;
      else if (calcPendingOp === "*") r = calcPrevVal * b;
      else if (calcPendingOp === "/") r = calcPrevVal / b;
      calcDisplay = Number.isFinite(r) ? String(Number(r.toPrecision(12))) : "エラー";
      calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = true; return disp();
    }
    if (calcResetNext || calcDisplay === "エラー") { calcDisplay = k === "." ? "0." : (k === "00" ? "0" : k); calcResetNext = false; }
    else {
      if (k === "." && calcDisplay.includes(".")) return;
      calcDisplay = (calcDisplay === "0" && k !== ".") ? (k === "00" ? "0" : k) : calcDisplay + k;
    }
    disp();
  }

  // Events
  document.addEventListener("focusin", (e) => { if (e.target.matches(".quiz-num-input, .mock-num-input")) lastFocusedInput = e.target; });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "exam-date-input") { state.examDate = t.value; saveState(); render(); }
    else if (t.id === "memo-textarea") { state.memo = t.value; saveState(); }
    else if (t.dataset.qnum !== undefined && quizSession) { quizSession.values[t.dataset.qnum] = t.value; }
    else if (t.dataset.mockNum !== undefined && mockSession) {
      const id = t.dataset.mockNum, fi = t.dataset.fi;
      mockSession.answers[id] = mockSession.answers[id] || { values: {} };
      mockSession.answers[id].values = mockSession.answers[id].values || {};
      mockSession.answers[id].values[fi] = t.value;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "import-data-input" && e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(String(reader.result)));
          saveState(); showToast("バックアップを読み込みました"); render();
        } catch { showToast("JSONの読み込みに失敗しました"); }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  document.addEventListener("click", (e) => {
    // Calculator keys
    const ck = e.target.closest("[data-ck]");
    if (ck) { calcKey(ck.dataset.ck); return; }

    // Sign toggle (±)
    const sb = e.target.closest("[data-sign-target]");
    if (sb) {
      const inp = document.getElementById(sb.dataset.signTarget);
      if (inp && !inp.disabled) {
        const cur = inp.value.trim();
        inp.value = cur.startsWith("-") ? cur.slice(1) : (cur ? "-" + cur : "-");
        inp.dispatchEvent(new Event("input", { bubbles: true }));
      }
      return;
    }

    // Glossary chip
    const gc = e.target.closest("[data-term]");
    if (gc) {
      const term = gc.dataset.term;
      $("#glossary-term").textContent = term;
      $("#glossary-def").textContent = App.glossary[term] || "解説が見つかりませんでした。";
      $("#glossary-modal").hidden = false;
      return;
    }

    // Legal link
    const ll = e.target.closest("[data-open-legal]");
    if (ll) { openLegal(ll.dataset.openLegal); return; }

    // Memo templates
    const mt = e.target.closest("[data-memo-tpl]");
    if (mt) {
      const tpls = {
        abc: "\n【A→B→C関係】\nA（本人/売主）→ B（相手/買主）→ C（第三者）\n取消前/後？｜善意/無過失？｜登記先後？\n",
        fee: "\n【報酬計算】\n税抜価額：万円\n通常(400万超)：×3%＋6万＝万円\n空家800万以下：特例税込33万円（事前承諾）\n",
        area: "\n【面積基準】\n開発：1,000 / 3,000 / 10,000㎡\n国土：2,000 / 5,000 / 10,000㎡（買主2週間）\n",
        doc: "\n【35条 vs 37条】\n35条：契約前・説明あり・士証提示・記名のみ\n37条：契約後・説明なし・記名のみ・電子OK\n"
      };
      const ta = $("#memo-textarea");
      ta.value += tpls[mt.dataset.memoTpl] || "";
      state.memo = ta.value; saveState();
      return;
    }

    // View nav
    const vb = e.target.closest("[data-view]");
    if (vb) {
      view = vb.dataset.view;
      if (view === "learn") activeLessonId = null;
      if (view === "practice") quizSession = null;
      if (view === "mock") { clearInterval(mockTimerInterval); mockSession = null; }
      render(); return;
    }

    // Stage card / tab
    const ss = e.target.closest("[data-select-stage]");
    if (ss) { selectedStage = Number(ss.dataset.selectStage); activeLessonId = null; view = "learn"; render(); return; }
    const st = e.target.closest("[data-stage-tab]");
    if (st) { selectedStage = Number(st.dataset.stageTab); render(); return; }

    // Lesson / Quiz triggers
    const sl = e.target.closest("[data-start-lesson]");
    if (sl) {
      const id = sl.dataset.startLesson;
      if (!Store.isLessonUnlocked(id)) { openPaywall(); return; }
      activeLessonId = id; activeSlideIdx = 0; view = "learn"; render(); return;
    }
    const suq = e.target.closest("[data-start-unit-quiz]");
    if (suq) {
      const id = suq.dataset.startUnitQuiz;
      if (!Store.isLessonUnlocked(id)) { openPaywall(); return; }
      startQuiz(`単元 ${id}`, App.questions.filter((q) => q.lessonId === id), false); return;
    }
    const sus = e.target.closest("[data-start-unit-shuffle]");
    if (sus) {
      const id = sus.dataset.startUnitShuffle;
      if (!Store.isLessonUnlocked(id)) { openPaywall(); return; }
      startQuiz(`単元 ${id}（数字変え）`, App.questions.filter((q) => q.lessonId === id), true); return;
    }
    const sd = e.target.closest("[data-start-dojo]");
    if (sd) {
      const d = App.dojos.find((x) => x.id === sd.dataset.startDojo);
      if (!d) return;
      if (!Store.isDojoUnlocked(d)) { openPaywall(); return; }
      startQuiz(d.title, App.questions.filter(d.filter), false); return;
    }

    // Flash / 一問一答
    const dk = e.target.closest("[data-select-deck]");
    if (dk) { activeDeckId = dk.dataset.selectDeck; judgeIdx = 0; judgePicked = null; render(); return; }
    const jb = e.target.closest("[data-judge]");
    if (jb && judgePicked === null) {
      const deck = App.flashDecks.find((d) => d.id === activeDeckId) || App.flashDecks[0];
      const card = deck.cards[judgeIdx % deck.cards.length];
      judgePicked = jb.dataset.judge === "true";
      if (judgePicked === card.isValid) { judgeCombo++; markStudyToday(); } else judgeCombo = 0;
      render(); return;
    }

    // Quiz choice / mock choice
    const qc = e.target.closest("[data-quiz-choice]");
    if (qc && quizSession && !quizSession.checked) { quizSession.selectedChoice = Number(qc.dataset.quizChoice); render(); return; }
    const sm = e.target.closest("[data-start-mock]");
    if (sm) { startMockExam(sm.dataset.startMock); return; }
    const ms = e.target.closest("[data-mock-sec]");
    if (ms && mockSession) { mockSession.secIdx = Number(ms.dataset.mockSec); render(); return; }
    const mc = e.target.closest("[data-mock-choice]");
    if (mc && mockSession && !mockSession.submitted) {
      const id = mc.dataset.mockChoice;
      mockSession.answers[id] = mockSession.answers[id] || {};
      mockSession.answers[id].choiceIndex = Number(mc.dataset.oi);
      render(); return;
    }

    // Button ID actions (closest handles nested <span> clicks!)
    const actionBtn = e.target.closest("button[id]");
    if (!actionBtn) return;
    switch (actionBtn.id) {
      case "toggle-draw-btn": HW.toggle(); break;
      case "toggle-cheat-btn": { const c = $("#cheat-drawer"); c.hidden = !c.hidden; if (!c.hidden) $("#calc-panel").hidden = true; break; }
      case "close-cheat-btn": $("#cheat-drawer").hidden = true; break;
      case "toggle-calc-btn": { const c = $("#calc-panel"); c.hidden = !c.hidden; if (!c.hidden) $("#cheat-drawer").hidden = true; break; }
      case "close-calc-btn": $("#calc-panel").hidden = true; break;
      case "calc-paste-btn": {
        const target = (lastFocusedInput && document.body.contains(lastFocusedInput) && !lastFocusedInput.disabled)
          ? lastFocusedInput
          : $(".quiz-num-input:not(:disabled), .mock-num-input:not(:disabled)");
        if (target) { target.value = calcDisplay; target.dispatchEvent(new Event("input", { bubbles: true })); lastFocusedInput = target; showToast(`解答欄に ${calcDisplay} を転記しました`); }
        else showToast("先に解答の数値欄をタップしてください");
        break;
      }
      case "toggle-theme-btn": state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); updateChrome(); break;
      case "topbar-data-modal-btn":
        $("#settings-plan-box").textContent = Store.isPro() ? "👑 フル版（全32単元・模試3回分 解放済み）" : `無料体験中（7単元・一問一答80肢）｜フル版：${Store.getPrice()} 買い切り`;
        $("#data-modal").hidden = false;
        break;
      case "close-data-modal-btn": $("#data-modal").hidden = true; break;
      case "close-glossary-btn": $("#glossary-modal").hidden = true; break;
      case "close-paywall-btn": $("#paywall-modal").hidden = true; break;
      case "close-legal-btn": $("#legal-modal").hidden = true; break;
      case "close-welcome-btn":
      case "tuto-skip-btn": state.welcomeSeen = true; saveState(); $("#welcome-modal").hidden = true; break;
      case "tuto-next-btn":
        if (tutoStep < TUTO.length - 1) showTutorial(tutoStep + 1);
        else { state.welcomeSeen = true; saveState(); $("#welcome-modal").hidden = true; }
        break;
      case "hero-plan-btn": if (!Store.isPro()) openPaywall(); break;
      case "home-review-btn":
      case "start-review-btn":
        startQuiz("要復習ドリル", App.questions.filter((q) => state.progress[q.id]?.status === "review"), true); break;
      case "home-open-stamp-btn":
      case "quiz-open-memo-btn": HW.open("draw"); break;
      case "home-tuto-btn":
      case "open-tutorial-btn": $("#data-modal").hidden = true; showTutorial(0); break;
      case "clear-memo-btn": state.memo = ""; $("#memo-textarea").value = ""; saveState(); break;
      case "paywall-buy-btn":
        Store.purchase().then((r) => { showToast(r.message); if (r.ok) { $("#paywall-modal").hidden = true; render(); } });
        break;
      case "paywall-restore-btn":
      case "settings-restore-btn":
        Store.restore().then((r) => { showToast(r.message); if (r.ok) { $("#paywall-modal").hidden = true; $("#data-modal").hidden = true; render(); } });
        break;
      case "export-data-btn": {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "takken-backup.json"; a.click();
        showToast("JSONバックアップを書き出しました"); break;
      }
      case "reset-data-btn":
        if (confirm("学習データをすべてリセットしますか？")) { state = structuredClone(DEFAULT_STATE); saveState(); $("#data-modal").hidden = true; render(); showToast("リセットしました"); }
        break;
      case "back-learn-btn": activeLessonId = null; render(); break;
      case "slide-prev-btn": if (activeSlideIdx > 0) { activeSlideIdx--; render(); } break;
      case "slide-next-btn": activeSlideIdx++; render(); break;
      case "slide-finish-btn": {
        state.completedLessons[activeLessonId] = true; markStudyToday();
        const lid = activeLessonId; activeLessonId = null;
        startQuiz(`単元 ${lid} 演習`, App.questions.filter((q) => q.lessonId === lid), false);
        break;
      }
      case "judge-next-btn": judgeIdx++; judgePicked = null; render(); break;
      case "quiz-exit-btn": quizSession = null; render(); break;
      case "quiz-check-btn": {
        if (!quizSession) break;
        const q = quizSession.instances[quizSession.idx];
        const hit = isQuizHit(q);
        quizSession.checked = true;
        if (hit) { quizSession.hits++; state.progress[q.id] = { status: "mastered" }; }
        else state.progress[q.id] = { status: "review" };
        markStudyToday();
        render(); break;
      }
      case "quiz-next-btn":
        if (quizSession.idx < quizSession.instances.length - 1) {
          quizSession.idx++; quizSession.selectedChoice = null; quizSession.values = {}; quizSession.checked = false; render();
        } else {
          showToast(`完了！ ${quizSession.hits} / ${quizSession.instances.length} 問正解`);
          quizSession = null; render();
        }
        break;
      case "mock-exit-btn": clearInterval(mockTimerInterval); mockSession = null; render(); break;
      case "mock-submit-btn": submitMock(); break;
    }
  });

  // Boot
  const memoEl = $("#memo-textarea");
  if (memoEl) memoEl.value = state.memo || "";
  Store.init().then(() => updateChrome());
  Store.onChange(() => render());
  render();
  if (!state.welcomeSeen && !location.search.includes("probe=")) showTutorial(0);
})();
