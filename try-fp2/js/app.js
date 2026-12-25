(function () {
  "use strict";

  const App = window.FPApp || {};
  const Store = window.FPStore || {
    PRODUCT_ID: "jp.ramuza.fp2master.pro",
    FREE_LESSONS: ["1-1", "1-2", "1-3", "1-4", "1-5", "1-6", "2-1", "3-1"],
    isPro: () => false,
    isLessonUnlocked: (id) => ["1-1", "1-2", "1-3", "1-4", "1-5", "1-6", "2-1", "3-1"].includes(id),
    purchasePro: () => Promise.resolve({ ok: false }),
    restorePurchases: () => Promise.resolve({ ok: false }),
    onChange: () => {}
  };

  const STORAGE_KEY = "fp2_store_state_v1";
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
  let currentView = "home";
  let learnStageFilter = "all";
  let practiceStageFilter = "all";
  let activeLesson = null;
  let activeSlideIdx = 0;
  let activeDeckId = "judge-life-risk";
  let judgeIdx = 0;
  let judgePicked = null; // true | false | null
  let judgeCombo = 0;
  let quizSession = null;
  let mockSession = null;
  let mockTimerInterval = null;
  let tutoStep = 0;
  let lastFocusedInput = null;
  let calcDisplay = "0", calcExpr = "", calcPendingOp = null, calcPrevVal = null, calcResetNext = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmtNum = (n) => Number(n).toLocaleString("ja-JP", { maximumFractionDigits: 4 });
  const stripBrackets = (s) => String(s ?? "").replace(/\[\[([^\]]+)\]\]/g, "$1");
  const renderRichText = (text) => esc(text || "").replace(/\[\[([^\]]+)\]\]/g, (_, term) => `<button type="button" class="glossary-term" data-term="${esc(term)}">${esc(term)}</button>`);

  function parseNumeric(val) {
    if (val === null || val === undefined) return NaN;
    const norm = String(val)
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/－/g, "-").replace(/−/g, "-").replace(/^[△▲]/, "-")
      .replace(/[,，\s円%万円個年日カ月㎡]/g, "");
    if (norm === "" || norm === "-") return NaN;
    return Number(norm);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
    } catch { return structuredClone(DEFAULT_STATE); }
  }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  function markStudyToday() {
    const d = new Date();
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!state.studyDays[k]) { state.studyDays[k] = true; saveState(); }
  }

  function getStreakDays() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (state.studyDays[k]) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getDaysUntilExam() {
    if (!state.examDate) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const target = new Date(state.examDate + "T00:00:00");
    return isNaN(target.getTime()) ? null : Math.ceil((target - today) / 86400000);
  }

  function showToast(msg) {
    const c = $("#toast-container"); if (!c) return;
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    c.appendChild(el); setTimeout(() => el.remove(), 2600);
  }

  const isPro = () => Store.isPro();
  const isLessonUnlocked = (id) => Store.isLessonUnlocked(id);
  const getReviewQueue = () => (App.questions || []).filter((q) => ["review0", "review1"].includes(state.progress[q.id]?.status));

  function getStageStats(stageId) {
    const qs = (App.questions || []).filter((q) => q.stage === stageId);
    const ls = (App.lessons || []).filter((l) => l.stage === stageId);
    const mastered = qs.filter((q) => state.progress[q.id]?.status === "mastered").length;
    const doneL = ls.filter((l) => state.completedLessons[l.id]).length;
    const pct = ls.length && qs.length ? Math.round(((mastered / qs.length) * 0.7 + (doneL / ls.length) * 0.3) * 100) : 0;
    return { pct: Math.min(100, pct), mastered, qTotal: qs.length, doneL, lTotal: ls.length };
  }

  function getDualReadiness() {
    const choiceQs = (App.questions || []).filter((q) => q.type === "choice");
    const numQs = (App.questions || []).filter((q) => q.type === "number");
    const cPct = choiceQs.length ? Math.round((choiceQs.filter((q) => state.progress[q.id]?.status === "mastered").length / choiceQs.length) * 100) : 0;
    const nPct = numQs.length ? Math.round((numQs.filter((q) => state.progress[q.id]?.status === "mastered").length / numQs.length) * 100) : 0;
    return { cPct, nPct, cDone: choiceQs.filter((q) => state.progress[q.id]?.status === "mastered").length, cTotal: choiceQs.length, nDone: numQs.filter((q) => state.progress[q.id]?.status === "mastered").length, nTotal: numQs.length };
  }

  function ringSVG(pct, color) {
    const r = 38, circ = 2 * Math.PI * r;
    const off = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return `<svg class="ring-svg" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="${r}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="9"/>
      <circle cx="48" cy="48" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"
        stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 48 48)"/>
      <text x="48" y="54" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">${pct}%</text>
    </svg>`;
  }

  function updateChrome() {
    const done = Object.keys(state.completedLessons).filter((k) => state.completedLessons[k]).length;
    const learnMeta = $("#nav-learn-meta"); if (learnMeta) learnMeta.textContent = `${done}/${(App.lessons || []).length || 36}`;
    const pill = $("#header-plan-pill"); if (pill) pill.textContent = isPro() ? "👑 フル版" : "無料体験中";
    const rc = getReviewQueue().length;
    const b1 = $("#nav-review-badge"), b2 = $("#bottom-review-badge");
    if (b1) { b1.hidden = rc === 0; b1.textContent = rc; }
    if (b2) { b2.hidden = rc === 0; b2.textContent = rc; }
    $$(".exec-nav-item").forEach((el) => el.classList.toggle("active", el.dataset.view === currentView));
    $$(".bottom-nav-item").forEach((el) => el.classList.toggle("active", el.dataset.view === currentView));
    document.documentElement.setAttribute("data-theme", state.theme || "light");
    const ti = $("#theme-icon"); if (ti) ti.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function renderHome() {
    const stages = App.stages || [];
    const dual = getDualReadiness();
    const doneL = Object.keys(state.completedLessons).filter((k) => state.completedLessons[k]).length;
    const streak = getStreakDays();
    const daysLeft = getDaysUntilExam();
    const reviewCount = getReviewQueue().length;
    const nextLesson = (App.lessons || []).find((l) => isLessonUnlocked(l.id) && !state.completedLessons[l.id]) || (App.lessons || [])[0];

    return `
      <section class="card desk-hero">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pill gold">2026年度CBT基準・四答択一＆実技計算</span>
          ${!isPro() ? `<button type="button" class="btn btn-gold btn-sm" id="home-pro-btn">👑 フル版 ¥1,000</button>` : `<span class="pill ok">👑 フル版解放済み</span>`}
        </div>
        <h1 style="margin:8px 0 4px;font-size:21px;font-weight:900;">FP2級 合格デスク</h1>
        <div class="rings-row">
          <div class="ring-card">
            ${ringSVG(dual.cPct, "#f59e0b")}
            <div class="ring-label">学科（四答択一）</div>
            <div class="ring-sub">定着 ${dual.cDone}/${dual.cTotal}問</div>
          </div>
          <div class="ring-card">
            ${ringSVG(dual.nPct, "#34d399")}
            <div class="ring-label">実技（計算・事例）</div>
            <div class="ring-sub">定着 ${dual.nDone}/${dual.nTotal}問</div>
          </div>
        </div>
        <div class="hero-stats-row">
          <span class="stat-chip">🔥 連続 ${streak}日</span>
          <span class="stat-chip">📑 単元 ${doneL}/36</span>
          ${reviewCount ? `<span class="stat-chip" style="border-color:#fb7185;color:#fecdd3;">🔁 要復習 ${reviewCount}問</span>` : ""}
        </div>
        <div class="exam-date-row">
          <label for="exam-date-input">📅 目標試験日：</label>
          <input id="exam-date-input" class="exam-date-input" type="date" value="${esc(state.examDate)}" />
          ${daysLeft !== null ? `<span class="pill gold">${daysLeft >= 0 ? `あと ${daysLeft}日` : "試験日経過"}</span>` : ""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${nextLesson ? `<button type="button" class="btn btn-gold btn-sm" data-start-lesson="${esc(nextLesson.id)}">📑 次：${esc(nextLesson.id)} を開く</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.28);" data-view="flash">🔍 肢別ジャッジ</button>
          <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.28);" id="open-tour-btn">💡 使い方</button>
        </div>
      </section>

      <h2 style="margin:14px 2px 8px;font-size:16px;font-weight:900;">6分野マスタリー・マトリクス</h2>
      <div class="matrix-list">
        ${stages.map((st) => {
          const m = getStageStats(st.id);
          return `<button type="button" class="matrix-row" style="--fc:${st.color};" data-jump-stage="${st.id}">
            <div>
              <div style="font-size:14px;font-weight:900;">${st.icon} ${esc(st.shortTitle)}</div>
              <div class="muted-small">${esc(st.subtitle)}</div>
            </div>
            <div style="text-align:right;">
              <span class="pill" style="background:${st.color}1a;color:${st.color};">${m.pct}%</span>
              <div class="muted-small" style="font-size:11px;">${m.doneL}/${m.lTotal}単元・${m.mastered}/${m.qTotal}問</div>
            </div>
            <div class="matrix-track"><div class="matrix-fill" style="width:${m.pct}%;"></div></div>
          </button>`;
        }).join("")}
      </div>
      <div class="legal-links-inline">
        <button type="button" class="link-btn" data-open-legal="privacy">プライバシーポリシー</button><span>・</span>
        <button type="button" class="link-btn" data-open-legal="terms">利用規約</button><span>・</span>
        <button type="button" class="link-btn" data-open-legal="support">サポート</button>
      </div>
    `;
  }

  function renderDiagram(diag) {
    if (!diag) return "";
    const cap = diag.caption ? `<div class="diagram-caption">${esc(diag.caption)}</div>` : "";
    if (diag.type === "compare_cards") {
      return `<div class="diagram-box">${cap}<div class="compare-grid">
        <div class="compare-card"><span class="pill">${esc(diag.left?.badge || "")}</span><h4>${esc(diag.left?.title || "")}</h4><ul>${(diag.left?.items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="compare-card"><span class="pill gold">${esc(diag.right?.badge || "")}</span><h4>${esc(diag.right?.title || "")}</h4><ul>${(diag.right?.items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div></div>`;
    }
    if (diag.type === "flow_steps") {
      return `<div class="diagram-box">${cap}<div class="flow-steps">${(diag.steps || []).map((st, i) => `<div class="flow-step"><strong>${i + 1}. ${esc(st.title)}</strong><span>${esc(st.sub || "")}</span></div>`).join("")}</div></div>`;
    }
    if (diag.type === "formula_box") {
      return `<div class="diagram-box">${cap}<div class="formula-box"><div class="formula-main">${esc(diag.formula || "")}</div><div class="formula-items">${(diag.items || []).map((it) => `<div class="formula-item"><span>${esc(it.label)}</span><strong>${esc(it.value)}</strong></div>`).join("")}</div></div></div>`;
    }
    if (diag.type === "key_table") {
      return `<div class="diagram-box">${cap}<div class="table-scroll"><table class="key-table"><thead><tr>${(diag.headers || []).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${(diag.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
    }
    return "";
  }

  function renderLearn() {
    if (activeLesson) {
      const l = activeLesson, s = l.slides[activeSlideIdx];
      const isLast = activeSlideIdx === l.slides.length - 1;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="back-to-lessons-btn">← 単元一覧へ</button>
          <span class="pill gold">${esc(l.id)} ・ STEP ${activeSlideIdx + 1}/${l.slides.length}</span>
        </div>
        <article class="card">
          <div class="slide-dots">${l.slides.map((_, i) => `<div class="slide-dot ${i <= activeSlideIdx ? "done" : ""}"></div>`).join("")}</div>
          <h2 class="slide-title">${esc(s.title)}</h2>
          ${renderDiagram(s.diagram)}
          <p class="slide-body">${renderRichText(s.body)}</p>
          <div class="key-point">💡 ${renderRichText(s.keyPoint)}</div>
          <div class="slide-footer">
            <button type="button" class="btn btn-outline" id="slide-prev-btn" ${activeSlideIdx === 0 ? "disabled" : ""}>← 前へ</button>
            ${isLast ? `<button type="button" class="btn btn-success" id="slide-complete-btn">✅ 完了して演習へ！</button>` : `<button type="button" class="btn btn-primary" id="slide-next-btn">次へ →</button>`}
          </div>
        </article>`;
    }

    const stages = App.stages || [];
    const chips = [{ id: "all", label: "全6分野" }, ...stages.map((s) => ({ id: String(s.id), label: `${s.icon} ${s.shortTitle}` }))];
    const list = (App.lessons || []).filter((l) => learnStageFilter === "all" || String(l.stage) === learnStageFilter);
    return `
      <h1 style="margin:0 0 10px;font-size:19px;font-weight:900;">📑 36単元 図解ノート（180スライド）</h1>
      <div class="filter-chips">${chips.map((c) => `<button type="button" class="chip ${learnStageFilter === c.id ? "active" : ""}" data-learn-filter="${c.id}">${esc(c.label)}</button>`).join("")}</div>
      <div class="lesson-list">
        ${list.map((l) => {
          const unlocked = isLessonUnlocked(l.id), done = !!state.completedLessons[l.id];
          const st = stages.find((s) => s.id === l.stage);
          return `<div class="lesson-row">
            <div class="lesson-meta">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="pill" style="background:${st?.color || "#b45309"}1a;color:${st?.color || "#b45309"};">${esc(l.id)}</span>
                ${done ? `<span class="pill ok">✓ 完了</span>` : unlocked ? `<span class="pill">約${l.estimatedMinutes}分</span>` : `<span class="pill lock">🔒 フル版</span>`}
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

  function renderFlash() {
    const decks = App.flashDecks || [];
    const deck = decks.find((d) => d.id === activeDeckId) || decks[0];
    if (!deck) return "";
    const card = deck.cards[judgeIdx % deck.cards.length];
    const okPick = judgePicked !== null;
    const hit = okPick && judgePicked === card.isValid;
    return `
      <h1 style="margin:0 0 6px;font-size:19px;font-weight:900;">🔍 肢別ジャッジ（全72肢・無料）</h1>
      <p class="muted-small" style="margin:0 0 12px;">四答択一を高速で切れるよう、「適切 / 不適切」を1肢ずつ赤ペン判定！</p>
      <div class="deck-grid">
        ${decks.map((d) => `<button type="button" class="deck-card ${d.id === deck.id ? "active" : ""}" data-select-deck="${esc(d.id)}">
          <span class="pill gold">${esc(d.badge)}</span>
          <div class="deck-title">${esc(d.title)}</div>
          <div class="deck-desc">${esc(d.desc)}</div>
        </button>`).join("")}
      </div>
      <div class="judge-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pill">${esc(card.tag)}</span>
          <span class="muted-small">肢 ${(judgeIdx % deck.cards.length) + 1} / ${deck.cards.length}</span>
          <span class="pill gold">🔥 ${judgeCombo} 連続正解</span>
        </div>
        <div class="judge-prompt">${esc(card.prompt)}</div>
        <div class="judge-btns">
          <button type="button" class="judge-btn ${okPick ? (card.isValid ? "ok-sel" : judgePicked === true ? "ng-sel" : "") : ""}" data-judge="true" ${okPick ? "disabled" : ""}>⭕ 適切</button>
          <button type="button" class="judge-btn ${okPick ? (!card.isValid ? "ok-sel" : judgePicked === false ? "ng-sel" : "") : ""}" data-judge="false" ${okPick ? "disabled" : ""}>❌ 不適切</button>
        </div>
        ${okPick ? `
          <div class="result-banner ${hit ? "correct" : "wrong"}">${hit ? "⭕ 正解！お見事です" : `✕ 不正解（正解は「${card.isValid ? "適切" : "不適切"}」）`}</div>
          <div class="explanation-box"><strong>🔴 赤ペン急所：</strong>${esc(card.trapPoint)}<br/>${esc(card.detail)}</div>
          <div style="display:flex;justify-content:flex-end;margin-top:10px;">
            <button type="button" class="btn btn-gold" id="judge-next-btn">次の肢へ →</button>
          </div>` : ""}
      </div>`;
  }

  function instantiateQuestion(raw, useShuffle) {
    return typeof raw.generator === "function" ? Object.assign({}, raw, raw.generator(!!useShuffle)) : Object.assign({}, raw);
  }

  function startQuiz(questions, title, shuffle = false) {
    if (!questions.length) { showToast("対象の問題がありません"); return; }
    quizSession = { title, shuffle, items: questions.map((q) => instantiateQuestion(q, shuffle)), idx: 0, answers: {}, submitted: {} };
    currentView = "practice"; render(); window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderPractice() {
    if (quizSession) {
      const qs = quizSession.items, q = qs[quizSession.idx], ans = quizSession.answers[quizSession.idx] || {}, sub = quizSession.submitted[quizSession.idx];
      let inputHtml = "";
      if (q.type === "choice") {
        inputHtml = `<div class="choice-list">${(q.options || []).map((opt, i) => {
          let cls = "choice-btn";
          if (sub) { if (i === q.answerIndex) cls += " correct"; else if (ans.choiceIndex === i) cls += " wrong"; }
          else if (ans.choiceIndex === i) cls += " selected";
          return `<button type="button" class="${cls}" data-choice="${i}" ${sub ? "disabled" : ""}><span class="choice-key">${i + 1}</span><span>${esc(stripBrackets(opt))}</span></button>`;
        }).join("")}</div>`;
      } else {
        inputHtml = `<div class="number-fields-grid">${(q.fields || []).map((f, i) => `
          <div class="num-field-card">
            <label class="num-field-label" for="quiz-num-${i}">${esc(f.label)}</label>
            <div class="num-field-input-wrap">
              <button type="button" class="num-sign-btn" data-toggle-sign="quiz-num-${i}" aria-label="プラスマイナス切替" ${sub ? "disabled" : ""}>±</button>
              <input id="quiz-num-${i}" type="text" inputmode="decimal" class="amount-input quiz-num-input" data-num-idx="${i}" value="${esc(ans.values?.[i] ?? "")}" placeholder="数値を入力" ${sub ? "disabled" : ""} />
              <span class="num-unit">${esc(f.unit || "")}</span>
            </div>
          </div>`).join("")}</div>`;
      }

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="exit-quiz-btn">← 演習トップへ</button>
          <span class="pill gold">${esc(quizSession.title)}（${quizSession.idx + 1}/${qs.length}）</span>
        </div>
        <article class="card">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="pill">${esc(q.lessonId)}</span>
            <span class="pill gold">Lv.${q.level}</span>
            ${(q.tags || []).map((t) => `<span class="pill">${esc(t)}</span>`).join("")}
          </div>
          <p class="q-prompt">${renderRichText(q.question)}</p>
          ${inputHtml}
          ${!sub ? `<div class="confidence-row">
            <label style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" id="quiz-low-conf" ${ans.lowConfidence ? "checked" : ""} /> 自信なし（復習に残す）</label>
            <button type="button" class="btn btn-gold" id="submit-quiz-btn">解答を判定</button>
          </div>` : `
            <div class="result-banner ${sub.isCorrect ? (sub.lowConfidence ? "caution" : "correct") : "wrong"}">
              ${sub.isCorrect ? (sub.lowConfidence ? "△ 正解（自信なしのため復習箱へ）" : "⭕ 正解！") : "✕ 不正解（復習箱に登録）"}
            </div>
            ${q.type === "number" ? `<div class="explanation-box"><strong>正解：</strong>${(q.fields || []).map((f) => `${esc(f.label)} ＝ <strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong>`).join(" ／ ")}</div>` : ""}
            <div class="explanation-box"><strong>解説：</strong>${renderRichText(q.explanation)}</div>
            ${q.commonMistake ? `<div class="explanation-box"><strong>⚠ 注意点：</strong>${renderRichText(q.commonMistake)}</div>` : ""}
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              ${quizSession.idx < qs.length - 1 ? `<button type="button" class="btn btn-primary" id="next-quiz-btn">次の問題へ →</button>` : `<button type="button" class="btn btn-success" id="finish-quiz-btn">✅ 演習を終える</button>`}
            </div>`}
        </article>`;
    }

    const reviewQs = getReviewQueue();
    const dojos = App.dojos || [];
    const stages = App.stages || [];
    const chips = [{ id: "all", label: "全6分野" }, ...stages.map((s) => ({ id: String(s.id), label: s.shortTitle }))];
    const units = (App.lessons || []).filter((l) => practiceStageFilter === "all" || String(l.stage) === practiceStageFilter);
    return `
      <h1 style="margin:0 0 10px;font-size:19px;font-weight:900;">💼 実技・四答択一演習・スマート復習</h1>
      <div class="card" style="border-color:var(--gold);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div><strong>🔁 スマート復習ボックス（要復習：${reviewQs.length}問）</strong><div class="muted-small">間違えた問題・自信なしチェック問題だけが自動で集まります。</div></div>
          <button type="button" class="btn btn-gold btn-sm" id="start-review-btn" ${reviewQs.length === 0 ? "disabled" : ""}>復習スタート</button>
        </div>
      </div>
      <h2 style="font-size:15px;font-weight:900;margin:14px 2px 8px;">⚡ 特訓道場（6種）</h2>
      <div class="field-grid" style="margin-bottom:16px;">
        ${dojos.map((d, i) => {
          const unlocked = isPro() || i === 0;
          return `<button type="button" class="dojo-card" style="--gold:${unlocked ? "#b45309" : "#94a3b8"};" data-start-dojo="${esc(d.id)}">
            <div class="dojo-head"><span class="dojo-title">${esc(d.title)}</span><span class="pill ${unlocked ? "gold" : "lock"}">${unlocked ? esc(d.badge) : "🔒 フル版"}</span></div>
            <div class="dojo-desc">${esc(d.desc)}</div>
          </button>`;
        }).join("")}
      </div>
      <h2 style="font-size:15px;font-weight:900;margin:14px 2px 8px;">単元別テスト（各6問・シャッフル対応）</h2>
      <div class="filter-chips">${chips.map((c) => `<button type="button" class="chip ${practiceStageFilter === c.id ? "active" : ""}" data-practice-filter="${c.id}">${esc(c.label)}</button>`).join("")}</div>
      <div class="lesson-list">
        ${units.map((l) => {
          const unlocked = isLessonUnlocked(l.id);
          return `<div class="lesson-row">
            <div class="lesson-meta"><span class="pill">${esc(l.id)}</span><div class="lesson-title">${esc(l.title)}</div></div>
            <div class="lesson-btns">
              <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? "💼 解く" : "🔒 解放"}</button>
              ${unlocked ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-shuffle="${esc(l.id)}">🔀 数字変え</button>` : ""}
            </div>
          </div>`;
        }).join("")}
      </div>`;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function startMockExam(examId) {
    if (!isPro()) { openPaywall("CBT模試3回分（学科四択×2回・実技90分×1回）はフル版（¥1,000買い切り）で解放されます。"); return; }
    const ex = (App.mockExams || []).find((m) => m.id === examId); if (!ex) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockSession = { examId: ex.id, activeTab: 0, remainingSeconds: ex.durationSeconds, paused: false, answers: {}, submitted: false, result: null };
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.paused || mockSession.submitted) return;
      mockSession.remainingSeconds--;
      const el = $("#mock-timer"); if (el) el.textContent = formatTime(mockSession.remainingSeconds);
      if (mockSession.remainingSeconds <= 0) submitMockExam();
    }, 1000);
    currentView = "mock"; render(); window.scrollTo({ top: 0, behavior: "instant" });
  }

  function submitMockExam() {
    if (!mockSession || mockSession.submitted) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval); mockTimerInterval = null;
    const ex = (App.mockExams || []).find((m) => m.id === mockSession.examId);
    let totalScore = 0; const sectionScores = [];
    ex.sections.forEach((sec) => {
      let sScore = 0, sMax = 0;
      sec.items.forEach((it) => {
        const ans = mockSession.answers[it.id] || {};
        if (it.type === "choice") { sMax += it.points; if (ans.choiceIndex === it.answerIndex) sScore += it.points; }
        else { sMax += it.points; const fs = it.fields || []; if (fs.length && fs.every((f, idx) => { const v = parseNumeric(ans.values?.[idx]); return !isNaN(v) && Math.abs(v - f.answer) < 0.01; })) sScore += it.points; }
      });
      sectionScores.push({ label: sec.tabLabel || sec.label || sec.title, score: sScore, max: sMax });
      totalScore += sScore;
    });
    const passed = totalScore >= ex.passingScore;
    mockSession.submitted = true; mockSession.result = { totalScore, passed, sectionScores };
    state.mockHistory.push({ examId: ex.id, date: new Date().toISOString(), score: totalScore, total: ex.totalPoints, passed });
    saveState(); markStudyToday(); render();
    if (passed) openCelebration("🎊", "合格ライン突破！", `${totalScore} / ${ex.totalPoints} 点おめでとう！`, `${ex.title} で合格基準（${ex.passingScore}点）を達成しました！`);
  }

  function renderMock() {
    if (!mockSession) {
      const unlocked = isPro();
      return `
        <h1 style="margin:0 0 6px;font-size:19px;font-weight:900;">⏱️ CBT本番模試（全3回分）</h1>
        <p class="muted-small" style="margin:0 0 12px;">学科（四答択一・60分）2回分と、実技（資産設計提案業務・90分）1回分を収録。</p>
        <div class="mock-grid">
          ${(App.mockExams || []).map((ex) => {
            const runs = state.mockHistory.filter((h) => h.examId === ex.id);
            const best = runs.length ? Math.max(...runs.map((r) => r.score)) : null;
            return `<div class="mock-card">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <span class="pill ${unlocked ? "gold" : "lock"}">${unlocked ? esc(ex.themeBadge) : "🔒 フル版"}</span>
                ${best !== null ? `<span class="pill ${best >= ex.passingScore ? "ok" : "warn"}">最高 ${best}/${ex.totalPoints}点</span>` : `<span class="pill">未受験</span>`}
              </div>
              <h3 style="margin:4px 0;font-size:15px;">${esc(ex.title)}</h3>
              <p class="muted-small" style="margin:0;flex:1;">${esc(ex.summary)}</p>
              <div class="muted-small">制限時間：${Math.round(ex.durationSeconds / 60)}分 ／ ${ex.totalPoints}点満点（${ex.passingScore}点合格）</div>
              <button type="button" class="btn ${unlocked ? "btn-gold" : "btn-outline"} btn-sm" data-start-mock="${esc(ex.id)}">${unlocked ? "模試をはじめる" : "🔒 フル版で解放"}</button>
            </div>`;
          }).join("")}
        </div>`;
    }

    const ex = (App.mockExams || []).find((m) => m.id === mockSession.examId);
    if (mockSession.submitted) {
      const r = mockSession.result;
      return `
        <div class="card" style="text-align:center;">
          <span class="pill ${r.passed ? "ok" : "warn"}">${r.passed ? "🎉 合格ライン突破！" : "あと少し！復習して再挑戦"}</span>
          <h2 style="font-size:32px;margin:8px 0;">${r.totalScore} <span style="font-size:16px;color:var(--muted);">/ ${ex.totalPoints}点</span></h2>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0;">
            ${r.sectionScores.map((s) => `<span class="stat-chip">${esc(s.label)}：${s.score}/${s.max}</span>`).join("")}
          </div>
          <button type="button" class="btn btn-primary" id="mock-exit-btn">模試一覧へ戻る</button>
        </div>
        ${ex.sections.map((sec) => `<div class="card"><h3 style="margin:0 0 8px;">${esc(sec.title)}</h3>
          ${sec.items.map((it) => {
            const ans = mockSession.answers[it.id] || {};
            const ok = it.type === "choice" ? ans.choiceIndex === it.answerIndex : (it.fields || []).every((f, idx) => !isNaN(parseNumeric(ans.values?.[idx])) && Math.abs(parseNumeric(ans.values?.[idx]) - f.answer) < 0.01);
            const ansTxt = it.type === "choice" ? stripBrackets(it.options[it.answerIndex]) : (it.fields || []).map((f) => `${f.label}=${fmtNum(f.answer)}${f.unit || ""}`).join(" ／ ");
            return `<div class="explanation-box"><div><span class="pill ${ok ? "ok" : "err"}">${ok ? "正解" : "不正解"}</span> <strong>${esc(it.id)}</strong></div><div style="font-weight:700;margin:4px 0;">${esc(it.question)}</div><div class="muted-small"><strong>正解：</strong>${esc(ansTxt)}</div><div class="muted-small">${renderRichText(it.explanation)}</div></div>`;
          }).join("")}</div>`).join("")}`;
    }

    const sec = ex.sections[mockSession.activeTab];
    return `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="timer-display" id="mock-timer">${formatTime(mockSession.remainingSeconds)}</span>
          <button type="button" class="btn btn-outline btn-sm" id="mock-pause-btn">${mockSession.paused ? "▶ 再開" : "⏸ 停止"}</button>
        </div>
        <button type="button" class="btn btn-success btn-sm" id="mock-submit-btn">採点して提出</button>
      </div>
      <div class="exam-tabs">${ex.sections.map((s, i) => `<button type="button" class="exam-tab ${i === mockSession.activeTab ? "active" : ""}" data-mock-tab="${i}">${esc(s.tabLabel || s.label || s.title)}</button>`).join("")}</div>
      <div class="card"><h2 style="margin:0 0 4px;font-size:16px;">${esc(sec.title)}</h2><p class="muted-small" style="margin:0 0 8px;">${esc(sec.intro || "")}</p>${sec.referenceHtml || ""}</div>
      ${sec.items.map((it) => {
        const ans = mockSession.answers[it.id] || {};
        const body = it.type === "choice"
          ? `<div class="choice-list">${(it.options || []).map((o, idx) => `<button type="button" class="choice-btn ${ans.choiceIndex === idx ? "selected" : ""}" data-mock-choice="${esc(it.id)}" data-idx="${idx}"><span class="choice-key">${idx + 1}</span><span>${esc(stripBrackets(o))}</span></button>`).join("")}</div>`
          : `<div class="number-fields-grid">${(it.fields || []).map((f, idx) => `<div class="num-field-card"><label class="num-field-label" for="mock-${esc(it.id)}-${idx}">${esc(f.label)}</label><div class="num-field-input-wrap"><button type="button" class="num-sign-btn" data-toggle-sign="mock-${esc(it.id)}-${idx}" aria-label="プラスマイナス切替">±</button><input id="mock-${esc(it.id)}-${idx}" type="text" inputmode="decimal" class="amount-input mock-num-input" data-item-id="${esc(it.id)}" data-num-idx="${idx}" value="${esc(ans.values?.[idx] ?? "")}" placeholder="数値を入力" /><span class="num-unit">${esc(f.unit || "")}</span></div></div>`).join("")}</div>`;
        return `<article class="card"><p class="q-prompt" style="margin-top:0;">${esc(it.question)}</p>${body}</article>`;
      }).join("")}`;
  }

  function render() {
    updateChrome();
    const main = $("#main-content"); if (!main) return;
    if (currentView === "home") main.innerHTML = renderHome();
    else if (currentView === "learn") main.innerHTML = renderLearn();
    else if (currentView === "flash") main.innerHTML = renderFlash();
    else if (currentView === "practice") main.innerHTML = renderPractice();
    else if (currentView === "mock") main.innerHTML = renderMock();
  }

  function openPaywall(reason) {
    $("#paywall-reason").textContent = reason || "全36単元・216問・CBT模試3回分を買い切り解放！";
    $("#paywall-modal").hidden = false;
  }
  function openCelebration(emoji, badge, title, msg) {
    $("#celeb-emoji").textContent = emoji; $("#celeb-badge").textContent = badge;
    $("#celeb-title").textContent = title; $("#celeb-message").textContent = msg;
    $("#celebration-modal").hidden = false;
  }
  function openLegalModal(kind) {
    const t = $("#legal-modal-title"), b = $("#legal-modal-body");
    if (kind === "privacy") { t.textContent = "プライバシーポリシー"; b.innerHTML = `<p>本アプリは氏名・メールアドレス・位置情報・IDFAなどの個人情報を一切収集・外部送信しません。</p><p>連絡先：ramuza0113@gmail.com</p>`; }
    else if (kind === "terms") { t.textContent = "利用規約"; b.innerHTML = `<p>無料版は8単元（48問）・肢別ジャッジ4デッキ（72肢）・公式集・計算メモ・電卓がずっと無料です。フル版（買い切り ¥1,000・税込）で全36単元・216問・道場6種・CBT模試3回分が解放されます。</p><p>本アプリは非公式の学習支援アプリであり、日本FP協会・金融財政事情研究会とは関係ありません。</p>`; }
    else { t.textContent = "サポート"; b.innerHTML = `<p>購入の復元は「設定・購入管理」または購入画面から行えます。</p><p>連絡先：ramuza0113@gmail.com</p>`; }
    $("#legal-modal").hidden = false;
  }

  const TUTO_SLIDES = [
    { icon: "🏛️", title: "学科・実技の2リング合格デスク", body: "四答択一（学科）と多段階計算（実技）の定着度をそれぞれリングで可視化。弱点分野が一瞬でわかります。" },
    { icon: "🔍", title: "FP2級専用「肢別ジャッジ」72肢", body: "本番の四答択一を高速で切れるよう、1肢ごとに「適切／不適切」を赤ペン根拠つきで無料特訓できます。" },
    { icon: "📐", title: "いつでも開ける「2級公式集」", body: "シャープレシオ・加重平均建ぺい率・貸家建付地・交際費1万円基準を問題画面のまま即確認できます。" },
    { icon: "✏️", title: "方眼「手書き計算メモ」＆ FP電卓", body: "指やApple Pencilで計算過程を手書き！定型文メモと電卓結果のワンタップ転記にも対応しています。" },
    { icon: "🔁", title: "自動復習＋数字シャッフル", body: "間違えた問題だけ復習箱へ自動登録。シャッフル問題で実技計算の応用力を仕上げましょう。" }
  ];

  function renderTutorialSlide() {
    const s = TUTO_SLIDES[tutoStep];
    $$(".tuto-tab").forEach((t, i) => t.classList.toggle("active", i === tutoStep));
    $("#tuto-slide-container").innerHTML = `<div style="text-align:center;padding:18px 8px;"><div style="font-size:48px;margin-bottom:8px;">${s.icon}</div><h3 style="margin:0 0 8px;">${esc(s.title)}</h3><p class="muted-small" style="font-size:14px;margin:0;">${esc(s.body)}</p></div>`;
    $("#tuto-prev-btn").disabled = tutoStep === 0;
    const isLast = tutoStep === TUTO_SLIDES.length - 1;
    $("#tuto-next-btn").hidden = isLast; $("#welcome-start-btn").hidden = !isLast;
  }

  function handleCalcKey(k) {
    if (k === "AC") { calcDisplay = "0"; calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = false; }
    else if (k === "BS") calcDisplay = calcDisplay.length > 1 ? calcDisplay.slice(0, -1) : "0";
    else if (k === "SIGN") { if (calcDisplay !== "0") calcDisplay = calcDisplay.startsWith("-") ? calcDisplay.slice(1) : "-" + calcDisplay; }
    else if (["+", "-", "*", "/"].includes(k)) {
      const cur = Number(calcDisplay);
      if (calcPendingOp && !calcResetNext) {
        if (calcPendingOp === "+") calcPrevVal += cur;
        else if (calcPendingOp === "-") calcPrevVal -= cur;
        else if (calcPendingOp === "*") calcPrevVal *= cur;
        else if (calcPendingOp === "/") calcPrevVal = cur === 0 ? 0 : calcPrevVal / cur;
        calcDisplay = String(Math.round(calcPrevVal * 10000) / 10000);
      } else calcPrevVal = cur;
      calcPendingOp = k; calcExpr = `${calcPrevVal} ${k}`; calcResetNext = true;
    } else if (k === "=") {
      if (calcPendingOp && calcPrevVal !== null) {
        const cur = Number(calcDisplay); let res = cur;
        if (calcPendingOp === "+") res = calcPrevVal + cur;
        else if (calcPendingOp === "-") res = calcPrevVal - cur;
        else if (calcPendingOp === "*") res = calcPrevVal * cur;
        else if (calcPendingOp === "/") res = cur === 0 ? 0 : calcPrevVal / cur;
        calcDisplay = String(Math.round(res * 10000) / 10000);
        calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = true;
      }
    } else {
      if (calcResetNext) { calcDisplay = k === "." ? "0." : k; calcResetNext = false; }
      else if (k === ".") { if (!calcDisplay.includes(".")) calcDisplay += "."; }
      else if (calcDisplay === "0") calcDisplay = k === "00" ? "0" : k;
      else calcDisplay += k;
    }
    $("#calc-display").textContent = calcDisplay;
    $("#calc-expr").textContent = calcExpr || "\u00a0";
  }

  document.addEventListener("focusin", (e) => { if (e.target.matches(".quiz-num-input, .mock-num-input")) lastFocusedInput = e.target; });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "exam-date-input") { state.examDate = t.value; saveState(); render(); }
    else if (t.id === "memo-textarea") { state.memo = t.value; saveState(); }
    else if (t.matches(".quiz-num-input") && quizSession) {
      const idx = Number(t.dataset.numIdx);
      (quizSession.answers[quizSession.idx] = quizSession.answers[quizSession.idx] || {}).values = Object.assign({}, quizSession.answers[quizSession.idx]?.values, { [idx]: t.value });
    } else if (t.matches(".mock-num-input") && mockSession) {
      const id = t.dataset.itemId, idx = Number(t.dataset.numIdx);
      (mockSession.answers[id] = mockSession.answers[id] || {}).values = Object.assign({}, mockSession.answers[id]?.values, { [idx]: t.value });
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "quiz-low-conf" && quizSession) (quizSession.answers[quizSession.idx] = quizSession.answers[quizSession.idx] || {}).lowConfidence = e.target.checked;
    else if (e.target.id === "import-data-input" && e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try { state = Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(reader.result)); saveState(); render(); $("#data-modal-msg").textContent = "✓ 学習データを復元しました。"; }
        catch { $("#data-modal-msg").textContent = "⚠ 読み込みに失敗しました。"; }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  document.addEventListener("click", (e) => {
    const pop = $("#glossary-popover");
    if (pop && !pop.hidden && !e.target.closest("#glossary-popover") && !e.target.closest(".glossary-term")) pop.hidden = true;

    const gTerm = e.target.closest(".glossary-term");
    if (gTerm) {
      const info = (App.glossary || {})[gTerm.dataset.term];
      if (info) { $("#gp-field").textContent = info.field; $("#gp-term").textContent = gTerm.dataset.term; $("#gp-desc").textContent = info.short; pop.hidden = false; }
      return;
    }

    const memoTplBtn = e.target.closest("[data-memo-tpl]");
    if (memoTplBtn) {
      const tpls = {
        sr: "\n【SR・PF】\n・期待収益率＝Σ(収益率×比率)\n・SR＝(収益率−無リスク率)÷標準偏差\n",
        re: "\n【按分建ぺい・容積】\n・建ぺい率/容積率＝面積加重平均\n・前面道路12m未満＝広い方×4/10 or 6/10\n",
        inh: "\n【貸家建付地】\n・自用地×(1−借地×借家×賃貸割合)\n・基礎控除＝3,000万＋600万×法定相続人\n",
        corp: "\n【法人・消費】\n・交際費除外飲食費：1人1万円以下\n・中小800万 or 飲食費50%／簡易課税5,000万以下\n"
      };
      const ta = $("#memo-textarea"); if (ta) { ta.value += tpls[memoTplBtn.dataset.memoTpl] || ""; state.memo = ta.value; saveState(); ta.focus(); }
      return;
    }

    const signBtn = e.target.closest("[data-toggle-sign]");
    if (signBtn) {
      const inp = document.getElementById(signBtn.dataset.toggleSign);
      if (inp && !inp.disabled) {
        const v = String(inp.value || "").trim().replace(/^[△▲−－]/, "-");
        inp.value = (v === "" || v === "0") ? "-" : v.startsWith("-") ? v.slice(1) : "-" + v;
        inp.dispatchEvent(new Event("input", { bubbles: true })); inp.focus();
      }
      return;
    }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) { activeLesson = null; quizSession = null; currentView = viewBtn.dataset.view; render(); window.scrollTo({ top: 0, behavior: "instant" }); return; }

    const js = e.target.closest("[data-jump-stage]");
    if (js) { learnStageFilter = js.dataset.jumpStage; activeLesson = null; currentView = "learn"; render(); window.scrollTo({ top: 0, behavior: "instant" }); return; }

    const lf = e.target.closest("[data-learn-filter]"); if (lf) { learnStageFilter = lf.dataset.learnFilter; render(); return; }
    const pf = e.target.closest("[data-practice-filter]"); if (pf) { practiceStageFilter = pf.dataset.practiceFilter; render(); return; }

    const sl = e.target.closest("[data-start-lesson]");
    if (sl) {
      if (!isLessonUnlocked(sl.dataset.startLesson)) { openPaywall(`単元「${sl.dataset.startLesson}」以降はフル版（¥1,000買い切り）で解放されます。`); return; }
      activeLesson = (App.lessons || []).find((l) => l.id === sl.dataset.startLesson); activeSlideIdx = 0; currentView = "learn"; render(); window.scrollTo({ top: 0, behavior: "instant" }); return;
    }

    const suq = e.target.closest("[data-start-unit-quiz]");
    if (suq) {
      if (!isLessonUnlocked(suq.dataset.startUnitQuiz)) { openPaywall(`単元「${suq.dataset.startUnitQuiz}」の演習はフル版（¥1,000買い切り）で解放されます。`); return; }
      startQuiz((App.questions || []).filter((q) => q.lessonId === suq.dataset.startUnitQuiz), `単元 ${suq.dataset.startUnitQuiz} 演習`, false); return;
    }
    const sus = e.target.closest("[data-start-unit-shuffle]");
    if (sus) { startQuiz((App.questions || []).filter((q) => q.lessonId === sus.dataset.startUnitShuffle), `単元 ${sus.dataset.startUnitShuffle} 数字変え`, true); return; }

    const sd = e.target.closest("[data-start-dojo]");
    if (sd) {
      const idx = (App.dojos || []).findIndex((d) => d.id === sd.dataset.startDojo);
      const dojo = (App.dojos || [])[idx]; if (!dojo) return;
      if (!isPro() && idx > 0) { openPaywall(`「${dojo.title}」はフル版（¥1,000買い切り）で解放されます。`); return; }
      startQuiz((App.questions || []).filter(dojo.filter).slice().sort(() => Math.random() - 0.5).slice(0, 10), dojo.title, true); return;
    }

    const db = e.target.closest("[data-select-deck]");
    if (db) { activeDeckId = db.dataset.selectDeck; judgeIdx = 0; judgePicked = null; render(); return; }

    const jb = e.target.closest("[data-judge]");
    if (jb) {
      const deck = (App.flashDecks || []).find((d) => d.id === activeDeckId) || App.flashDecks[0];
      const card = deck.cards[judgeIdx % deck.cards.length];
      judgePicked = jb.dataset.judge === "true";
      if (judgePicked === card.isValid) { judgeCombo++; markStudyToday(); } else judgeCombo = 0;
      render(); return;
    }

    const ch = e.target.closest("[data-choice]");
    if (ch && quizSession) { quizSession.answers[quizSession.idx] = Object.assign({}, quizSession.answers[quizSession.idx], { choiceIndex: Number(ch.dataset.choice) }); render(); return; }

    const sm = e.target.closest("[data-start-mock]"); if (sm) { startMockExam(sm.dataset.startMock); return; }
    const mt = e.target.closest("[data-mock-tab]"); if (mt && mockSession) { mockSession.activeTab = Number(mt.dataset.mockTab); render(); return; }
    const mc = e.target.closest("[data-mock-choice]"); if (mc && mockSession) { mockSession.answers[mc.dataset.mockChoice] = { choiceIndex: Number(mc.dataset.idx) }; render(); return; }
    const lg = e.target.closest("[data-open-legal]"); if (lg) { openLegalModal(lg.dataset.openLegal); return; }
    const ck = e.target.closest("[data-calc]"); if (ck) { handleCalcKey(ck.dataset.calc); return; }
    const tt = e.target.closest(".tuto-tab"); if (tt) { tutoStep = Number(tt.dataset.tutoStep); renderTutorialSlide(); return; }

    const actionBtn = e.target.closest("button[id]");
    switch (actionBtn ? actionBtn.id : e.target.id) {
      case "toggle-draw-btn": if (window.FPHandwriting) window.FPHandwriting.toggle("draw"); break;
      case "clear-memo-btn": { const ta = $("#memo-textarea"); if (ta) { ta.value = ""; state.memo = ""; saveState(); } break; }
      case "toggle-cheat-btn": { const d = $("#cheat-drawer"); d.hidden = !d.hidden; if (!d.hidden) $("#calc-panel").hidden = true; break; }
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
        $("#data-pro-status").textContent = isPro() ? "👑 フル版（購入済み・全機能解放中）" : "無料体験中（8単元・48問＋肢別72肢が無料）";
        $("#data-upgrade-btn").hidden = isPro();
        $("#data-modal").hidden = false;
        break;
      case "close-data-modal-btn": $("#data-modal").hidden = true; break;
      case "home-pro-btn":
      case "data-upgrade-btn": $("#data-modal").hidden = true; openPaywall(); break;
      case "close-paywall-btn": $("#paywall-modal").hidden = true; break;
      case "purchase-pro-btn":
        Store.purchasePro().then((res) => { if (res.ok) { $("#paywall-modal").hidden = true; showToast("🎉 フル版を解放しました！"); render(); } else if (res.message) showToast(res.message); });
        break;
      case "restore-pro-btn":
      case "data-restore-btn":
        Store.restorePurchases().then((res) => { showToast(res.message || (res.ok ? "購入を復元しました" : "復元できる履歴がありません")); render(); });
        break;
      case "export-data-btn": {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
        a.download = "fp2-master-backup.json"; a.click(); break;
      }
      case "reset-data-btn":
        if (confirm("すべての学習記録を初期化しますか？")) { state = structuredClone(DEFAULT_STATE); state.welcomeSeen = true; saveState(); render(); $("#data-modal-msg").textContent = "初期化しました。"; }
        break;
      case "open-tour-btn":
      case "open-tutorial-from-settings-btn": $("#data-modal").hidden = true; tutoStep = 0; renderTutorialSlide(); $("#welcome-modal").hidden = false; break;
      case "close-welcome-modal-btn":
      case "tuto-skip-btn":
      case "welcome-start-btn": state.welcomeSeen = true; saveState(); $("#welcome-modal").hidden = true; break;
      case "tuto-prev-btn": if (tutoStep > 0) { tutoStep--; renderTutorialSlide(); } break;
      case "tuto-next-btn": if (tutoStep < TUTO_SLIDES.length - 1) { tutoStep++; renderTutorialSlide(); } break;
      case "close-legal-modal-btn": $("#legal-modal").hidden = true; break;
      case "close-celeb-modal-btn": $("#celebration-modal").hidden = true; break;
      case "close-gp-btn": $("#glossary-popover").hidden = true; break;
      case "back-to-lessons-btn": activeLesson = null; render(); break;
      case "slide-prev-btn": if (activeSlideIdx > 0) { activeSlideIdx--; render(); } break;
      case "slide-next-btn": activeSlideIdx++; render(); break;
      case "slide-complete-btn": {
        const lid = activeLesson.id; state.completedLessons[lid] = true; saveState(); markStudyToday();
        const stId = activeLesson.stage; const stLs = (App.lessons || []).filter((l) => l.stage === stId);
        if (stLs.every((l) => state.completedLessons[l.id]) && !state.celebrated[`st-${stId}`]) {
          state.celebrated[`st-${stId}`] = true; saveState();
          openCelebration("🎉", "分野制覇！", `${(App.stages || []).find((s) => s.id === stId)?.shortTitle || ""} クリア！`, `全${stLs.length}単元の図解を完了しました！`);
        }
        activeLesson = null; startQuiz((App.questions || []).filter((q) => q.lessonId === lid), `単元 ${lid} 確認テスト`, false); break;
      }
      case "judge-next-btn": judgeIdx++; judgePicked = null; render(); break;
      case "start-review-btn": startQuiz(getReviewQueue(), "スマート復習", true); break;
      case "exit-quiz-btn":
      case "finish-quiz-btn": quizSession = null; render(); break;
      case "submit-quiz-btn": {
        const q = quizSession.items[quizSession.idx], ans = quizSession.answers[quizSession.idx] || {};
        const isCorrect = q.type === "choice" ? ans.choiceIndex === q.answerIndex : (q.fields || []).every((f, i) => !isNaN(parseNumeric(ans.values?.[i])) && Math.abs(parseNumeric(ans.values?.[i]) - f.answer) < 0.01);
        const prev = state.progress[q.id] || { status: "new", attempts: 0, correct: 0 };
        prev.attempts++; if (isCorrect) prev.correct++;
        prev.status = (!isCorrect || ans.lowConfidence) ? "review0" : prev.status === "review0" ? "review1" : "mastered";
        prev.lastSeen = Date.now(); state.progress[q.id] = prev; saveState(); markStudyToday();
        quizSession.submitted[quizSession.idx] = { isCorrect, lowConfidence: !!ans.lowConfidence, newStatus: prev.status };
        render(); break;
      }
      case "next-quiz-btn": quizSession.idx++; render(); window.scrollTo({ top: 0, behavior: "instant" }); break;
      case "mock-pause-btn": if (mockSession) { mockSession.paused = !mockSession.paused; render(); } break;
      case "mock-submit-btn": submitMockExam(); break;
      case "mock-exit-btn": mockSession = null; render(); break;
    }
  });

  const memoInit = $("#memo-textarea"); if (memoInit) memoInit.value = state.memo || "";
  Store.onChange(() => render());
  if (typeof Store.init === "function") Store.init();
  render();
  if (!state.welcomeSeen) { renderTutorialSlide(); $("#welcome-modal").hidden = false; }
})();
