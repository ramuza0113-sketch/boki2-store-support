(function () {
  "use strict";

  const App = window.FPApp || {};
  const Store = window.FPStore || {
    PRODUCT_ID: "jp.ramuza.fp3master.pro",
    FREE_LESSONS: ["1-1", "1-2", "1-3", "1-4", "1-5", "2-1", "3-1"],
    isPro: () => false,
    getPrice: () => "¥600",
    isLessonUnlocked: (id) => ["1-1", "1-2", "1-3", "1-4", "1-5", "2-1", "3-1"].includes(id),
    purchasePro: () => Promise.resolve({ ok: false }),
    restorePurchases: () => Promise.resolve({ ok: false }),
    onChange: () => {}
  };

  const STORAGE_KEY = "fp3_store_state_v1";
  const DEFAULT_STATE = {
    theme: "light",
    welcomeSeen: false,
    completedLessons: {},
    progress: {}, // qId -> { status: "review0"|"review1"|"mastered", attempts, correct, lastSeen }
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
  let activeDeckId = "ox-traps";
  let flashIdx = 0;
  let flashRevealed = false;
  let flashCombo = 0;
  let quizSession = null;
  let mockSession = null;
  let mockTimerInterval = null;
  let tutoStep = 0;
  let lastFocusedInput = null;
  let calcDisplay = "0";
  let calcExpr = "";
  let calcPendingOp = null;
  let calcPrevVal = null;
  let calcResetNext = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(n) {
    return Number(n).toLocaleString("ja-JP", { maximumFractionDigits: 4 });
  }

  function parseNumeric(val) {
    if (val === null || val === undefined) return NaN;
    const norm = String(val)
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/－/g, "-")
      .replace(/−/g, "-")
      .replace(/^[△▲]/, "-")
      .replace(/[,，\s円%万円個年日カ月㎡]/g, "");
    if (norm === "" || norm === "-") return NaN;
    return Number(norm);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function markStudyToday() {
    const d = new Date();
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!state.studyDays[key]) {
      state.studyDays[key] = true;
      saveState();
    }
  }

  function getStreakDays() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (state.studyDays[key]) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getDaysUntilExam() {
    if (!state.examDate) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const target = new Date(state.examDate + "T00:00:00");
    if (isNaN(target.getTime())) return null;
    return Math.ceil((target - today) / 86400000);
  }

  function showToast(msg) {
    const c = $("#toast-container");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function renderRichText(text) {
    const escaped = esc(text || "");
    return escaped.replace(/\[\[([^\]]+)\]\]/g, (_, term) => {
      return `<button type="button" class="glossary-term" data-term="${esc(term)}">${esc(term)}</button>`;
    });
  }

  function isPro() { return Store.isPro(); }
  function isLessonUnlocked(id) { return Store.isLessonUnlocked(id); }

  function getReviewQueue() {
    return (App.questions || []).filter((q) => {
      const p = state.progress[q.id];
      return p && (p.status === "review0" || p.status === "review1");
    });
  }

  function getStageMastery(stageId) {
    const qs = (App.questions || []).filter((q) => q.stage === stageId);
    if (!qs.length) return { pct: 0, mastered: 0, total: 0 };
    const mastered = qs.filter((q) => state.progress[q.id]?.status === "mastered").length;
    const completedLessons = (App.lessons || []).filter((l) => l.stage === stageId && state.completedLessons[l.id]).length;
    const lessonTotal = (App.lessons || []).filter((l) => l.stage === stageId).length;
    const combined = lessonTotal ? Math.round(((mastered / qs.length) * 0.7 + (completedLessons / lessonTotal) * 0.3) * 100) : 0;
    return { pct: Math.min(100, combined), mastered, total: qs.length, completedLessons, lessonTotal };
  }

  function updateChrome() {
    const completed = Object.keys(state.completedLessons).filter((k) => state.completedLessons[k]).length;
    const totalLessons = (App.lessons || []).length || 30;
    const learnMeta = $("#nav-learn-meta");
    if (learnMeta) learnMeta.textContent = `${completed}/${totalLessons}`;

    const planPill = $("#header-plan-pill");
    if (planPill) planPill.textContent = isPro() ? "👑 フル版" : "無料体験中";

    const reviewCount = getReviewQueue().length;
    const b1 = $("#nav-review-badge"), b2 = $("#bottom-review-badge");
    if (b1) { b1.hidden = reviewCount === 0; b1.textContent = reviewCount; }
    if (b2) { b2.hidden = reviewCount === 0; b2.textContent = reviewCount; }

    $$(".seg-nav-item").forEach((el) => el.classList.toggle("active", el.dataset.view === currentView));
    $$(".bottom-nav-item").forEach((el) => el.classList.toggle("active", el.dataset.view === currentView));

    document.documentElement.setAttribute("data-theme", state.theme || "light");
    const themeIcon = $("#theme-icon");
    if (themeIcon) themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function buildRadarSVG() {
    const stages = App.stages || [];
    const cx = 135, cy = 128, r = 82;
    const angleAt = (i) => (-Math.PI / 2) + (i * Math.PI * 2) / 6;
    const pt = (i, ratio) => {
      const a = angleAt(i);
      return `${(cx + r * ratio * Math.cos(a)).toFixed(1)},${(cy + r * ratio * Math.sin(a)).toFixed(1)}`;
    };

    const gridPolys = [0.25, 0.5, 0.75, 1].map((lv) => {
      const pts = stages.map((_, i) => pt(i, lv)).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(79,70,229,${lv === 1 ? 0.32 : 0.14})" stroke-width="${lv === 1 ? 1.5 : 1}"/>`;
    }).join("");

    const axes = stages.map((_, i) => {
      const [x, y] = pt(i, 1).split(",");
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(79,70,229,0.16)" stroke-width="1"/>`;
    }).join("");

    const dataPts = stages.map((st, i) => {
      const m = getStageMastery(st.id);
      const ratio = Math.max(0.12, m.pct / 100);
      return pt(i, ratio);
    }).join(" ");

    const dots = stages.map((st, i) => {
      const m = getStageMastery(st.id);
      const [x, y] = pt(i, Math.max(0.12, m.pct / 100)).split(",");
      return `<circle cx="${x}" cy="${y}" r="4.5" fill="${st.color}" stroke="#fff" stroke-width="1.5"/>`;
    }).join("");

    const labels = stages.map((st, i) => {
      const a = angleAt(i);
      const lx = cx + (r + 28) * Math.cos(a);
      const ly = cy + (r + 22) * Math.sin(a);
      const m = getStageMastery(st.id);
      return `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">${esc(st.shortTitle)}</text>
              <text x="${lx.toFixed(1)}" y="${(ly + 11).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${st.color}">${m.pct}%</text>`;
    }).join("");

    return `<svg class="radar-svg" viewBox="0 0 270 256" role="img" aria-label="6分野バランスレーダーチャート">
      ${gridPolys}${axes}
      <polygon points="${dataPts}" fill="rgba(79,70,229,0.22)" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round"/>
      ${dots}${labels}
    </svg>`;
  }

  function renderHome() {
    const stages = App.stages || [];
    const totalDoneLessons = Object.keys(state.completedLessons).filter((k) => state.completedLessons[k]).length;
    const totalMastered = (App.questions || []).filter((q) => state.progress[q.id]?.status === "mastered").length;
    const streak = getStreakDays();
    const daysLeft = getDaysUntilExam();
    const reviewCount = getReviewQueue().length;

    // Pick weakest unlocked or next uncompleted lesson
    const nextLesson = (App.lessons || []).find((l) => isLessonUnlocked(l.id) && !state.completedLessons[l.id]) || (App.lessons || [])[0];
    const weakestStage = stages.map((s) => ({ s, m: getStageMastery(s.id) })).sort((a, b) => a.m.pct - b.m.pct)[0];

    const fieldCards = stages.map((st) => {
      const m = getStageMastery(st.id);
      return `
        <button type="button" class="field-card" style="--fc:${st.color};" data-jump-stage="${st.id}">
          <div class="field-card-head">
            <span class="field-title">${st.icon} ${esc(st.shortTitle)}</span>
            <span class="pill" style="background:${st.color}18;color:${st.color};">${m.pct}%</span>
          </div>
          <div class="field-sub">${esc(st.subtitle)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${m.pct}%;"></div></div>
          <div style="font-size:11.5px;color:var(--muted);font-weight:700;">単元 ${m.completedLessons}/${m.lessonTotal} ・ 定着 ${m.mastered}/${m.total}問</div>
        </button>`;
    }).join("");

    return `
      <section class="card hero-radar-card">
        <div class="radar-wrap">
          ${buildRadarSVG()}
          <div class="radar-caption">6分野バランス診断（リアルタイム更新）</div>
        </div>
        <div>
          <span class="pill accent">2026年度試験・令和7年税制改正対応</span>
          <h1 style="margin:6px 0 4px;font-size:21px;font-weight:900;">FP3級 6分野バランス診断</h1>
          <div class="hero-stats-row">
            <span class="stat-chip">🔥 連続 ${streak}日</span>
            <span class="stat-chip">📘 単元 ${totalDoneLessons}/30</span>
            <span class="stat-chip">✅ 定着 ${totalMastered}/180</span>
            ${reviewCount ? `<span class="stat-chip" style="color:var(--accent);">🔁 要復習 ${reviewCount}問</span>` : ""}
          </div>
          <div class="exam-date-row">
            <label for="exam-date-input">📅 目標試験日：</label>
            <input id="exam-date-input" class="exam-date-input" type="date" value="${esc(state.examDate)}" />
            ${daysLeft !== null ? `<span class="pill ${daysLeft <= 14 ? "accent" : "ok"}">${daysLeft >= 0 ? `あと ${daysLeft}日` : "試験日経過"}</span>` : ""}
          </div>
          <div class="recommend-box">
            <div style="font-size:12px;font-weight:800;color:var(--primary);">🎯 今日のおすすめ一歩（${esc(weakestStage.s.shortTitle)}強化）</div>
            <div style="font-size:14px;font-weight:900;">${nextLesson ? `${esc(nextLesson.id)} ${esc(nextLesson.title)}` : ""}</div>
            <div class="recommend-actions">
              ${nextLesson ? `<button type="button" class="btn btn-primary btn-sm" data-start-lesson="${esc(nextLesson.id)}">📘 図解を開く</button>` : ""}
              <button type="button" class="btn btn-accent btn-sm" data-view="flash">🎯 ◯✕フラッシュ</button>
              <button type="button" class="btn btn-outline btn-sm" id="open-tour-btn">💡 使い方</button>
            </div>
          </div>
        </div>
      </section>

      <div style="display:flex;justify-content:space-between;align-items:center;margin:14px 2px 8px;">
        <h2 style="margin:0;font-size:16px;font-weight:900;">6分野の攻略状況</h2>
        ${!isPro() ? `<button type="button" class="btn btn-primary btn-sm" id="home-pro-btn">👑 フル版 ¥600</button>` : `<span class="pill ok">👑 フル版解放済み</span>`}
      </div>
      <div class="field-grid">${fieldCards}</div>
      <div class="legal-links-inline">
        <button type="button" class="link-btn" data-open-legal="privacy">プライバシーポリシー</button>
        <span>・</span>
        <button type="button" class="link-btn" data-open-legal="terms">利用規約</button>
        <span>・</span>
        <button type="button" class="link-btn" data-open-legal="support">サポート</button>
      </div>
    `;
  }

  function renderDiagram(diag) {
    if (!diag) return "";
    const cap = diag.caption ? `<div class="diagram-caption">${esc(diag.caption)}</div>` : "";
    if (diag.type === "compare_cards") {
      return `<div class="diagram-box">${cap}
        <div class="compare-grid">
          <div class="compare-card">
            <span class="pill">${esc(diag.left?.badge || "")}</span>
            <h4>${esc(diag.left?.title || "")}</h4>
            <ul>${(diag.left?.items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
          <div class="compare-card">
            <span class="pill accent">${esc(diag.right?.badge || "")}</span>
            <h4>${esc(diag.right?.title || "")}</h4>
            <ul>${(diag.right?.items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
        </div></div>`;
    }
    if (diag.type === "flow_steps") {
      return `<div class="diagram-box">${cap}
        <div class="flow-steps">
          ${(diag.steps || []).map((st, idx) => `
            <div class="flow-step">
              <strong>${idx + 1}. ${esc(st.title)}</strong>
              <span>${esc(st.sub || "")}</span>
            </div>`).join("")}
        </div></div>`;
    }
    if (diag.type === "formula_box") {
      return `<div class="diagram-box">${cap}
        <div class="formula-box">
          <div class="formula-main">${esc(diag.formula || "")}</div>
          <div class="formula-items">
            ${(diag.items || []).map((it) => `<div class="formula-item"><span>${esc(it.label)}</span><strong>${esc(it.value)}</strong></div>`).join("")}
          </div>
        </div></div>`;
    }
    if (diag.type === "key_table") {
      return `<div class="diagram-box">${cap}
        <div class="table-scroll">
          <table class="key-table">
            <thead><tr>${(diag.headers || []).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${(diag.rows || []).map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div></div>`;
    }
    return "";
  }

  function renderLearn() {
    if (activeLesson) {
      const l = activeLesson;
      const s = l.slides[activeSlideIdx];
      const dots = l.slides.map((_, i) => `<div class="slide-dot ${i <= activeSlideIdx ? "done" : ""}"></div>`).join("");
      const isLast = activeSlideIdx === l.slides.length - 1;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="back-to-lessons-btn">← 単元一覧へ</button>
          <span class="pill">${esc(l.id)} ・ STEP ${activeSlideIdx + 1}/${l.slides.length}</span>
        </div>
        <article class="card slide-card">
          <div class="slide-dots">${dots}</div>
          <h2 class="slide-title">${esc(s.title)}</h2>
          ${renderDiagram(s.diagram)}
          <p class="slide-body">${renderRichText(s.body)}</p>
          <div class="key-point">💡 ${renderRichText(s.keyPoint)}</div>
          <div class="slide-footer">
            <button type="button" class="btn btn-outline" id="slide-prev-btn" ${activeSlideIdx === 0 ? "disabled" : ""}>← 前へ</button>
            ${isLast
              ? `<button type="button" class="btn btn-success" id="slide-complete-btn">✅ 完了して問題に挑戦！</button>`
              : `<button type="button" class="btn btn-primary" id="slide-next-btn">次へ →</button>`}
          </div>
        </article>`;
    }

    const stages = App.stages || [];
    const chips = [{ id: "all", label: "全6分野" }, ...stages.map((s) => ({ id: String(s.id), label: `${s.icon} ${s.shortTitle}` }))];
    const filtered = (App.lessons || []).filter((l) => learnStageFilter === "all" || String(l.stage) === learnStageFilter);

    const rows = filtered.map((l) => {
      const unlocked = isLessonUnlocked(l.id);
      const done = !!state.completedLessons[l.id];
      const st = stages.find((s) => s.id === l.stage);
      return `
        <div class="lesson-row ${unlocked ? "" : "locked"}">
          <div class="lesson-meta">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="pill" style="background:${st?.color || "#4f46e5"}1a;color:${st?.color || "#4f46e5"};">${esc(l.id)}</span>
              ${done ? `<span class="pill ok">✓ 完了</span>` : unlocked ? `<span class="pill">約${l.estimatedMinutes}分</span>` : `<span class="pill lock">🔒 フル版</span>`}
            </div>
            <div class="lesson-title">${esc(l.title)}</div>
            <div class="lesson-sub">${esc(l.subtitle)}</div>
          </div>
          <div class="lesson-btns">
            <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-lesson="${esc(l.id)}">${unlocked ? "📘 図解" : "🔒 解放"}</button>
            <button type="button" class="btn btn-outline btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? "✍️ 6問" : "🔒 演習"}</button>
          </div>
        </div>`;
    }).join("");

    return `
      <h1 style="margin:0 0 10px;font-size:19px;font-weight:900;">📘 6分野 図解ノート（全30単元・150枚）</h1>
      <div class="filter-chips">${chips.map((c) => `<button type="button" class="chip ${learnStageFilter === c.id ? "active" : ""}" data-learn-filter="${c.id}">${esc(c.label)}</button>`).join("")}</div>
      <div class="lesson-list">${rows}</div>
    `;
  }

  function renderFlash() {
    const decks = App.flashDecks || [];
    const deck = decks.find((d) => d.id === activeDeckId) || decks[0];
    if (!deck) return "";
    const card = deck.cards[flashIdx % deck.cards.length];
    return `
      <h1 style="margin:0 0 6px;font-size:19px;font-weight:900;">🎯 ◯✕・数字 スピードフラッシュ（無料）</h1>
      <p class="muted-small" style="margin:0 0 12px;">3デッキ・合計60枚がずっと無料！スキマ時間で反射的に答えられるようにしよう。</p>
      <div class="deck-grid">
        ${decks.map((d) => `
          <button type="button" class="deck-card ${d.id === deck.id ? "active" : ""}" data-select-deck="${esc(d.id)}">
            <span class="pill accent">${esc(d.badge)}</span>
            <div class="deck-title">${esc(d.title)}</div>
            <div class="deck-desc">${esc(d.desc)}</div>
          </button>`).join("")}
      </div>
      <div class="flash-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pill">${esc(card.tag)}</span>
          <span class="muted-small">カード ${(flashIdx % deck.cards.length) + 1} / ${deck.cards.length}</span>
          <span class="pill warn">🔥 ${flashCombo} 連続</span>
        </div>
        <div class="flash-prompt">${esc(card.prompt)}</div>
        ${flashRevealed
          ? `<div class="flash-answer">${esc(card.answer)}</div>
             <div class="flash-detail">${esc(card.detail)}</div>
             <div class="flash-actions">
               <button type="button" class="btn btn-outline" id="flash-retry-btn">😅 もう一回</button>
               <button type="button" class="btn btn-success" id="flash-ok-btn">✨ 完璧！次へ</button>
             </div>`
          : `<button type="button" class="btn btn-primary btn-lg" id="flash-reveal-btn">👀 答えをめくる</button>`}
      </div>
    `;
  }

  function instantiateQuestion(raw, useShuffle) {
    if (typeof raw.generator === "function") {
      return Object.assign({}, raw, raw.generator(!!useShuffle));
    }
    return Object.assign({}, raw);
  }

  function startQuiz(questions, title, shuffle = false) {
    if (!questions.length) { showToast("対象の問題がありません"); return; }
    quizSession = {
      title,
      shuffle,
      items: questions.map((q) => instantiateQuestion(q, shuffle)),
      idx: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderPractice() {
    if (quizSession) {
      const qs = quizSession.items;
      const q = qs[quizSession.idx];
      const ans = quizSession.answers[quizSession.idx] || {};
      const sub = quizSession.submitted[quizSession.idx];
      let inputHtml = "";

      if (q.type === "ox") {
        const clsT = sub ? (q.answer === true ? "correct" : ans.bool === true ? "wrong" : "") : (ans.bool === true ? "selected" : "");
        const clsF = sub ? (q.answer === false ? "correct" : ans.bool === false ? "wrong" : "") : (ans.bool === false ? "selected" : "");
        inputHtml = `<div class="ox-grid">
          <button type="button" class="ox-btn ${clsT}" data-ox="true" ${sub ? "disabled" : ""}><span>⭕</span><span>正しい</span></button>
          <button type="button" class="ox-btn ${clsF}" data-ox="false" ${sub ? "disabled" : ""}><span>❌</span><span>誤り</span></button>
        </div>`;
      } else if (q.type === "choice") {
        inputHtml = `<div class="choice-list">` + (q.options || []).map((opt, i) => {
          let cls = "choice-btn";
          if (sub) {
            if (i === q.answerIndex) cls += " correct";
            else if (ans.choiceIndex === i) cls += " wrong";
          } else if (ans.choiceIndex === i) cls += " selected";
          return `<button type="button" class="${cls}" data-choice="${i}" ${sub ? "disabled" : ""}>
            <span class="choice-key">${i + 1}</span><span>${esc(String(opt).replace(/\[\[([^\]]+)\]\]/g, "$1"))}</span></button>`;
        }).join("") + `</div>`;
      } else if (q.type === "number") {
        inputHtml = `<div class="number-fields-grid">` + (q.fields || []).map((f, i) => `
          <div class="num-field-card">
            <label class="num-field-label" for="quiz-num-${i}">${esc(f.label)}</label>
            <div class="num-field-input-wrap">
              <button type="button" class="num-sign-btn" data-toggle-sign="quiz-num-${i}" aria-label="プラスマイナス切替" ${sub ? "disabled" : ""}>±</button>
              <input id="quiz-num-${i}" type="text" inputmode="decimal" class="amount-input quiz-num-input" data-num-idx="${i}" value="${esc(ans.values?.[i] ?? "")}" placeholder="数値を入力" ${sub ? "disabled" : ""} />
              <span class="num-unit">${esc(f.unit || "")}</span>
            </div>
          </div>`).join("") + `</div>`;
      }

      let resultHtml = "";
      if (sub) {
        const cls = sub.isCorrect ? (sub.lowConfidence ? "caution" : "correct") : "wrong";
        const head = sub.isCorrect ? (sub.lowConfidence ? "△ 正解（自信なしのため復習箱へ）" : "⭕ 正解！") : "✕ 不正解（復習箱に追加しました）";
        const ansReveal = q.type === "number"
          ? `<div class="explanation-box"><strong>正解：</strong>${(q.fields || []).map((f) => `${esc(f.label)} ＝ <strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong>`).join(" ／ ")}</div>`
          : "";
        resultHtml = `
          <div class="result-banner ${cls}">${head}</div>
          ${ansReveal}
          <div class="explanation-box"><strong>解説：</strong>${renderRichText(q.explanation)}</div>
          ${q.commonMistake ? `<div class="explanation-box"><strong>⚠ 注意点：</strong>${renderRichText(q.commonMistake)}</div>` : ""}
        `;
      }

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="exit-quiz-btn">← 演習トップへ</button>
          <span class="pill">${esc(quizSession.title)}（${quizSession.idx + 1}/${qs.length}）</span>
        </div>
        <article class="card">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="pill">${esc(q.lessonId)}</span>
            <span class="pill accent">Lv.${q.level}</span>
            ${(q.tags || []).map((t) => `<span class="pill" style="background:var(--bg);color:var(--muted);">${esc(t)}</span>`).join("")}
          </div>
          <p class="q-prompt">${renderRichText(q.question)}</p>
          ${inputHtml}
          ${!sub ? `
            <div class="confidence-row">
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="checkbox" id="quiz-low-conf" ${ans.lowConfidence ? "checked" : ""} /> 自信なし（正解しても復習に残す）
              </label>
              <button type="button" class="btn btn-primary" id="submit-quiz-btn">解答を判定する</button>
            </div>` : `
            ${resultHtml}
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              ${quizSession.idx < qs.length - 1
                ? `<button type="button" class="btn btn-primary" id="next-quiz-btn">次の問題へ →</button>`
                : `<button type="button" class="btn btn-success" id="finish-quiz-btn">✅ 演習を終える</button>`}
            </div>`}
        </article>`;
    }

    const reviewQs = getReviewQueue();
    const dojos = App.dojos || [];
    const stages = App.stages || [];
    const chips = [{ id: "all", label: "全6分野" }, ...stages.map((s) => ({ id: String(s.id), label: s.shortTitle }))];
    const unitList = (App.lessons || []).filter((l) => practiceStageFilter === "all" || String(l.stage) === practiceStageFilter);

    return `
      <h1 style="margin:0 0 10px;font-size:19px;font-weight:900;">✍️ 演習・特訓道場・スマート復習</h1>
      <div class="card" style="border-color:var(--accent);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <strong>🔁 スマート復習ボックス（要復習：${reviewQs.length}問）</strong>
            <div class="muted-small">間違えた問題・自信なしチェック問題だけが自動で集まります。</div>
          </div>
          <button type="button" class="btn btn-accent btn-sm" id="start-review-btn" ${reviewQs.length === 0 ? "disabled" : ""}>復習スタート</button>
        </div>
      </div>

      <h2 style="font-size:15px;font-weight:900;margin:14px 2px 8px;">⚡ 特訓道場（6種）</h2>
      <div class="field-grid" style="margin-bottom:16px;">
        ${dojos.map((d, i) => {
          const unlocked = isPro() || i === 0;
          return `<button type="button" class="field-card" style="--fc:${unlocked ? "#4f46e5" : "#94a3b8"};" data-start-dojo="${esc(d.id)}">
            <div class="field-card-head">
              <span class="field-title">${esc(d.title)}</span>
              <span class="pill ${unlocked ? "accent" : "lock"}">${unlocked ? esc(d.badge) : "🔒 フル版"}</span>
            </div>
            <div class="field-sub">${esc(d.desc)}</div>
          </button>`;
        }).join("")}
      </div>

      <h2 style="font-size:15px;font-weight:900;margin:14px 2px 8px;">単元別テスト（各6問・シャッフル可）</h2>
      <div class="filter-chips">${chips.map((c) => `<button type="button" class="chip ${practiceStageFilter === c.id ? "active" : ""}" data-practice-filter="${c.id}">${esc(c.label)}</button>`).join("")}</div>
      <div class="lesson-list">
        ${unitList.map((l) => {
          const unlocked = isLessonUnlocked(l.id);
          return `<div class="lesson-row ${unlocked ? "" : "locked"}">
            <div class="lesson-meta">
              <span class="pill">${esc(l.id)}</span>
              <div class="lesson-title">${esc(l.title)}</div>
            </div>
            <div class="lesson-btns">
              <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? "✍️ 解く" : "🔒 解放"}</button>
              ${unlocked ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-shuffle="${esc(l.id)}">🔀 数字変え</button>` : ""}
            </div>
          </div>`;
        }).join("")}
      </div>
    `;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function startMockExam(examId) {
    if (!isPro()) { openPaywall("CBT模試3回分（学科×2回・実技×1回）はフル版（¥600買い切り）で解放されます。"); return; }
    const ex = (App.mockExams || []).find((m) => m.id === examId);
    if (!ex) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockSession = {
      examId: ex.id,
      activeTab: 0,
      remainingSeconds: ex.durationSeconds,
      paused: false,
      answers: {},
      submitted: false,
      result: null
    };
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.paused || mockSession.submitted) return;
      mockSession.remainingSeconds--;
      const el = $("#mock-timer");
      if (el) el.textContent = formatTime(mockSession.remainingSeconds);
      if (mockSession.remainingSeconds <= 0) submitMockExam();
    }, 1000);
    currentView = "mock";
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function submitMockExam() {
    if (!mockSession || mockSession.submitted) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockTimerInterval = null;
    const ex = (App.mockExams || []).find((m) => m.id === mockSession.examId);
    let totalScore = 0;
    const sectionScores = [];
    ex.sections.forEach((sec) => {
      let sScore = 0, sMax = 0;
      sec.items.forEach((it) => {
        const ans = mockSession.answers[it.id] || {};
        if (it.type === "ox") {
          sMax += it.points;
          if (ans.bool === it.answer) sScore += it.points;
        } else if (it.type === "choice") {
          sMax += it.points;
          if (ans.choiceIndex === it.answerIndex) sScore += it.points;
        } else if (it.type === "number") {
          (it.fields || []).forEach((f, idx) => {
            sMax += it.points;
            const v = parseNumeric(ans.values?.[idx]);
            if (!isNaN(v) && Math.abs(v - f.answer) < 0.005) sScore += it.points;
          });
        }
      });
      sectionScores.push({ label: sec.tabLabel || sec.label || sec.title, score: sScore, max: sMax });
      totalScore += sScore;
    });
    const passed = totalScore >= ex.passingScore;
    mockSession.submitted = true;
    mockSession.result = { totalScore, passed, sectionScores };
    state.mockHistory.push({ examId: ex.id, date: new Date().toISOString(), score: totalScore, total: ex.totalPoints, passed });
    saveState();
    markStudyToday();
    render();
    if (passed) {
      openCelebration("🎊", "合格ライン突破！", `${totalScore} / ${ex.totalPoints} 点おめでとう！`, `${ex.title} で合格基準（${ex.passingScore}点）を達成しました！`);
    }
  }

  function renderMock() {
    if (!mockSession) {
      const unlocked = isPro();
      return `
        <h1 style="margin:0 0 6px;font-size:19px;font-weight:900;">⏱️ CBT本番模試（全3回分）</h1>
        <p class="muted-small" style="margin:0 0 12px;">学科（◯✕＋三択）2回分と、実技（資産設計提案業務・計算事例）1回分を収録。6割以上で合格！</p>
        <div class="mock-grid">
          ${(App.mockExams || []).map((ex) => {
            const runs = state.mockHistory.filter((h) => h.examId === ex.id);
            const best = runs.length ? Math.max(...runs.map((r) => r.score)) : null;
            return `<div class="mock-card">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <span class="pill ${unlocked ? "accent" : "lock"}">${unlocked ? esc(ex.themeBadge) : "🔒 フル版"}</span>
                ${best !== null ? `<span class="pill ${best >= ex.passingScore ? "ok" : "warn"}">最高 ${best}/${ex.totalPoints}点</span>` : `<span class="pill">未受験</span>`}
              </div>
              <h3 style="margin:4px 0;font-size:15px;">${esc(ex.title)}</h3>
              <p class="muted-small" style="margin:0;flex:1;">${esc(ex.summary)}</p>
              <div class="muted-small">制限時間：${Math.round(ex.durationSeconds / 60)}分 ／ ${ex.totalPoints}点満点（${ex.passingScore}点合格）</div>
              <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-mock="${esc(ex.id)}">${unlocked ? "模試をはじめる" : "🔒 フル版で解放"}</button>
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
        ${ex.sections.map((sec) => `
          <div class="card">
            <h3 style="margin:0 0 8px;">${esc(sec.title)}</h3>
            ${sec.items.map((it) => {
              const ans = mockSession.answers[it.id] || {};
              let ok = false, ansTxt = "";
              if (it.type === "ox") { ok = ans.bool === it.answer; ansTxt = it.answer ? "⭕ 正しい" : "❌ 誤り"; }
              else if (it.type === "choice") { ok = ans.choiceIndex === it.answerIndex; ansTxt = it.options[it.answerIndex]; }
              else {
                ok = (it.fields || []).every((f, idx) => !isNaN(parseNumeric(ans.values?.[idx])) && Math.abs(parseNumeric(ans.values?.[idx]) - f.answer) < 0.005);
                ansTxt = (it.fields || []).map((f) => `${f.label}=${fmtNum(f.answer)}${f.unit || ""}`).join(" ／ ");
              }
              return `<div class="explanation-box">
                <div><span class="pill ${ok ? "ok" : "err"}">${ok ? "正解" : "不正解"}</span> <strong>${esc(it.id)}</strong></div>
                <div style="font-weight:700;margin:4px 0;">${esc(it.question)}</div>
                <div class="muted-small"><strong>正解：</strong>${esc(ansTxt)}</div>
                <div class="muted-small">${renderRichText(it.explanation)}</div>
              </div>`;
            }).join("")}
          </div>`).join("")}
      `;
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
      <div class="card">
        <h2 style="margin:0 0 4px;font-size:16px;">${esc(sec.title)}</h2>
        <p class="muted-small" style="margin:0 0 8px;">${esc(sec.intro || "")}</p>
        ${sec.referenceHtml || ""}
      </div>
      ${sec.items.map((it) => {
        const ans = mockSession.answers[it.id] || {};
        let body = "";
        if (it.type === "ox") {
          body = `<div class="ox-grid">
            <button type="button" class="ox-btn ${ans.bool === true ? "selected" : ""}" data-mock-ox="${esc(it.id)}" data-val="true"><span>⭕</span><span>正しい</span></button>
            <button type="button" class="ox-btn ${ans.bool === false ? "selected" : ""}" data-mock-ox="${esc(it.id)}" data-val="false"><span>❌</span><span>誤り</span></button>
          </div>`;
        } else if (it.type === "choice") {
          body = `<div class="choice-list">${(it.options || []).map((o, idx) => `<button type="button" class="choice-btn ${ans.choiceIndex === idx ? "selected" : ""}" data-mock-choice="${esc(it.id)}" data-idx="${idx}"><span class="choice-key">${idx + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
        } else {
          body = `<div class="number-fields-grid">${(it.fields || []).map((f, idx) => `
            <div class="num-field-card">
              <label class="num-field-label" for="mock-${esc(it.id)}-${idx}">${esc(f.label)}</label>
              <div class="num-field-input-wrap">
                <button type="button" class="num-sign-btn" data-toggle-sign="mock-${esc(it.id)}-${idx}" aria-label="プラスマイナス切替">±</button>
                <input id="mock-${esc(it.id)}-${idx}" type="text" inputmode="decimal" class="amount-input mock-num-input" data-item-id="${esc(it.id)}" data-num-idx="${idx}" value="${esc(ans.values?.[idx] ?? "")}" placeholder="数値を入力" />
                <span class="num-unit">${esc(f.unit || "")}</span>
              </div>
            </div>`).join("")}</div>`;
        }
        return `<article class="card"><p class="q-prompt" style="margin-top:0;">${esc(it.question)}</p>${body}</article>`;
      }).join("")}
    `;
  }

  function render() {
    updateChrome();
    const main = $("#main-content");
    if (!main) return;
    if (currentView === "home") main.innerHTML = renderHome();
    else if (currentView === "learn") main.innerHTML = renderLearn();
    else if (currentView === "flash") main.innerHTML = renderFlash();
    else if (currentView === "practice") main.innerHTML = renderPractice();
    else if (currentView === "mock") main.innerHTML = renderMock();
  }

  function openPaywall(reason) {
    $("#paywall-reason").textContent = reason || "すべての単元・問題・CBT模試を解放して合格まで使い切りましょう！";
    $("#paywall-modal").hidden = false;
  }

  function openCelebration(emoji, badge, title, msg) {
    $("#celeb-emoji").textContent = emoji;
    $("#celeb-badge").textContent = badge;
    $("#celeb-title").textContent = title;
    $("#celeb-message").textContent = msg;
    $("#celebration-modal").hidden = false;
  }

  function openLegalModal(kind) {
    const titleEl = $("#legal-modal-title"), bodyEl = $("#legal-modal-body");
    if (kind === "privacy") {
      titleEl.textContent = "プライバシーポリシー";
      bodyEl.innerHTML = `<p>本アプリは氏名・メールアドレス・位置情報・IDFAなどの個人情報を一切収集・外部送信しません。</p><p>学習進捗・手書きメモ・設定はすべて端末内にのみ保存されます。アプリ内課金は Apple App Store（StoreKit 2）を通じて安全に処理されます。</p><p>連絡先：ramuza0113@gmail.com</p>`;
    } else if (kind === "terms") {
      titleEl.textContent = "利用規約";
      bodyEl.innerHTML = `<p>無料版は7単元（42問）・フラッシュ3デッキ・早見表・計算メモ・電卓・用語辞書をご利用いただけます。フル版（買い切り ¥600・税込）で全30単元・180問・道場6種・CBT模試3回分が解放されます。</p><p>本アプリは非公式の学習支援アプリであり、日本FP協会・金融財政事情研究会とは関係ありません。</p>`;
    } else {
      titleEl.textContent = "サポート";
      bodyEl.innerHTML = `<p>購入の復元は「設定・購入管理」または購入画面の「購入を復元する」から行えます。</p><p>お問い合わせ：ramuza0113@gmail.com</p>`;
    }
    $("#legal-modal").hidden = false;
  }

  const TUTO_SLIDES = [
    { icon: "📊", title: "6分野バランスをひと目で診断", body: "ライフ・保険・金融・税金・不動産・相続の習熟度が6角形レーダーチャートに反映され、次に伸ばすべき分野を自動ナビします。" },
    { icon: "🎯", title: "スキマ時間は◯✕・数字フラッシュ", body: "3デッキ・60枚のスピード暗記カードはずっと無料！ひっかけフレーズと2026年最新の控除額をテンポよく覚えられます。" },
    { icon: "📐", title: "いつでも開ける「鉄板早見表」", body: "右上の定規ボタンから「6つの係数・2026年控除・新NISA・法定相続分」を問題画面のまま一瞬で確認できます。" },
    { icon: "✏️", title: "方眼「手書き計算メモ」＆ FP電卓", body: "Apple Pencilや指で計算用紙代わりにメモ可能！キーボード切替や電卓結果のワンタップ転記にも対応しています。" },
    { icon: "🔁", title: "間違えた問題だけ自動で復習箱へ", body: "不正解・自信なしチェック問題だけがスマート復習ボックスに集まります。数字シャッフル機能で丸暗記も防げます！" }
  ];

  function renderTutorialSlide() {
    const s = TUTO_SLIDES[tutoStep];
    $$(".tuto-tab").forEach((t, i) => t.classList.toggle("active", i === tutoStep));
    $("#tuto-slide-container").innerHTML = `<div style="text-align:center;padding:18px 8px;">
      <div style="font-size:48px;margin-bottom:8px;">${s.icon}</div>
      <h3 style="margin:0 0 8px;font-size:18px;">${esc(s.title)}</h3>
      <p class="muted-small" style="font-size:14px;margin:0;">${esc(s.body)}</p>
    </div>`;
    $("#tuto-prev-btn").disabled = tutoStep === 0;
    const isLast = tutoStep === TUTO_SLIDES.length - 1;
    $("#tuto-next-btn").hidden = isLast;
    $("#welcome-start-btn").hidden = !isLast;
  }

  function closeTutorial() {
    state.welcomeSeen = true;
    saveState();
    $("#welcome-modal").hidden = true;
  }

  function updateCalcDisplay() {
    $("#calc-display").textContent = calcDisplay;
    $("#calc-expr").textContent = calcExpr || "\u00a0";
  }

  function handleCalcKey(k) {
    if (k === "AC") { calcDisplay = "0"; calcExpr = ""; calcPendingOp = null; calcPrevVal = null; calcResetNext = false; }
    else if (k === "BS") { calcDisplay = calcDisplay.length > 1 ? calcDisplay.slice(0, -1) : "0"; }
    else if (k === "SIGN") { if (calcDisplay !== "0") calcDisplay = calcDisplay.startsWith("-") ? calcDisplay.slice(1) : "-" + calcDisplay; }
    else if (["+", "-", "*", "/"].includes(k)) {
      const cur = Number(calcDisplay);
      if (calcPendingOp && !calcResetNext) {
        if (calcPendingOp === "+") calcPrevVal += cur;
        else if (calcPendingOp === "-") calcPrevVal -= cur;
        else if (calcPendingOp === "*") calcPrevVal *= cur;
        else if (calcPendingOp === "/") calcPrevVal = cur === 0 ? 0 : calcPrevVal / cur;
        calcDisplay = String(Math.round(calcPrevVal * 10000) / 10000);
      } else { calcPrevVal = cur; }
      calcPendingOp = k;
      calcExpr = `${calcPrevVal} ${k}`;
      calcResetNext = true;
    } else if (k === "=") {
      if (calcPendingOp && calcPrevVal !== null) {
        const cur = Number(calcDisplay);
        let res = cur;
        if (calcPendingOp === "+") res = calcPrevVal + cur;
        else if (calcPendingOp === "-") res = calcPrevVal - cur;
        else if (calcPendingOp === "*") res = calcPrevVal * cur;
        else if (calcPendingOp === "/") res = cur === 0 ? 0 : calcPrevVal / cur;
        calcDisplay = String(Math.round(res * 10000) / 10000);
        calcExpr = "";
        calcPendingOp = null;
        calcPrevVal = null;
        calcResetNext = true;
      }
    } else {
      if (calcResetNext) { calcDisplay = k === "." ? "0." : k; calcResetNext = false; }
      else if (k === ".") { if (!calcDisplay.includes(".")) calcDisplay += "."; }
      else if (calcDisplay === "0") { calcDisplay = k === "00" ? "0" : k; }
      else { calcDisplay += k; }
    }
    updateCalcDisplay();
  }

  // Event delegation
  document.addEventListener("focusin", (e) => {
    if (e.target.matches(".quiz-num-input, .mock-num-input")) lastFocusedInput = e.target;
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "exam-date-input") {
      state.examDate = t.value;
      saveState();
      render();
    } else if (t.id === "memo-textarea") {
      state.memo = t.value;
      saveState();
    } else if (t.matches(".quiz-num-input") && quizSession) {
      const idx = Number(t.dataset.numIdx);
      quizSession.answers[quizSession.idx] = quizSession.answers[quizSession.idx] || {};
      quizSession.answers[quizSession.idx].values = quizSession.answers[quizSession.idx].values || {};
      quizSession.answers[quizSession.idx].values[idx] = t.value;
    } else if (t.matches(".mock-num-input") && mockSession) {
      const id = t.dataset.itemId, idx = Number(t.dataset.numIdx);
      mockSession.answers[id] = mockSession.answers[id] || {};
      mockSession.answers[id].values = mockSession.answers[id].values || {};
      mockSession.answers[id].values[idx] = t.value;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "quiz-low-conf" && quizSession) {
      quizSession.answers[quizSession.idx] = quizSession.answers[quizSession.idx] || {};
      quizSession.answers[quizSession.idx].lowConfidence = e.target.checked;
    } else if (e.target.id === "import-data-input" && e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Object.assign(structuredClone(DEFAULT_STATE), parsed);
          saveState();
          render();
          $("#data-modal-msg").textContent = "✓ 学習データを復元しました。";
        } catch {
          $("#data-modal-msg").textContent = "⚠ ファイルの読み込みに失敗しました。";
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  document.addEventListener("click", (e) => {
    const pop = $("#glossary-popover");
    if (pop && !pop.hidden && !e.target.closest("#glossary-popover") && !e.target.closest(".glossary-term")) {
      pop.hidden = true;
    }

    const gTerm = e.target.closest(".glossary-term");
    if (gTerm) {
      const term = gTerm.dataset.term;
      const info = (App.glossary || {})[term];
      if (info) {
        $("#gp-field").textContent = info.field || "用語解説";
        $("#gp-term").textContent = term;
        $("#gp-desc").textContent = info.short || "";
        pop.hidden = false;
      }
      return;
    }

    const toggleSign = e.target.closest("[data-toggle-sign]");
    if (toggleSign) {
      const inp = document.getElementById(toggleSign.dataset.toggleSign);
      if (inp && !inp.disabled) {
        const v = String(inp.value || "").trim().replace(/^[△▲−－]/, "-");
        if (v === "" || v === "0") inp.value = "-";
        else if (v.startsWith("-")) inp.value = v.slice(1);
        else inp.value = "-" + v;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.focus();
      }
      return;
    }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      activeLesson = null;
      quizSession = null;
      currentView = viewBtn.dataset.view;
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const jumpStage = e.target.closest("[data-jump-stage]");
    if (jumpStage) {
      learnStageFilter = jumpStage.dataset.jumpStage;
      activeLesson = null;
      currentView = "learn";
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const lf = e.target.closest("[data-learn-filter]");
    if (lf) { learnStageFilter = lf.dataset.learnFilter; render(); return; }

    const pf = e.target.closest("[data-practice-filter]");
    if (pf) { practiceStageFilter = pf.dataset.practiceFilter; render(); return; }

    const sl = e.target.closest("[data-start-lesson]");
    if (sl) {
      const id = sl.dataset.startLesson;
      if (!isLessonUnlocked(id)) { openPaywall(`単元「${id}」以降はフル版（¥600買い切り）で解放されます。`); return; }
      activeLesson = (App.lessons || []).find((l) => l.id === id);
      activeSlideIdx = 0;
      currentView = "learn";
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const suq = e.target.closest("[data-start-unit-quiz]");
    if (suq) {
      const id = suq.dataset.startUnitQuiz;
      if (!isLessonUnlocked(id)) { openPaywall(`単元「${id}」の演習はフル版（¥600買い切り）で解放されます。`); return; }
      startQuiz((App.questions || []).filter((q) => q.lessonId === id), `単元 ${id} 演習`, false);
      return;
    }

    const sus = e.target.closest("[data-start-unit-shuffle]");
    if (sus) {
      const id = sus.dataset.startUnitShuffle;
      startQuiz((App.questions || []).filter((q) => q.lessonId === id), `単元 ${id} シャッフル`, true);
      return;
    }

    const sd = e.target.closest("[data-start-dojo]");
    if (sd) {
      const idx = (App.dojos || []).findIndex((d) => d.id === sd.dataset.startDojo);
      const dojo = (App.dojos || [])[idx];
      if (!dojo) return;
      if (!isPro() && idx > 0) { openPaywall(`「${dojo.title}」はフル版（¥600買い切り）で解放されます。`); return; }
      const pool = (App.questions || []).filter(dojo.filter);
      const shuffled = pool.slice().sort(() => Math.random() - 0.5).slice(0, 10);
      startQuiz(shuffled, dojo.title, true);
      return;
    }

    const deckBtn = e.target.closest("[data-select-deck]");
    if (deckBtn) { activeDeckId = deckBtn.dataset.selectDeck; flashIdx = 0; flashRevealed = false; render(); return; }

    const oxBtn = e.target.closest("[data-ox]");
    if (oxBtn && quizSession) {
      quizSession.answers[quizSession.idx] = Object.assign({}, quizSession.answers[quizSession.idx], { bool: oxBtn.dataset.ox === "true" });
      render(); return;
    }

    const chBtn = e.target.closest("[data-choice]");
    if (chBtn && quizSession) {
      quizSession.answers[quizSession.idx] = Object.assign({}, quizSession.answers[quizSession.idx], { choiceIndex: Number(chBtn.dataset.choice) });
      render(); return;
    }

    const sm = e.target.closest("[data-start-mock]");
    if (sm) { startMockExam(sm.dataset.startMock); return; }

    const mt = e.target.closest("[data-mock-tab]");
    if (mt && mockSession) { mockSession.activeTab = Number(mt.dataset.mockTab); render(); return; }

    const mox = e.target.closest("[data-mock-ox]");
    if (mox && mockSession) {
      mockSession.answers[mox.dataset.mockOx] = { bool: mox.dataset.val === "true" };
      render(); return;
    }

    const mch = e.target.closest("[data-mock-choice]");
    if (mch && mockSession) {
      mockSession.answers[mch.dataset.mockChoice] = { choiceIndex: Number(mch.dataset.idx) };
      render(); return;
    }

    const legalBtn = e.target.closest("[data-open-legal]");
    if (legalBtn) { openLegalModal(legalBtn.dataset.openLegal); return; }

    const calcKey = e.target.closest("[data-calc]");
    if (calcKey) { handleCalcKey(calcKey.dataset.calc); return; }

    const tTab = e.target.closest(".tuto-tab");
    if (tTab) { tutoStep = Number(tTab.dataset.tutoStep); renderTutorialSlide(); return; }

    const memoTplBtn = e.target.closest("[data-memo-tpl]");
    if (memoTplBtn) {
      const tpls = {
        coeff: "\n【係数メモ】\n・今→将来：終価 ／ 将来→今：現価\n・毎年→将来：年金終価 ／ 将来→毎年：減債基金\n・今→毎年：資本回収 ／ 毎年→今：年金現価\n",
        inherit: "\n【相続メモ】\n・基礎控除＝3,000万＋600万×法定相続人\n・死亡保険/退職金非課税＝各500万×人数\n",
        tax: "\n【税・控除メモ】\n・給与所得控除：最低65万\n・基礎控除（本則）：58万\n・特定親族特別控除：最高63万\n"
      };
      const ta = $("#memo-textarea");
      if (ta) {
        ta.value = (ta.value || "") + (tpls[memoTplBtn.dataset.memoTpl] || "");
        state.memo = ta.value;
        saveState();
        ta.focus();
      }
      return;
    }

    const actionBtn = e.target.closest("button[id]");
    switch (actionBtn ? actionBtn.id : e.target.id) {
      case "toggle-draw-btn":
        if (window.FPHandwriting) window.FPHandwriting.toggle("draw");
        break;
      case "clear-memo-btn": {
        const ta = $("#memo-textarea");
        if (ta) { ta.value = ""; state.memo = ""; saveState(); }
        break;
      }
      case "toggle-cheat-btn": {
        const d = $("#cheat-drawer"); d.hidden = !d.hidden;
        if (!d.hidden) $("#calc-panel").hidden = true;
        break;
      }
      case "close-cheat-btn": $("#cheat-drawer").hidden = true; break;
      case "toggle-calc-btn": {
        const c = $("#calc-panel"); c.hidden = !c.hidden;
        if (!c.hidden) $("#cheat-drawer").hidden = true;
        break;
      }
      case "close-calc-btn": $("#calc-panel").hidden = true; break;
      case "calc-paste-btn":
        if (lastFocusedInput && !lastFocusedInput.disabled) {
          lastFocusedInput.value = calcDisplay;
          lastFocusedInput.dispatchEvent(new Event("input", { bubbles: true }));
          showToast(`解答欄に ${calcDisplay} を転記しました`);
        } else { showToast("先に解答の数値欄をタップしてください"); }
        break;
      case "toggle-theme-btn":
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState(); updateChrome();
        break;
      case "topbar-data-modal-btn":
        $("#data-pro-status").textContent = isPro() ? "👑 フル版（購入済み・全機能解放中）" : "無料体験中（7単元・42問＋フラッシュ3種が無料）";
        $("#data-upgrade-btn").hidden = isPro();
        $("#data-modal").hidden = false;
        break;
      case "close-data-modal-btn": $("#data-modal").hidden = true; break;
      case "home-pro-btn":
      case "data-upgrade-btn":
        $("#data-modal").hidden = true;
        openPaywall();
        break;
      case "close-paywall-btn": $("#paywall-modal").hidden = true; break;
      case "purchase-pro-btn":
        Store.purchasePro().then((res) => {
          if (res.ok) { $("#paywall-modal").hidden = true; showToast("🎉 フル版を解放しました！"); render(); }
          else if (res.message) showToast(res.message);
        });
        break;
      case "restore-pro-btn":
      case "data-restore-btn":
        Store.restorePurchases().then((res) => {
          showToast(res.message || (res.ok ? "購入を復元しました" : "復元できる履歴がありません"));
          render();
        });
        break;
      case "export-data-btn": {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "fp3-master-backup.json";
        a.click();
        break;
      }
      case "reset-data-btn":
        if (confirm("すべての学習記録を初期化しますか？")) {
          state = structuredClone(DEFAULT_STATE);
          state.welcomeSeen = true;
          saveState(); render();
          $("#data-modal-msg").textContent = "初期化しました。";
        }
        break;
      case "open-tour-btn":
      case "open-tutorial-from-settings-btn":
        $("#data-modal").hidden = true;
        tutoStep = 0; renderTutorialSlide();
        $("#welcome-modal").hidden = false;
        break;
      case "close-welcome-modal-btn":
      case "tuto-skip-btn":
      case "welcome-start-btn":
        closeTutorial(); break;
      case "tuto-prev-btn": if (tutoStep > 0) { tutoStep--; renderTutorialSlide(); } break;
      case "tuto-next-btn": if (tutoStep < TUTO_SLIDES.length - 1) { tutoStep++; renderTutorialSlide(); } break;
      case "close-legal-modal-btn": $("#legal-modal").hidden = true; break;
      case "close-celeb-modal-btn": $("#celebration-modal").hidden = true; break;
      case "close-gp-btn": $("#glossary-popover").hidden = true; break;
      case "back-to-lessons-btn": activeLesson = null; render(); break;
      case "slide-prev-btn": if (activeSlideIdx > 0) { activeSlideIdx--; render(); } break;
      case "slide-next-btn": activeSlideIdx++; render(); break;
      case "slide-complete-btn": {
        const lid = activeLesson.id;
        state.completedLessons[lid] = true;
        saveState(); markStudyToday();
        const stId = activeLesson.stage;
        const stLessons = (App.lessons || []).filter((l) => l.stage === stId);
        if (stLessons.every((l) => state.completedLessons[l.id]) && !state.celebrated[`st-${stId}`]) {
          state.celebrated[`st-${stId}`] = true; saveState();
          const stObj = (App.stages || []).find((s) => s.id === stId);
          openCelebration("🎉", "分野制覇！", `${stObj?.shortTitle || ""} クリア！`, `全${stLessons.length}単元の図解を完了しました！`);
        }
        activeLesson = null;
        startQuiz((App.questions || []).filter((q) => q.lessonId === lid), `単元 ${lid} 確認テスト`, false);
        break;
      }
      case "flash-reveal-btn": flashRevealed = true; render(); break;
      case "flash-retry-btn": flashCombo = 0; flashIdx++; flashRevealed = false; render(); break;
      case "flash-ok-btn": flashCombo++; flashIdx++; flashRevealed = false; markStudyToday(); render(); break;
      case "start-review-btn": startQuiz(getReviewQueue(), "スマート復習", true); break;
      case "exit-quiz-btn":
      case "finish-quiz-btn":
        quizSession = null; render(); break;
      case "submit-quiz-btn": {
        const q = quizSession.items[quizSession.idx];
        const ans = quizSession.answers[quizSession.idx] || {};
        let isCorrect = false;
        if (q.type === "ox") isCorrect = ans.bool === q.answer;
        else if (q.type === "choice") isCorrect = ans.choiceIndex === q.answerIndex;
        else if (q.type === "number") {
          isCorrect = (q.fields || []).every((f, i) => {
            const v = parseNumeric(ans.values?.[i]);
            return !isNaN(v) && Math.abs(v - f.answer) < 0.005;
          });
        }
        const prev = state.progress[q.id] || { status: "new", attempts: 0, correct: 0 };
        prev.attempts++;
        if (isCorrect) prev.correct++;
        let newStatus = prev.status;
        if (!isCorrect || ans.lowConfidence) newStatus = "review0";
        else if (prev.status === "review0") newStatus = "review1";
        else newStatus = "mastered";
        prev.status = newStatus;
        prev.lastSeen = Date.now();
        state.progress[q.id] = prev;
        saveState(); markStudyToday();
        quizSession.submitted[quizSession.idx] = { isCorrect, lowConfidence: !!ans.lowConfidence, newStatus };
        render();
        break;
      }
      case "next-quiz-btn": quizSession.idx++; render(); window.scrollTo({ top: 0, behavior: "instant" }); break;
      case "mock-pause-btn": if (mockSession) { mockSession.paused = !mockSession.paused; render(); } break;
      case "mock-submit-btn": submitMockExam(); break;
      case "mock-exit-btn": mockSession = null; render(); break;
    }
  });

  // Initialize
  const memoInit = $("#memo-textarea");
  if (memoInit) memoInit.value = state.memo || "";
  Store.onChange(() => render());
  if (typeof Store.init === "function") Store.init();
  render();
  if (!state.welcomeSeen) {
    renderTutorialSlide();
    $("#welcome-modal").hidden = false;
  }
})();
