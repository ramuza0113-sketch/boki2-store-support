(function () {
  "use strict";

  const STORAGE_KEY = "boki3_store_state_v1";
  const App = window.BokiApp;
  const Store = window.BokiStore;

  const VIEW_TITLES = {
    home: "ホーム",
    learn: "ステップ学習（全30単元）",
    practice: "テスト・特訓道場",
    review: "スマート復習ボックス",
    mock: "CBT本番模試（60分）"
  };

  function defaultState() {
    return {
      theme: "light",
      completedLessons: {},
      progress: {},
      mockHistory: [],
      memo: "",
      welcomeSeen: false,
      studyDays: {},
      examDate: "",
      celebrated: {},
      reviewPromptedMilestones: {},
      lastReviewPromptAt: null
    };
  }

  function migrateProgressState(st) {
    if (!st || !st.progress) return st;
    let changed = false;
    Object.keys(st.progress).forEach((qid) => {
      const p = st.progress[qid];
      if (p && p.status === "review1" && p.attempts === 1 && p.consecutiveCorrect >= 1 && p.lastConfidence !== "low") {
        p.status = "mastered";
        p.consecutiveCorrect = 2;
        changed = true;
      }
    });
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      } catch (e) {
        // ignore storage quota errors
      }
    }
    return st;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return migrateProgressState(Object.assign(base, parsed, {
        studyDays: parsed.studyDays || {},
        celebrated: parsed.celebrated || {},
        reviewPromptedMilestones: parsed.reviewPromptedMilestones || {}
      }));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function localDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function markStudyToday() {
    state.studyDays = state.studyDays || {};
    state.studyDays[localDateKey()] = true;
    saveState();
  }

  function getStreakDays() {
    const days = state.studyDays || {};
    let count = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    if (!days[localDateKey(cursor)]) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (days[localDateKey(cursor)]) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function getDaysUntilExam() {
    if (!state.examDate) return null;
    const parts = state.examDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  // Runtime UI state
  let currentView = "home";
  let learnFilterStage = "all";
  let practiceFilterStage = "all";
  let dojoCount = 10;
  let activeLessonId = null;
  let activeSlideIndex = 0;

  let reviewFilter = "pending";
  let reviewShuffle = true;

  let quizSession = null;
  let mockSession = null;
  let mockTimerInterval = null;

  let calcExpr = "";
  let calcDisplay = "0";
  let calcJustEvaluated = false;
  let lastFocusedAmountInput = null;

  let tutoStep = 0;
  let tutoDemoTransferred = false;
  let pendingReviewMilestone = null;

  // DOM shortcuts
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  function parseNumeric(val) {
    if (val === null || val === undefined) return NaN;
    const norm = String(val)
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/－/g, "-")
      .replace(/−/g, "-")
      .replace(/[,，\s円%]/g, "");
    if (norm === "" || norm === "-") return NaN;
    return Number(norm);
  }

  function showToast(msg) {
    const c = $("#toast-container");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  function getLessonById(id) {
    return App.lessons.find((l) => l.id === id);
  }

  function getQuestionById(id) {
    return App.questions.find((q) => q.id === id);
  }

  function resolveQuestion(q, useShuffle) {
    const resolved = Object.assign({}, q);
    if (typeof q.generator === "function") {
      const gen = q.generator(!!useShuffle);
      Object.assign(resolved, gen);
    }
    if (resolved.type === "journal") {
      const set = new Set(resolved.accountChoices || []);
      (resolved.debit || []).forEach((e) => set.add(e.account));
      (resolved.credit || []).forEach((e) => set.add(e.account));
      resolved.accountChoices = Array.from(set);
    }
    return resolved;
  }

  function isPro() {
    return Store ? Store.isPro() : false;
  }

  function isLessonUnlocked(lessonId) {
    return Store ? Store.isLessonUnlocked(lessonId) : true;
  }

  function isDojoUnlocked(dojoId) {
    return Store ? Store.isDojoUnlocked(dojoId) : true;
  }

  function isMockUnlocked() {
    return Store ? Store.isMockUnlocked() : true;
  }

  function openPaywall(reason) {
    const msgEl = $("#paywall-context-msg");
    if (msgEl) {
      msgEl.textContent = reason || "この単元・模試はフル版でご利用いただけます。一度の購入で、ずっと全機能が使えます。";
    }
    const status = Store ? Store.getStatus() : { displayPrice: "¥600" };
    const priceLabel = $("#paywall-price-label");
    if (priceLabel) priceLabel.textContent = status.displayPrice;
    const buyBtn = $("#buy-pro-btn");
    if (buyBtn) buyBtn.textContent = `🔓 フル版を解放して学習を続ける（${status.displayPrice}）`;
    const stMsg = $("#paywall-status-msg");
    if (stMsg) stMsg.hidden = true;
    $("#paywall-modal").hidden = false;
  }

  function openLegalModal(kind) {
    const titleEl = $("#legal-modal-title");
    const bodyEl = $("#legal-modal-body");
    if (kind === "privacy") {
      titleEl.textContent = "プライバシーポリシー";
      bodyEl.innerHTML = `
        <p><strong>最終更新日：2026年12月</strong></p>
        <h3>1. 収集する情報について</h3>
        <p>「簿記3級マスター」（以下「本アプリ」）は、ユーザーの氏名・メールアドレス・位置情報などの個人情報を一切収集・外部送信しません。</p>
        <h3>2. 学習データの保存場所</h3>
        <p>学習履歴・復習ボックス・下書きメモ・目標試験日は、すべてお使いの端末内（ローカルストレージ）にのみ保存されます。アプリを削除すると端末内データも消去されますので、機種変更時はバックアップ機能をご利用ください。</p>
        <h3>3. アプリ内課金について</h3>
        <p>フル版の購入および復元は、Apple Inc. の App Store（StoreKit）を通じて安全に処理されます。当アプリ開発者がクレジットカード情報等の決済情報を取得・保持することはありません。</p>
        <h3>4. お問い合わせ</h3>
        <p>ご質問・不具合のご報告はサポート窓口（<a href="mailto:ramuza0113@gmail.com">ramuza0113@gmail.com</a>）までご連絡ください。</p>
      `;
    } else if (kind === "terms") {
      titleEl.textContent = "利用規約";
      bodyEl.innerHTML = `
        <p><strong>最終更新日：2026年12月</strong></p>
        <h3>1. サービス内容</h3>
        <p>本アプリは日商簿記3級の学習を支援する教育アプリです。無料お試し版では6単元（36問）と一部機能を利用でき、買い切り型アプリ内課金（フル版）の購入により全30単元・180問・特訓道場6種・CBT本番模試3回分が解放されます。</p>
        <h3>2. 課金・返金について</h3>
        <p>フル版は一度きりの買い切り型（自動更新なし）です。購入後のキャンセル・返金については、Apple Inc. の App Store 規約および返金手続きに従います。同一Apple IDであれば「購入を復元」ボタンから追加費用なく再解放できます。</p>
        <h3>3. 免責事項</h3>
        <p>本アプリは非公式の学習支援アプリであり、日本商工会議所および各地商工会議所とは関係ありません。収録内容の正確性には細心の注意を払っておりますが、最新の試験範囲・出題形式については公式案内もあわせてご確認ください。</p>
        <h3>4. 知的財産権</h3>
        <p>本アプリ内の解説文章・図解・問題データの無断転載・再配布・商用利用を禁止します。</p>
      `;
    } else {
      titleEl.textContent = "サポート";
      bodyEl.innerHTML = `
        <h3>よくあるご質問</h3>
        <ul>
          <li><strong>購入を復元したい：</strong>「設定・購入管理」または購入画面の「購入を復元する」ボタンをタップしてください。同じApple IDでサインインしていれば追加課金なしで復元されます。</li>
          <li><strong>機種変更時のデータ移行：</strong>「設定・購入管理」→「バックアップをJSONで書き出す」でファイルを保存し、新しい端末で読み込んでください。</li>
          <li><strong>手書きメモの使い方：</strong>「✏️ 計算メモ」ボタンを押すと画面下に方眼ノートが開きます。上の問題を見ながら計算でき、「⌨️ テキスト」タブでキーボード入力にも切り替えられます。</li>
        </ul>
        <h3>お問い合わせ窓口</h3>
        <p>メール：<a href="mailto:ramuza0113@gmail.com">ramuza0113@gmail.com</a></p>
        <p class="disclaimer-text">※本アプリは非公式の学習支援アプリであり、日本商工会議所・各地商工会議所とは関係ありません。</p>
      `;
    }
    $("#legal-modal").hidden = false;
  }

  function renderTextWithGlossary(text) {
    if (!text) return "";
    const parts = String(text).split(/(\[\[[^\]]+\]\])/g);
    return parts
      .map((part) => {
        const m = part.match(/^\[\[([^\]]+)\]\]$/);
        if (m) {
          const term = m[1];
          if (App.glossary[term]) {
            return `<button type="button" class="glossary-term" data-term="${esc(term)}">${esc(term)}</button>`;
          }
          return `<strong>${esc(term)}</strong>`;
        }
        return esc(part).replace(/\n/g, "<br/>");
      })
      .join("");
  }

  function renderDiagram(d) {
    if (!d) return "";
    const cap = d.caption ? `<div class="diagram-caption">📊 ${esc(d.caption)}</div>` : "";

    if (d.type === "five_boxes") {
      const hl = new Set(d.highlight || []);
      const cls = (k) => (hl.has(k) ? "highlighted" : "");
      return `
        <div class="diagram-box">${cap}
          <div class="five-box-grid">
            <div class="fb-sheet">
              <div class="fb-sheet-title">貸借対照表（B/S）</div>
              <div class="fb-cols">
                <div class="fb-item asset ${cls("asset")}">資産<small>増 → 左（借方）<br/>現金・売掛金・備品</small></div>
                <div class="fb-stack">
                  <div class="fb-item liability ${cls("liability")}">負債<small>増 → 右（貸方）<br/>買掛金・借入金</small></div>
                  <div class="fb-item equity ${cls("equity")}">純資産<small>増 → 右（貸方）<br/>資本金・利益準備金</small></div>
                </div>
              </div>
            </div>
            <div class="fb-sheet">
              <div class="fb-sheet-title">損益計算書（P/L）</div>
              <div class="fb-cols">
                <div class="fb-item expense ${cls("expense")}">費用<small>発生 → 左（借方）<br/>仕入・給料・償却費</small></div>
                <div class="fb-item revenue ${cls("revenue")}">収益<small>発生 → 右（貸方）<br/>売上・受取利息</small></div>
              </div>
            </div>
          </div>
        </div>`;
    }

    if (d.type === "journal_example") {
      const renderSide = (list) =>
        (list || [])
          .map(
            (r) => `
            <div class="jv-row">
              <div class="jv-acc-wrap">
                <span>${esc(r.account)}</span>
                ${r.badge ? `<span class="pill ${esc(r.cat || "concept")}">${esc(r.badge)}</span>` : ""}
              </div>
              <span class="jv-amount">${fmtNum(r.amount)}円</span>
            </div>`
          )
          .join("");
      return `
        <div class="diagram-box">${cap}
          <div class="journal-visual">
            <div class="jv-side debit">
              <div class="jv-head"><span>借方（左）</span><span>金額</span></div>
              ${renderSide(d.debit)}
            </div>
            <div class="jv-side credit">
              <div class="jv-head"><span>貸方（右）</span><span>金額</span></div>
              ${renderSide(d.credit)}
            </div>
          </div>
        </div>`;
    }

    if (d.type === "flow_steps") {
      const items = (d.steps || [])
        .map(
          (s, idx) => `
          ${idx > 0 ? `<div class="flow-arrow" aria-hidden="true">→</div>` : ""}
          <div class="flow-step">
            <div class="flow-step-title">${esc(s.title)}</div>
            <div class="flow-step-sub">${esc(s.sub || "")}</div>
          </div>`
        )
        .join("");
      return `<div class="diagram-box">${cap}<div class="flow-wrap">${items}</div></div>`;
    }

    if (d.type === "t_box") {
      const cell = (pos, obj) => {
        if (!obj) return `<div class="tbox-cell ${pos}"></div>`;
        const ac = obj.accent ? `accent-${obj.accent}` : "";
        return `
          <div class="tbox-cell ${pos} ${ac}">
            <div class="tbox-label">${esc(obj.label || "")}</div>
            <div class="tbox-val">${esc(obj.val || "")}</div>
            ${obj.sub ? `<div class="tbox-sub">${esc(obj.sub)}</div>` : ""}
          </div>`;
      };
      return `
        <div class="diagram-box">${cap}
          <div class="tbox-wrap">
            <div class="tbox-title">${esc(d.title || "")}</div>
            <div class="tbox-grid">
              ${cell("tl", d.tl)}${cell("tr", d.tr)}
              ${cell("bl", d.bl)}${cell("br", d.br)}
            </div>
          </div>
        </div>`;
    }

    if (d.type === "compare_cards") {
      const card = (side, obj) => `
        <div class="compare-card ${side}">
          ${obj.badge ? `<span class="compare-badge pill ${side === "right" ? "primary" : "concept"}">${esc(obj.badge)}</span>` : ""}
          <h4>${esc(obj.title || "")}</h4>
          <ul>${(obj.items || []).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
        </div>`;
      return `<div class="diagram-box">${cap}<div class="compare-grid">${card("left", d.left)}${card("right", d.right)}</div></div>`;
    }

    if (d.type === "schlatter") {
      return `
        <div class="diagram-box">${cap}
          <div class="schlatter-svg-wrap">
            <svg viewBox="0 0 560 250" role="img" aria-label="標準原価計算のシュラッター図">
              <line x1="70" y1="210" x2="520" y2="210" stroke="#64748b" stroke-width="2"/>
              <line x1="70" y1="210" x2="70" y2="20" stroke="#64748b" stroke-width="2"/>
              <line x1="70" y1="150" x2="480" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>
              <line x1="70" y1="150" x2="460" y2="55" stroke="#2563eb" stroke-width="3"/>
              <line x1="70" y1="210" x2="460" y2="55" stroke="#059669" stroke-width="2.5" stroke-dasharray="6,4"/>
              <line x1="340" y1="210" x2="340" y2="40" stroke="#e11d48" stroke-width="2"/>
              <line x1="290" y1="210" x2="290" y2="96" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
              <line x1="460" y1="210" x2="460" y2="55" stroke="#475569" stroke-width="2"/>
              <circle cx="340" cy="48" r="5" fill="#e11d48"/>
              <circle cx="340" cy="84" r="5" fill="#2563eb"/>
              <circle cx="340" cy="103" r="5" fill="#059669"/>
              <text x="15" y="154" font-size="12" fill="#475569" font-weight="700">固定費</text>
              <text x="15" y="185" font-size="11" fill="#475569">予算</text>
              <text x="15" y="110" font-size="12" fill="#2563eb" font-weight="700">変動費</text>
              <text x="350" y="48" font-size="12" fill="#e11d48" font-weight="700">実際発生額</text>
              <text x="350" y="80" font-size="11" fill="#2563eb" font-weight="700">予算許容額</text>
              <text x="348" y="114" font-size="11" fill="#059669" font-weight="700">←予算差異（実際 vs 許容）</text>
              <text x="275" y="232" font-size="11" fill="#059669" font-weight="700" text-anchor="middle">標準時間</text>
              <text x="340" y="232" font-size="11" fill="#e11d48" font-weight="700" text-anchor="middle">実際時間</text>
              <text x="460" y="232" font-size="11" fill="#334155" font-weight="700" text-anchor="middle">基準操業度</text>
              <text x="402" y="138" font-size="11" fill="#d97706" font-weight="700" text-anchor="middle">操業度差異</text>
              <text x="315" y="198" font-size="10.5" fill="#059669" font-weight="700" text-anchor="middle">能率</text>
            </svg>
          </div>
        </div>`;
    }

    return "";
  }

  function getStats() {
    const totalLessons = App.lessons.length;
    const completedLessonsCount = App.lessons.filter((l) => state.completedLessons[l.id]).length;
    let review0 = 0;
    let review1 = 0;
    let mastered = 0;
    App.questions.forEach((q) => {
      const p = state.progress[q.id];
      if (!p) return;
      if (p.status === "review0") review0++;
      else if (p.status === "review1") review1++;
      else if (p.status === "mastered") mastered++;
    });
    return {
      totalLessons,
      completedLessonsCount,
      lessonPct: totalLessons ? Math.round((completedLessonsCount / totalLessons) * 100) : 0,
      totalQuestions: App.questions.length,
      review0,
      review1,
      mastered,
      needsReview: review0 + review1,
      masterPct: App.questions.length ? Math.round((mastered / App.questions.length) * 100) : 0
    };
  }

  function updateGlobalChrome() {
    const st = getStats();
    const pro = isPro();
    const status = Store ? Store.getStatus() : { displayPrice: "¥600", isNative: false };

    $("#topbar-title").textContent = VIEW_TITLES[currentView] || "簿記3級マスター";
    $("#nav-learn-meta").textContent = `${st.completedLessonsCount}/${st.totalLessons}`;
    $("#sidebar-pct").textContent = `${st.lessonPct}%`;
    $("#sidebar-progress-fill").style.width = `${st.lessonPct}%`;

    const planLbl = $("#sidebar-plan-label");
    if (planLbl) planLbl.textContent = pro ? "👑 フル版（解放済み）" : "無料お試し版（8単元）";

    const proBtn = $("#sidebar-pro-btn");
    if (proBtn) {
      if (pro) {
        proBtn.textContent = "✓ フル版 解放済み";
        proBtn.classList.add("unlocked");
      } else {
        proBtn.textContent = `👑 フル版を解放（${status.displayPrice}）`;
        proBtn.classList.remove("unlocked");
      }
    }

    const dataPlanName = $("#data-plan-name");
    const dataPaywallBtn = $("#data-open-paywall-btn");
    const sandboxRow = $("#sandbox-reset-row");
    if (dataPlanName) {
      dataPlanName.textContent = pro
        ? "👑 フル版（全30単元・180問・CBT模試3回分）"
        : "無料お試し版（6単元・36問）";
    }
    if (dataPaywallBtn) dataPaywallBtn.hidden = pro;
    if (sandboxRow) sandboxRow.hidden = !(pro && !status.isNative);

    const badge = $("#nav-review-badge");
    const bBadge = $("#bottom-review-badge");
    if (st.needsReview > 0) {
      badge.textContent = st.needsReview;
      badge.hidden = false;
      bBadge.textContent = st.needsReview;
      bBadge.hidden = false;
    } else {
      badge.hidden = true;
      bBadge.hidden = true;
    }

    $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));
    $$(".bottom-nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));

    document.documentElement.setAttribute("data-theme", state.theme);
    $("#theme-icon").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function navigate(view, opts = {}) {
    if (view === "learn" && opts.lessonId && !isLessonUnlocked(opts.lessonId)) {
      openPaywall(`単元「${opts.lessonId}」はフル版で学習できます。まずは無料公開の8単元（1-1〜1-5 / 2-1〜2-3）をお試しください。`);
      return;
    }
    currentView = view;
    if (view === "learn" && opts.lessonId) {
      activeLessonId = opts.lessonId;
      activeSlideIndex = 0;
    } else if (view !== "learn") {
      activeLessonId = null;
    }
    if (view === "learn" && opts.stage !== undefined) {
      learnFilterStage = opts.stage;
    }
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderFooterDisclaimer() {
    return `
      <footer class="app-footer-disclaimer">
        <div>
          <button type="button" class="link-btn" data-open-legal="privacy">プライバシーポリシー</button>
          <span>・</span>
          <button type="button" class="link-btn" data-open-legal="terms">利用規約</button>
          <span>・</span>
          <button type="button" class="link-btn" data-open-legal="support">サポート</button>
        </div>
        <div style="margin-top:4px;">※本アプリは非公式の学習支援アプリであり、日本商工会議所・各地商工会議所とは関係ありません。</div>
      </footer>`;
  }

  function renderCurrentView() {
    const main = $("#main-content");
    let html = "";
    if (currentView === "home") html = renderHomeView();
    else if (currentView === "learn") html = activeLessonId ? renderLessonPlayer() : renderLearnList();
    else if (currentView === "practice") html = quizSession ? renderQuizView() : renderPracticeHub();
    else if (currentView === "review") html = renderReviewView();
    else if (currentView === "mock") html = renderMockView();
    main.innerHTML = html + renderFooterDisclaimer();
  }

  /* ================= HOME VIEW ================= */
  function renderHomeView() {
    const st = getStats();
    const pro = isPro();
    const status = Store ? Store.getStatus() : { displayPrice: "¥600" };
    const nextLesson = App.lessons.find((l) => !state.completedLessons[l.id] && isLessonUnlocked(l.id)) || App.lessons[0];
    const lastMock = state.mockHistory.length ? state.mockHistory[state.mockHistory.length - 1] : null;

    const stageRows = [1, 2, 3, 4, 5].map((sid) => {
      const s = App.stages.find((x) => x.id === sid);
      const ls = App.lessons.filter((l) => l.stage === sid);
      const done = ls.filter((l) => state.completedLessons[l.id]).length;
      const pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
      return `
        <div class="mastery-bar-row">
          <div class="mastery-bar-head">
            <span>${esc(s.shortName)}（${done}/${ls.length}単元）</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${s.color}" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");

    const stageCards = App.stages.map((s) => {
      const ls = App.lessons.filter((l) => l.stage === s.id);
      const done = ls.filter((l) => state.completedLessons[l.id]).length;
      const pct = s.id === 6 ? (lastMock ? lastMock.score : 0) : (ls.length ? Math.round((done / ls.length) * 100) : 0);
      const lockBadge = !pro && s.id >= 3
        ? `<span class="pill pro-lock">🔒 PRO</span>`
        : !pro && (s.id === 1 || s.id === 2)
          ? `<span class="pill free-open">${s.id === 1 ? "全単元無料" : "3単元無料"}</span>`
          : `<span class="pill concept">${esc(s.weight)}</span>`;

      return `
        <button type="button" class="stage-card" data-open-stage="${s.id}">
          <div class="stage-card-top">
            <span class="stage-num">${esc(s.badge)}</span>
            ${lockBadge}
          </div>
          <h3 class="stage-card-title">${esc(s.name)}</h3>
          <p class="stage-card-desc">${esc(s.desc)}</p>
          <div class="stage-card-foot">
            <div class="mastery-bar-head">
              <span>${s.id === 6 ? (lastMock ? `直近模試 ${lastMock.score}点` : "60分・70点合格") : `完了 ${done}/${ls.length}`}</span>
              <span>${s.id === 6 ? (lastMock ? (lastMock.passed ? "合格圏" : "挑戦中") : "未受験") : `${pct}%`}</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${s.color}" style="width:${pct}%"></div></div>
          </div>
        </button>`;
    }).join("");

    const streak = getStreakDays();
    const daysLeft = getDaysUntilExam();
    const countdownText = daysLeft === null
      ? "目標日を設定"
      : daysLeft > 0
        ? `目標試験日まであと ${daysLeft}日`
        : daysLeft === 0
          ? "いよいよ試験当日！"
          : `試験日から ${Math.abs(daysLeft)}日経過`;

    return `
      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">${pro ? "👑 フル版 解放済み・全機能利用可能" : "知識ゼロ対応 ／ 6単元・36問 無料公開"}</div>
          <h2 class="hero-title">学ぶ → 手書きで解く → 弱点をさかのぼり復習</h2>
          <p class="hero-desc">全${App.lessons.length}単元・150図解スライド・辞書${Object.keys(App.glossary).length}語・${App.questions.length}問・60分CBT模試${App.mockExams.length}回分＋Apple Pencil手書きメモ。</p>
        </div>
        <div class="hero-actions">
          <button class="btn hero-btn-white btn-lg" type="button" data-start-lesson="${esc(nextLesson.id)}">
            📘 ${st.completedLessonsCount === 0 ? "無料1-1からはじめる" : `続き：${esc(nextLesson.id)}へ`}
          </button>
          ${pro
            ? `<button class="btn hero-btn-ghost btn-lg" type="button" data-go-view="mock">⏱️ 60分CBT模試</button>`
            : `<button class="btn hero-btn-ghost btn-lg" type="button" id="hero-open-paywall-btn">👑 フル版を解放（${esc(status.displayPrice)}）</button>`
          }
        </div>
      </section>

      <section class="motivation-bar">
        <div class="motivation-items">
          <span class="moti-chip streak">🔥 連続学習 ${streak}日</span>
          <label class="exam-date-inline">
            <span>📅 ${esc(countdownText)}</span>
            <input type="date" id="exam-date-input" value="${esc(state.examDate || "")}" aria-label="目標試験日" />
          </label>
        </div>
        <div class="motivation-actions">
          <button type="button" class="tuto-reopen-btn" id="open-welcome-btn">📘 使い方＆機能ツアー</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">講義完了単元</div>
          <div class="stat-value primary">${st.completedLessonsCount}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> / ${st.totalLessons}</span></div>
          <div class="stat-sub">達成率 ${st.lessonPct}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">要復習（未克服）</div>
          <div class="stat-value ${st.needsReview > 0 ? "danger" : "success"}">${st.needsReview}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> 問</span></div>
          <div class="stat-sub">要復習 ${st.review0}問・確認待ち ${st.review1}問</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">マスター済み問題</div>
          <div class="stat-value success">${st.mastered}<span style="font-size:15px;font-weight:700;color:var(--text-subtle);"> / ${st.totalQuestions}</span></div>
          <div class="stat-sub">一発正解 or 復習卒業</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">直近CBT模試</div>
          <div class="stat-value">${lastMock ? `${lastMock.score}点` : "―"}</div>
          <div class="stat-sub">${lastMock ? (lastMock.passed ? "🎉 合格ライン突破！" : "合格まであと" + (70 - lastMock.score) + "点") : "70点以上で合格"}</div>
        </div>
      </section>

      <section class="home-two-col">
        <div class="card review-alert-card ${st.needsReview === 0 ? "clear" : ""}">
          <div>
            <h3 class="section-title">${st.needsReview > 0 ? `🔁 復習対象が ${st.needsReview}問 あります` : "✨ 現在の要復習はゼロです！"}</h3>
            <p class="section-sub">${st.needsReview > 0 ? "数字シャッフルONなら、答えを丸暗記せず本質的に克服できます。" : "新しい単元のステップ学習や、特訓道場に挑戦しましょう。"}</p>
          </div>
          <button class="btn ${st.needsReview > 0 ? "btn-primary" : "btn-outline"}" type="button" data-go-view="review">
            ${st.needsReview > 0 ? "今すぐ復習する" : "復習ボックスを見る"}
          </button>
        </div>

        <div class="card">
          <div class="section-header" style="margin-bottom:10px;">
            <h3 class="section-title">ステージ別進捗</h3>
          </div>
          <div class="mastery-bars">${stageRows}</div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">全6ステージ・合格ロードマップ</h2>
            <p class="section-sub">超入門→日常取引→補助簿・伝票→決算・精算表の順で合格へ直結。無料6単元でじっくり試せます。</p>
          </div>
        </div>
        <div class="stages-grid">${stageCards}</div>
      </section>
    `;
  }

  /* ================= LEARN VIEW ================= */
  function renderLearnList() {
    const tabs = [
      { id: "all", label: `すべて（${App.lessons.length}）` },
      { id: 1, label: "Stage 1 超入門" },
      { id: 2, label: "Stage 2 現金・商品" },
      { id: 3, label: "Stage 3 固定資産・税金" },
      { id: 4, label: "Stage 4 補助簿・第2問" },
      { id: 5, label: "Stage 5 決算・第3問" }
    ];

    const stageIds = learnFilterStage === "all" ? [1, 2, 3, 4, 5] : [Number(learnFilterStage)];
    const blocks = stageIds.map((sid) => {
      const stage = App.stages.find((s) => s.id === sid);
      const lessons = App.lessons.filter((l) => l.stage === sid);
      const cards = lessons.map((l) => {
        const done = !!state.completedLessons[l.id];
        const unlocked = isLessonUnlocked(l.id);
        const qCount = App.questions.filter((q) => q.lessonId === l.id).length;
        const accessBadge = !isPro()
          ? (unlocked ? `<span class="pill free-open">無料公開</span>` : `<span class="pill pro-lock">🔒 PRO</span>`)
          : "";
        return `
          <article class="lesson-row-card ${done ? "completed" : ""} ${!unlocked ? "locked" : ""}">
            <div class="lesson-row-top">
              <span class="lesson-id-badge">${esc(l.id)}</span>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                ${accessBadge}
                <span class="pill concept">約${l.estimatedMinutes || 5}分</span>
                ${done ? `<span class="pill success">✓ 学習済み</span>` : ""}
              </div>
            </div>
            <h3 class="lesson-row-title">${esc(l.title)}</h3>
            <p class="lesson-row-sub">${esc(l.subtitle || l.summary || "")}</p>
            <div class="lesson-row-actions">
              <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-lesson="${esc(l.id)}">
                ${!unlocked ? "🔒 フル版でひらく" : (done ? "もう一度学ぶ" : "講義をひらく")}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-start-unit-quiz="${esc(l.id)}">
                ${!unlocked ? "🔒 確認テスト" : `確認テスト（${qCount}問）`}
              </button>
            </div>
          </article>`;
      }).join("");
      return `
        <section class="stage-block">
          <div class="stage-banner">
            <h2>${esc(stage.name)}</h2>
            <span class="pill ${stage.color === "cyan" ? "cost" : stage.color === "green" ? "revenue" : stage.color === "orange" ? "liability" : stage.color === "purple" ? "equity" : "asset"}">${esc(stage.badge)}</span>
          </div>
          <div class="lesson-list">${cards}</div>
        </section>`;
    }).join("");

    return `
      <div class="stage-tabs">
        ${tabs.map((t) => `<button type="button" class="btn-chip ${String(learnFilterStage) === String(t.id) ? "active" : ""}" data-learn-tab="${t.id}">${esc(t.label)}</button>`).join("")}
      </div>
      ${blocks}
    `;
  }

  function renderLessonPlayer() {
    const lesson = getLessonById(activeLessonId);
    if (!lesson) return renderLearnList();
    const slide = lesson.slides[activeSlideIndex] || lesson.slides[0];
    const isLast = activeSlideIndex >= lesson.slides.length - 1;
    const isDone = !!state.completedLessons[lesson.id];

    return `
      <div class="quiz-shell">
        <div class="lesson-player-header">
          <div>
            <button type="button" class="btn btn-ghost btn-sm" id="back-to-learn-list-btn">← 単元一覧に戻る</button>
            <h2 class="lesson-player-title">${esc(lesson.id)} ${esc(lesson.title)}</h2>
            <p class="muted-text" style="margin:0;">${esc(lesson.subtitle || lesson.summary || "")}（点線の専門用語はタップで解説が出ます）</p>
          </div>
          ${isDone ? `<span class="pill success">✓ 学習済み</span>` : ""}
        </div>

        <div class="slide-dots">
          ${lesson.slides.map((s, i) => `<button type="button" class="slide-dot ${i === activeSlideIndex ? "active" : ""}" data-slide-idx="${i}">スライド ${i + 1}</button>`).join("")}
        </div>

        <article class="slide-card">
          <div class="slide-step-label">STEP ${activeSlideIndex + 1} / ${lesson.slides.length}</div>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          ${renderDiagram(slide.diagram)}
          <div class="slide-body">${renderTextWithGlossary(slide.body)}</div>
          <div class="slide-keypoint">💡 ポイント：${renderTextWithGlossary(slide.keyPoint)}</div>
        </article>

        <div class="slide-nav-bar">
          <button type="button" class="btn btn-outline" id="prev-slide-btn" ${activeSlideIndex === 0 ? "disabled" : ""}>← 前のスライド</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!isLast
              ? `<button type="button" class="btn btn-primary" id="next-slide-btn">次のスライドへ →</button>`
              : `<button type="button" class="btn btn-success" id="finish-lesson-btn">✓ 理解した！確認テストへ</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  /* ================= PRACTICE HUB & QUIZ ================= */
  function startUnitQuiz(lessonId, useShuffle = false, lv2Only = false) {
    if (!isLessonUnlocked(lessonId)) {
      openPaywall(`単元「${lessonId}」の確認テストはフル版でご利用いただけます。`);
      return;
    }
    const lesson = getLessonById(lessonId);
    let rawQs = App.questions.filter((q) => q.lessonId === lessonId);
    if (lv2Only) rawQs = rawQs.filter((q) => q.level === 2);
    if (!rawQs.length) {
      showToast("この単元の問題がありません");
      return;
    }
    quizSession = {
      title: `${lessonId} ${lesson ? lesson.title : ""} ${lv2Only ? "Lv.2実践テスト" : "確認テスト"}`,
      mode: "unit",
      lessonId,
      shuffle: useShuffle,
      questions: rawQs.map((q) => resolveQuestion(q, useShuffle)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }


  const FLASH_DRILL_POOL = [
    { account: "現金", dir: "増えた", side: 0, elem: "資産", note: "現金は資産。増えたらホームの左（借方）！" },
    { account: "売掛金", dir: "回収した（減った）", side: 1, elem: "資産", note: "売掛金は資産。減ったらホームの逆＝右（貸方）！" },
    { account: "買掛金", dir: "発生した（増えた）", side: 1, elem: "負債", note: "買掛金は負債。増えたらホームの右（貸方）！" },
    { account: "買掛金", dir: "支払った（減った）", side: 0, elem: "負債", note: "買掛金は負債。減ったら左（借方）！" },
    { account: "当座預金", dir: "入金した（増えた）", side: 0, elem: "資産", note: "当座預金は資産。増えたら左（借方）！" },
    { account: "受取手形", dir: "受け取った（増えた）", side: 0, elem: "資産", note: "受取手形は資産。増えたら左（借方）！" },
    { account: "支払手形", dir: "振り出した（増えた）", side: 1, elem: "負債", note: "支払手形は負債。増えたら右（貸方）！" },
    { account: "借入金", dir: "借り入れた（増えた）", side: 1, elem: "負債", note: "借入金は負債。増えたら右（貸方）！" },
    { account: "前払金", dir: "手付金を払った（増えた）", side: 0, elem: "資産", note: "前払金は資産。あとで商品をもらう権利なので左（借方）！" },
    { account: "前受金", dir: "手付金をもらった（増えた）", side: 1, elem: "負債", note: "前受金は負債。あとで商品を渡す義務なので右（貸方）！" },
    { account: "備品", dir: "購入した（増えた）", side: 0, elem: "資産", note: "備品は資産。増えたら左（借方）！" },
    { account: "減価償却累計額", dir: "決算で積み増した", side: 1, elem: "資産の評価勘定", note: "減価償却累計額は資産のマイナスなので右（貸方）！" },
    { account: "預り金", dir: "給料から天引きした", side: 1, elem: "負債", note: "預り金はあとで納める義務（負債）なので右（貸方）！" },
    { account: "立替金", dir: "送料を代わりに払った", side: 0, elem: "資産", note: "立替金はあとで返してもらう権利（資産）なので左（借方）！" },
    { account: "未払金", dir: "備品を後払いで買った", side: 1, elem: "負債", note: "未払金は商品以外のツケ（負債）なので右（貸方）！" },
    { account: "未収金", dir: "備品を後払いで売った", side: 0, elem: "資産", note: "未収金は商品以外の代金受取権利（資産）なので左（借方）！" },
    { account: "資本金", dir: "元手を出資された", side: 1, elem: "純資産", note: "資本金は純資産。増えたらホームの右（貸方）！" },
    { account: "売上", dir: "商品を売り上げた", side: 1, elem: "収益", note: "売上は収益。発生したら右（貸方）！" },
    { account: "仕入", dir: "商品を仕入れた", side: 0, elem: "費用", note: "仕入は費用。発生したら左（借方）！" },
    { account: "法定福利費", dir: "社会保険料の会社負担分", side: 0, elem: "費用", note: "法定福利費は費用。発生したら左（借方）！" },
    { account: "支払利息", dir: "借入金の利息を計上", side: 0, elem: "費用", note: "支払利息は費用。発生したら左（借方）！" },
    { account: "受取利息", dir: "預金の利息を受け取った", side: 1, elem: "収益", note: "受取利息は収益。発生したら右（貸方）！" },
    { account: "貸倒引当金", dir: "決算で設定・繰入", side: 1, elem: "資産の評価勘定", note: "貸倒引当金は資産のマイナスなので右（貸方）！" },
    { account: "前払費用", dir: "翌期分を繰り延べた", side: 0, elem: "資産", note: "前払費用はあとでサービスを受ける権利（資産）なので左（借方）！" }
  ];

  function startFlashDrill() {
    const pool = FLASH_DRILL_POOL.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, 10).map((it, idx) => ({
      id: "flash-" + idx + "-" + Date.now(),
      lessonId: "1-2",
      stage: 1,
      level: 1,
      type: "choice",
      isFlash: true,
      tags: ["5要素フラッシュ", it.elem],
      prerequisiteLessons: ["1-2"],
      question: "【" + it.account + "】が「" + it.dir + "」とき、仕訳のどちら側に書きますか？",
      options: ["左（借方）", "右（貸方）"],
      answerIndex: it.side,
      explanation: it.note,
      commonMistake: "「資産・費用＝左」「負債・純資産・収益＝右」がホームポジション。増えたらホーム側、減ったら逆側です！"
    }));
    quizSession = {
      title: "⚡ 5要素＆左右 瞬発フラッシュ特訓（10問）",
      mode: "flash",
      lessonId: null,
      shuffle: false,
      questions: chosen,
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startTrialDojo() {
    const freeSet = new Set(Store ? Store.FREE_LESSONS : []);
    const pool = App.questions.filter((q) => freeSet.has(q.lessonId)).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(dojoCount, pool.length));
    quizSession = {
      title: `無料お試し道場（${chosen.length}問）`,
      mode: "dojo",
      lessonId: null,
      shuffle: true,
      questions: chosen.map((q) => resolveQuestion(q, true)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startDojo(dojoId) {
    if (dojoId === "trial-free") {
      startTrialDojo();
      return;
    }
    if (!isDojoUnlocked(dojoId)) {
      openPaywall("分野別ランダム特訓道場（全6種）はフル版でご利用いただけます。まずは「無料お試し道場」で体験してみてください。");
      return;
    }
    const dojo = App.dojos.find((d) => d.id === dojoId);
    if (!dojo) return;
    const pool = App.questions.filter(dojo.filter).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(dojoCount, pool.length));
    quizSession = {
      title: `${dojo.title}（${chosen.length}問）`,
      mode: "dojo",
      lessonId: null,
      shuffle: true,
      questions: chosen.map((q) => resolveQuestion(q, true)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startReviewSession(questionIds) {
    const rawQs = questionIds
      .map(getQuestionById)
      .filter((q) => q && (!Store || Store.isQuestionUnlocked(q)));
    if (!rawQs.length) {
      showToast("復習対象の問題がありません");
      return;
    }
    quizSession = {
      title: `スマート復習（${rawQs.length}問${reviewShuffle ? "・数字シャッフルON" : ""}）`,
      mode: "review",
      lessonId: null,
      shuffle: reviewShuffle,
      questions: rawQs.map((q) => resolveQuestion(q, reviewShuffle)),
      index: 0,
      answers: {},
      submitted: {}
    };
    currentView = "practice";
    updateGlobalChrome();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderPracticeHub() {
    const pro = isPro();
    const freePoolSize = App.questions.filter((q) => isLessonUnlocked(q.lessonId)).length;
    const trialCard = !pro
      ? `<div class="dojo-card">
          <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="pill free-open">無料公開</span>
            <span class="muted-text" style="font-size:11.5px;">収録 ${freePoolSize}問</span>
          </div>
          <h3>🌱 無料お試し道場</h3>
          <p>無料6単元（超入門＋現金と過不足）の36問からランダム出題。計算メモ＆電卓もフル体験！</p>
          <button type="button" class="btn btn-success" data-start-dojo="trial-free">お試し道場スタート（${Math.min(dojoCount, freePoolSize)}問）</button>
        </div>`
      : "";

    const dojoCards = App.dojos.map((d) => {
      const poolSize = App.questions.filter(d.filter).length;
      const actualCount = Math.min(dojoCount, poolSize);
      const unlocked = isDojoUnlocked(d.id);
      return `
        <div class="dojo-card ${!unlocked ? "locked" : ""}">
          <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="pill ${unlocked ? "primary" : "pro-lock"}">${unlocked ? esc(d.badge) : "🔒 PRO"}</span>
            <span class="muted-text" style="font-size:11.5px;">収録 ${poolSize}問</span>
          </div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.desc)}</p>
          <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"}" data-start-dojo="${esc(d.id)}">
            ${unlocked ? `道場スタート（${actualCount}問）` : "🔒 フル版で解放"}
          </button>
        </div>`;
    }).join("");

    const tabs = [
      { id: "all", label: `すべて（${App.questions.length}問）` },
      { id: 1, label: "Stage 1" },
      { id: 2, label: "Stage 2 現金・商品" },
      { id: 3, label: "Stage 3 固定・税金" },
      { id: 4, label: "Stage 4 補助簿" },
      { id: 5, label: "Stage 5 決算" }
    ];

    const filteredLessons = practiceFilterStage === "all"
      ? App.lessons
      : App.lessons.filter((l) => l.stage === Number(practiceFilterStage));

    const unitCards = filteredLessons.map((l) => {
      const qs = App.questions.filter((q) => q.lessonId === l.id);
      const lv2Count = qs.filter((q) => q.level === 2).length;
      const mastered = qs.filter((q) => state.progress[q.id]?.status === "mastered").length;
      const review0 = qs.filter((q) => state.progress[q.id]?.status === "review0").length;
      const unlocked = isLessonUnlocked(l.id);
      return `
        <article class="lesson-row-card ${!unlocked ? "locked" : ""}">
          <div class="lesson-row-top">
            <span class="lesson-id-badge">${esc(l.id)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${!pro ? (unlocked ? `<span class="pill free-open">無料公開</span>` : `<span class="pill pro-lock">🔒 PRO</span>`) : ""}
              ${review0 > 0 ? `<span class="pill danger">要復習 ${review0}</span>` : ""}
              <span class="pill ${mastered === qs.length && qs.length > 0 ? "success" : "concept"}">マスター ${mastered}/${qs.length}</span>
            </div>
          </div>
          <h3 class="lesson-row-title">${esc(l.title)}</h3>
          <div class="lesson-row-actions">
            <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"} btn-sm" data-start-unit-quiz="${esc(l.id)}">${unlocked ? `全${qs.length}問` : "🔒 フル版で解放"}</button>
            ${unlocked && lv2Count > 0 ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-lv2="${esc(l.id)}">Lv.2のみ（${lv2Count}）</button>` : ""}
            ${unlocked ? `<button type="button" class="btn btn-outline btn-sm" data-start-unit-shuffle="${esc(l.id)}">🔀 シャッフル</button>` : ""}
          </div>
        </article>`;
    }).join("");

    return `
      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">🔥 分野別ランダム特訓道場（全6種）</h2>
            <p class="section-sub">収録全 ${App.questions.length}問からランダム出題。問題数を切り替えてガッツリ演習できます。</p>
          </div>
          <div class="dojo-count-bar">
            <span class="muted-text" style="font-weight:700;">出題数：</span>
            ${[5, 10, 20].map((n) => `<button type="button" class="btn-chip ${dojoCount === n ? "active" : ""}" data-dojo-count="${n}">${n === 20 ? "20問（鬼特訓）" : `${n}問`}</button>`).join("")}
          </div>
        </div>
        <div class="flash-drill-card">
          <div>
            <span class="pill free-open">3級専用・ずっと無料</span>
            <h3>⚡ 5要素＆左右（借方・貸方）瞬発フラッシュ特訓</h3>
            <p>頻出24科目の「増えた／減った」を左（借方）・右（貸方）で即答！スキマ時間の基礎固めに最適です。</p>
          </div>
          <button type="button" class="btn btn-success" id="start-flash-drill-btn">⚡ 10問チャレンジ</button>
        </div>
        <div class="dojo-grid">${trialCard}${dojoCards}</div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">単元別テスト一覧（全${App.lessons.length}単元・${App.questions.length}問）</h2>
            <p class="section-sub">Lv.1（感覚クイズ）とLv.2（CBT仕訳・計算入力）が各単元6問ずつ入っています。</p>
          </div>
        </div>
        <div class="stage-tabs">
          ${tabs.map((t) => `<button type="button" class="btn-chip ${String(practiceFilterStage) === String(t.id) ? "active" : ""}" data-practice-tab="${t.id}">${esc(t.label)}</button>`).join("")}
        </div>
        <div class="lesson-list">${unitCards}</div>
      </section>
    `;
  }

  function renderJournalInputHTML(prefix, q, savedAns, disabled) {
    const rows = q.maxRows || 2;
    const debitRows = [];
    const creditRows = [];
    const opts = (selected) =>
      `<option value="">-- 科目を選択 --</option>` +
      q.accountChoices
        .map((acc) => `<option value="${esc(acc)}" ${selected === acc ? "selected" : ""}>${esc(acc)}</option>`)
        .join("");

    for (let i = 0; i < rows; i++) {
      const d = savedAns?.debit?.[i] || { account: "", amount: "" };
      const c = savedAns?.credit?.[i] || { account: "", amount: "" };
      debitRows.push(`
        <div class="ji-row">
          <select class="form-select ji-acc" data-prefix="${esc(prefix)}" data-side="debit" data-idx="${i}" ${disabled ? "disabled" : ""}>
            ${opts(d.account)}
          </select>
          <input type="text" inputmode="numeric" class="form-input amount-input ji-amt" data-prefix="${esc(prefix)}" data-side="debit" data-idx="${i}" value="${esc(d.amount)}" placeholder="金額" ${disabled ? "disabled" : ""} />
        </div>`);
      creditRows.push(`
        <div class="ji-row">
          <select class="form-select ji-acc" data-prefix="${esc(prefix)}" data-side="credit" data-idx="${i}" ${disabled ? "disabled" : ""}>
            ${opts(c.account)}
          </select>
          <input type="text" inputmode="numeric" class="form-input amount-input ji-amt" data-prefix="${esc(prefix)}" data-side="credit" data-idx="${i}" value="${esc(c.amount)}" placeholder="金額" ${disabled ? "disabled" : ""} />
        </div>`);
    }

    const dSum = (savedAns?.debit || []).reduce((s, r) => s + (parseNumeric(r.amount) || 0), 0);
    const cSum = (savedAns?.credit || []).reduce((s, r) => s + (parseNumeric(r.amount) || 0), 0);
    const balanced = dSum > 0 && dSum === cSum;

    return `
      <div class="journal-input-grid" data-journal-prefix="${esc(prefix)}">
        <div class="ji-side">
          <div class="ji-side-head debit"><span>借方（左）</span><span>金額（円）</span></div>
          ${debitRows.join("")}
          <div class="ji-total-row"><span>借方合計</span><span id="${esc(prefix)}-debit-sum">${fmtNum(dSum)}円</span></div>
        </div>
        <div class="ji-side">
          <div class="ji-side-head credit"><span>貸方（右）</span><span>金額（円）</span></div>
          ${creditRows.join("")}
          <div class="ji-total-row"><span>貸方合計</span><span id="${esc(prefix)}-credit-sum">${fmtNum(cSum)}円</span></div>
        </div>
      </div>
      <div class="balance-indicator ${balanced ? "ok" : "ng"}" id="${esc(prefix)}-balance">
        ${balanced ? "✓ 貸借一致しています" : dSum === 0 && cSum === 0 ? "勘定科目と金額を入力してください" : `⚠ 差額があります（${fmtNum(Math.abs(dSum - cSum))}円）`}
      </div>
    `;
  }

  function gradeJournal(q, ans) {
    const buildMap = (entries) => {
      const m = new Map();
      (entries || []).forEach((e) => {
        const acc = (e.account || "").trim();
        const amt = parseNumeric(e.amount);
        if (!acc && isNaN(amt)) return;
        if (!acc || isNaN(amt) || amt <= 0) {
          m.set("__INVALID__", -1);
          return;
        }
        m.set(acc, (m.get(acc) || 0) + amt);
      });
      return m;
    };
    const mapsEqual = (a, b) => {
      if (a.has("__INVALID__") || b.has("__INVALID__")) return false;
      if (a.size !== b.size || a.size === 0) return false;
      for (const [k, v] of a.entries()) {
        if (b.get(k) !== v) return false;
      }
      return true;
    };
    return mapsEqual(buildMap(q.debit), buildMap(ans?.debit)) && mapsEqual(buildMap(q.credit), buildMap(ans?.credit));
  }

  function gradeNumber(q, ans) {
    const fields = q.fields || [];
    if (!fields.length) return false;
    return fields.every((f, i) => {
      const v = parseNumeric(ans?.values?.[i]);
      return !isNaN(v) && Math.abs(v - f.answer) < 0.0001;
    });
  }

  function recordProgress(questionId, isCorrect, lowConfidence) {
    const prev = state.progress[questionId] || { status: "unseen", consecutiveCorrect: 0, attempts: 0 };
    const next = {
      status: prev.status,
      consecutiveCorrect: prev.consecutiveCorrect,
      attempts: prev.attempts + 1,
      lastConfidence: lowConfidence ? "low" : "high",
      lastAnsweredAt: new Date().toISOString()
    };
    if (!isCorrect || lowConfidence) {
      next.status = "review0";
      next.consecutiveCorrect = 0;
    } else if (!prev.status || prev.status === "unseen" || prev.status === "mastered") {
      next.status = "mastered";
      next.consecutiveCorrect = Math.max(2, (prev.consecutiveCorrect || 0) + 1);
    } else {
      next.consecutiveCorrect = (prev.consecutiveCorrect || 0) + 1;
      next.status = next.consecutiveCorrect >= 2 ? "mastered" : "review1";
    }
    state.progress[questionId] = next;
    markStudyToday();
    saveState();
    updateGlobalChrome();
    return next;
  }

  function addLessonsToReview(lessonIds) {
    const uniqueLessons = Array.from(new Set((lessonIds || []).filter(Boolean)));
    if (!uniqueLessons.length) return 0;
    let added = 0;
    uniqueLessons.forEach((lid) => {
      const candidates = App.questions.filter((q) => q.lessonId === lid && q.level === 2);
      const targets = candidates.length ? candidates.slice(0, 2) : App.questions.filter((q) => q.lessonId === lid).slice(0, 1);
      targets.forEach((q) => {
        const prev = state.progress[q.id];
        if (!prev || prev.status !== "review0") {
          state.progress[q.id] = {
            status: "review0",
            consecutiveCorrect: 0,
            attempts: prev ? prev.attempts : 0,
            lastConfidence: "low",
            lastAnsweredAt: new Date().toISOString()
          };
          added++;
        }
      });
    });
    saveState();
    updateGlobalChrome();
    return added;
  }

  function maybeRequestNativeReview(milestoneKey) {
    if (!milestoneKey) return;
    state.reviewPromptedMilestones = state.reviewPromptedMilestones || {};
    if (state.reviewPromptedMilestones[milestoneKey]) return;
    if (state.lastReviewPromptAt) {
      const elapsed = Date.now() - Date.parse(state.lastReviewPromptAt);
      if (!isNaN(elapsed) && elapsed < 14 * 24 * 60 * 60 * 1000) return;
    }
    state.reviewPromptedMilestones[milestoneKey] = true;
    state.lastReviewPromptAt = new Date().toISOString();
    saveState();
    setTimeout(() => {
      if (Store && typeof Store.requestReview === "function") {
        Store.requestReview();
      }
    }, 450);
  }

  function openCelebrationModal(emoji, badge, title, message, reviewMilestoneKey = null) {
    pendingReviewMilestone = reviewMilestoneKey;
    $("#celeb-emoji").textContent = emoji || "🎉";
    $("#celeb-badge").textContent = badge || "マイルストーン達成！";
    $("#celeb-title").textContent = title || "おめでとうございます！";
    $("#celeb-message").textContent = message || "";
    $("#celebration-modal").hidden = false;
  }

  function checkAndTriggerStageCelebration(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    state.celebrated = state.celebrated || {};
    const stageId = lesson.stage;
    const stageLessons = App.lessons.filter((l) => l.stage === stageId);
    const allDoneInStage = stageLessons.length > 0 && stageLessons.every((l) => state.completedLessons[l.id]);
    const allDoneGlobal = App.lessons.every((l) => state.completedLessons[l.id]);

    if (allDoneGlobal && !state.celebrated["all-done"]) {
      state.celebrated["all-done"] = true;
      state.celebrated[`stage-${stageId}`] = true;
      saveState();
      openCelebrationModal("🏆", "全単元コンプリート！", `全${App.lessons.length}単元を制覇しました！`, "知識ゼロからここまでやり切ったのは本当にすごいです！あとは特訓道場と60分CBT模試で自信を固めましょう。", "all-done");
      return;
    }

    if (allDoneInStage && !state.celebrated[`stage-${stageId}`]) {
      state.celebrated[`stage-${stageId}`] = true;
      saveState();
      const stObj = App.stages.find((s) => s.id === stageId);
      const msgs = {
        1: "基礎の5つの箱と仕訳ルールはバッチリ！次は現金・商品売買（Stage 2）に進んでみよう！",
        2: "日常取引の核（現金・商品・手形・有高帳）を制覇！第1問の基礎が固まりました。",
        3: "固定資産・給料・税金まで完走！第1問（45点）で大きく稼げる力がつきました！",
        4: "第2問対策（補助簿・伝票・勘定記入・証ひょう）を攻略！残るはいよいよ決算・精算表！",
        5: "配点35点の第3問・決算整理＆精算表を制覇！60分CBT模試に挑む準備は万端です！"
      };
      openCelebrationModal("🎉", `Stage ${stageId} クリア！`, `${stObj ? stObj.shortName : `Stage ${stageId}`} を制覇しました！`, msgs[stageId] || "素晴らしいペースです！", `stage-${stageId}`);
    }
  }

  function renderPrereqButtons(prereqIds) {
    if (!prereqIds || !prereqIds.length) return "";
    const btns = prereqIds
      .map((id) => {
        const l = getLessonById(id);
        if (!l) return "";
        return `<button type="button" class="btn btn-outline btn-sm" data-open-lesson-modal="${esc(id)}">${isLessonUnlocked(id) ? "↩" : "🔒"} ${esc(id)} ${esc(l.title)}</button>`;
      })
      .join("");
    if (!btns) return "";
    return `<div class="prereq-bar"><span class="prereq-label">土台にさかのぼって確認：</span>${btns}</div>`;
  }

  function renderQuizView() {
    const s = quizSession;
    const q = s.questions[s.index];
    const sub = s.submitted[q.id];
    const ans = s.answers[q.id] || {};
    const isLast = s.index >= s.questions.length - 1;

    let inputHTML = "";
    if (q.type === "choice") {
      inputHTML = `<div class="choice-list">` +
        q.options.map((opt, i) => {
          let cls = "choice-btn";
          if (sub) {
            if (i === q.answerIndex) cls += " correct";
            else if (ans.choiceIndex === i) cls += " wrong";
          } else if (ans.choiceIndex === i) {
            cls += " selected";
          }
          return `<button type="button" class="${cls}" data-select-choice="${i}" ${sub ? "disabled" : ""}>
            <span class="choice-key">${i + 1}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join("") + `</div>`;
    } else if (q.type === "multi_choice") {
      const picked = new Set(ans.choiceIndices || []);
      const correctSet = new Set(q.answerIndices || []);
      inputHTML = `<p class="muted-text" style="margin:0 0 8px;font-weight:700;">※当てはまるものをすべてタップして選択してください</p><div class="choice-list">` +
        q.options.map((opt, i) => {
          let cls = "choice-btn";
          if (sub) {
            if (correctSet.has(i)) cls += " correct";
            else if (picked.has(i)) cls += " wrong";
          } else if (picked.has(i)) {
            cls += " multi-selected";
          }
          return `<button type="button" class="${cls}" data-toggle-multi-choice="${i}" ${sub ? "disabled" : ""}>
            <span class="choice-key">${picked.has(i) ? "✓" : (i + 1)}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join("") + `</div>`;
    } else if (q.type === "journal") {
      inputHTML = renderJournalInputHTML("quiz-j", q, ans, !!sub);
    } else if (q.type === "number") {
      inputHTML = `<div class="number-fields-grid">` +
        (q.fields || []).map((f, i) => `
          <div class="num-field-card">
            <label class="num-field-label" for="quiz-num-${i}">${esc(f.label)}</label>
            <div class="num-field-input-wrap">
              <input id="quiz-num-${i}" type="text" inputmode="decimal" class="form-input amount-input quiz-num-input" data-num-idx="${i}" value="${esc(ans.values?.[i] ?? "")}" placeholder="数値を入力" ${sub ? "disabled" : ""} />
              <span class="num-unit">${esc(f.unit || "")}</span>
            </div>
          </div>`).join("") + `</div>`;
    }

    let resultHTML = "";
    if (sub) {
      const bannerCls = sub.isCorrect ? (sub.lowConfidence ? "caution" : "correct") : "wrong";
      const headline = sub.isCorrect
        ? (sub.lowConfidence ? "△ 正解（自信なしのため復習ボックスへ登録しました）" : "⭕ 正解！お見事です")
        : "✕ 不正解（スマート復習ボックスに登録しました）";
      const statusPill = sub.newStatus === "mastered"
        ? `<span class="pill success">マスター済み 🎉</span>`
        : sub.newStatus === "review1"
          ? `<span class="pill warning">定着確認待ち（あと1回正解でマスター）</span>`
          : `<span class="pill danger">要復習（Lv.0）</span>`;

      let answerReveal = "";
      if (q.type === "journal") {
        answerReveal = renderDiagram({
          type: "journal_example",
          caption: "正解の仕訳",
          debit: q.debit.map((e) => ({ account: e.account, amount: e.amount, cat: "asset", badge: "" })),
          credit: q.credit.map((e) => ({ account: e.account, amount: e.amount, cat: "revenue", badge: "" }))
        });
      } else if (q.type === "multi_choice") {
        const correctLabels = (q.answerIndices || []).map((idx) => q.options[idx]).filter(Boolean);
        answerReveal = `<div class="explanation-box"><strong>正解の組み合わせ：</strong>${correctLabels.map((lbl) => `<span class="pill success" style="margin-right:4px;">${esc(lbl)}</span>`).join("")}</div>`;
      } else if (q.type === "number") {
        answerReveal = `<div class="explanation-box"><strong>正解：</strong>${(q.fields || []).map((f) => `${esc(f.label)} ＝ <strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong>`).join(" ／ ")}</div>`;
      }

      resultHTML = `
        <div class="result-banner ${bannerCls}">
          <div class="result-head"><span>${headline}</span>${statusPill}</div>
          ${answerReveal}
          <div class="explanation-box"><strong>解説：</strong>${renderTextWithGlossary(q.explanation)}</div>
          ${q.commonMistake ? `<div class="mistake-callout">⚠️ <strong>よくある間違い：</strong>${renderTextWithGlossary(q.commonMistake)}</div>` : ""}
          ${renderPrereqButtons(q.prerequisiteLessons)}
        </div>`;
    }

    return `
      <div class="quiz-shell">
        <div class="quiz-topbar">
          <div>
            <button type="button" class="btn btn-ghost btn-sm" id="exit-quiz-btn">← 一覧へ戻る</button>
            <div style="font-size:15px;font-weight:800;margin-top:4px;">${esc(s.title)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-open-scratchpad="1">✏️ 計算メモ</button>
            <span class="pill primary">第 ${s.index + 1} 問 / ${s.questions.length} 問</span>
          </div>
        </div>

        <article class="question-card">
          <div class="q-meta">
            <span class="pill ${q.level === 1 ? "asset" : "liability"}">${q.level === 1 ? "Lv.1 感覚クイズ" : "Lv.2 CBT実践"}</span>
            ${(q.tags || []).map((t) => `<span class="pill concept">${esc(t)}</span>`).join("")}
            ${s.shuffle && q.hasShuffle ? `<span class="pill success">🔀 数字シャッフル中</span>` : ""}
          </div>
          <p class="q-prompt">${esc(q.question).replace(/\n/g, "<br/>")}</p>
          ${inputHTML}
          <div class="confidence-bar">
            <label class="checkbox-label">
              <input type="checkbox" id="quiz-low-conf" ${ans.lowConfidence ? "checked" : ""} ${sub ? "disabled" : ""} />
              <span>自信なし（正解しても復習リストに残す）</span>
            </label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${!sub
                ? `<button type="button" class="btn btn-primary" id="submit-quiz-answer-btn">解答して採点する</button>`
                : !isLast
                  ? `<button type="button" class="btn btn-primary" id="next-quiz-q-btn">次の問題へ →</button>`
                  : `<button type="button" class="btn btn-success" id="finish-quiz-session-btn">✓ 完了して戻る</button>`
              }
            </div>
          </div>
          ${resultHTML}
        </article>
      </div>
    `;
  }

  /* ================= SMART REVIEW VIEW ================= */
  function renderReviewView() {
    const allWithProgress = App.questions
      .map((q) => ({ q, p: state.progress[q.id] }))
      .filter((x) => x.p);

    const r0Count = allWithProgress.filter((x) => x.p.status === "review0").length;
    const r1Count = allWithProgress.filter((x) => x.p.status === "review1").length;
    const pendingCount = r0Count + r1Count;
    const masteredCount = allWithProgress.filter((x) => x.p.status === "mastered").length;

    const items = allWithProgress.filter((x) => {
      if (reviewFilter === "pending") return x.p.status === "review0" || x.p.status === "review1";
      return x.p.status === reviewFilter;
    });

    const statusOrder = { review0: 0, review1: 1, mastered: 2 };
    items.sort((a, b) => statusOrder[a.p.status] - statusOrder[b.p.status]);

    const actionableIds = items.filter((x) => x.p.status !== "mastered" && isLessonUnlocked(x.q.lessonId)).map((x) => x.q.id);
    const listHtml = items.length
      ? items.map(({ q, p }) => {
          const preview = resolveQuestion(q, false);
          const pill = p.status === "mastered"
            ? `<span class="pill success">マスター卒業</span>`
            : p.status === "review1"
              ? `<span class="pill warning">定着確認・あと1回</span>`
              : `<span class="pill danger">要復習</span>`;
          return `
            <div class="review-item">
              <div class="review-item-main">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  ${pill}
                  <span class="lesson-id-badge">${esc(q.lessonId)}</span>
                  ${p.lastConfidence === "low" ? `<span class="pill warning">自信なし</span>` : ""}
                  <span class="muted-text">挑戦 ${p.attempts}回</span>
                </div>
                <div class="review-item-title">${esc(preview.question.slice(0, 72))}${preview.question.length > 72 ? "…" : ""}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" data-open-lesson-modal="${esc(q.lessonId)}">講義を見る</button>
                <button type="button" class="btn btn-primary btn-sm" data-review-single="${esc(q.id)}">解き直す</button>
              </div>
            </div>`;
        }).join("")
      : (reviewFilter !== "mastered" && masteredCount > 0
          ? `<div class="card" style="text-align:center;padding:36px 20px;">
              <div style="font-size:32px;margin-bottom:8px;">✨</div>
              <h3 class="section-title">現在、復習が必要な問題はありません！</h3>
              <p class="muted-text">一発正解した問題や復習を卒業した問題（${masteredCount}問）は「マスター卒業」タブに記録されています。間違えた問題や「自信なし」にチェックした問題だけがここに入ります。</p>
              <button type="button" class="btn btn-primary" data-go-view="practice">新しい問題に挑戦する</button>
            </div>`
          : `<div class="card" style="text-align:center;padding:36px 20px;">
              <div style="font-size:32px;margin-bottom:8px;">🌱</div>
              <h3 class="section-title">該当する復習データはまだありません</h3>
              <p class="muted-text">テストや特訓道場を解くと、間違えた問題や「自信なし」にチェックした問題が自動でここに入ります。</p>
              <button type="button" class="btn btn-primary" data-go-view="practice">テスト・道場を解いてみる</button>
            </div>`);

    return `
      <div class="review-controls">
        <div class="filter-group">
          ${[
            ["pending", `復習対象（${pendingCount}）`],
            ["review0", `要復習（${r0Count}）`],
            ["review1", `定着確認・あと1回（${r1Count}）`],
            ["mastered", `マスター卒業（${masteredCount}）`]
          ].map(([k, lbl]) => `<button type="button" class="btn-chip ${reviewFilter === k ? "active" : ""}" data-review-filter="${k}">${lbl}</button>`).join("")}
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <label class="toggle-switch">
            <input type="checkbox" id="review-shuffle-toggle" ${reviewShuffle ? "checked" : ""} />
            <span>🔀 数字シャッフル再出題</span>
          </label>
          <button type="button" class="btn btn-primary btn-sm" id="start-all-review-btn" ${actionableIds.length === 0 ? "disabled" : ""}>
            未克服をまとめて復習（${actionableIds.length}問）
          </button>
        </div>
      </div>
      <div class="review-list">${listHtml}</div>
    `;
  }

  /* ================= MOCK EXAM CBT VIEW ================= */
  function getActiveExam() {
    if (!mockSession) return App.mockExams[0];
    return App.mockExams.find((m) => m.id === mockSession.examId) || App.mockExams[0];
  }

  function startMockExam(examId) {
    if (!isMockUnlocked()) {
      openPaywall("60分CBT本番模試（全3回・計300点分）はフル版でご利用いただけます。一度の購入ですべての模試に何度でも挑戦できます。");
      return;
    }
    const exam = App.mockExams.find((m) => m.id === examId) || App.mockExams[0];
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockSession = {
      examId: exam.id,
      activeTab: 0,
      remainingSeconds: exam.durationSeconds,
      paused: false,
      flags: {},
      answers: {},
      submitted: false,
      result: null
    };
    mockTimerInterval = setInterval(() => {
      if (!mockSession || mockSession.paused || mockSession.submitted) return;
      mockSession.remainingSeconds = Math.max(0, mockSession.remainingSeconds - 1);
      const tEl = $("#mock-timer");
      if (tEl) {
        tEl.textContent = formatTime(mockSession.remainingSeconds);
        tEl.classList.toggle("warn", mockSession.remainingSeconds <= 600 && mockSession.remainingSeconds > 300);
        tEl.classList.toggle("danger", mockSession.remainingSeconds <= 300);
      }
      if (mockSession.remainingSeconds === 0) submitMockExam();
    }, 1000);
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function submitMockExam() {
    if (!mockSession || mockSession.submitted) return;
    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockTimerInterval = null;

    const exam = getActiveExam();
    const sectionScores = [];
    let totalScore = 0;

    exam.sections.forEach((sec) => {
      let secScore = 0;
      let secMax = 0;
      sec.items.forEach((it) => {
        const ans = mockSession.answers[it.id] || {};
        if (it.type === "journal") {
          secMax += it.points;
          if (gradeJournal(it, ans)) secScore += it.points;
        } else if (it.type === "multi_choice") {
          secMax += it.points;
          const picked = Array.from(new Set(ans.choiceIndices || [])).sort((a, b) => a - b);
          const expected = Array.from(new Set(it.answerIndices || [])).sort((a, b) => a - b);
          if (expected.length > 0 && picked.length === expected.length && picked.every((v, i) => v === expected[i])) secScore += it.points;
        } else if (it.type === "choice") {
          secMax += it.points;
          if (ans.choiceIndex === it.answerIndex) secScore += it.points;
        } else if (it.type === "number") {
          (it.fields || []).forEach((f, idx) => {
            secMax += it.points;
            const v = parseNumeric(ans.values?.[idx]);
            if (!isNaN(v) && Math.abs(v - f.answer) < 0.0001) secScore += it.points;
          });
        }
      });
      sectionScores.push({ label: sec.tabLabel, score: secScore, max: secMax });
      totalScore += secScore;
    });

    const passed = totalScore >= exam.passingScore;
    mockSession.submitted = true;
    mockSession.result = { totalScore, passed, sectionScores };
    state.mockHistory.push({
      examId: exam.id,
      examTitle: exam.title,
      date: new Date().toISOString(),
      score: totalScore,
      total: exam.totalPoints,
      passed,
      sectionScores
    });
    saveState();
    markStudyToday();
    updateGlobalChrome();
    renderCurrentView();
    if (passed) {
      openCelebrationModal("🎊", "合格ライン突破！", `${totalScore}点 / 100点 おめでとう！`, `${exam.title} で合格基準（70点以上）を達成しました！`, "mock-pass");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderMockView() {
    const unlocked = isMockUnlocked();
    if (!mockSession) {
      const cardsHtml = App.mockExams.map((ex) => {
        const runs = state.mockHistory.filter((h) => h.examId === ex.id || (!h.examId && ex.id === "mock-cbt-01"));
        const best = runs.length ? Math.max(...runs.map((r) => r.score)) : null;
        return `
          <div class="mock-card ${!unlocked ? "locked" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="pill ${unlocked ? "primary" : "pro-lock"}">${unlocked ? esc(ex.themeBadge || "本番形式") : "🔒 PRO"}</span>
              ${best !== null ? `<span class="pill ${best >= ex.passingScore ? "success" : "warning"}">最高 ${best}点（${runs.length}回）</span>` : `<span class="pill concept">未受験</span>`}
            </div>
            <h3>${esc(ex.title)}</h3>
            <p>${esc(ex.summary || "60分・100点満点・70点合格の本番ネット試験準拠セット。")}</p>
            <button type="button" class="btn ${unlocked ? "btn-primary" : "btn-outline"}" data-start-mock="${esc(ex.id)}">
              ${unlocked ? "⏱️ 60分模試を開始する" : "🔒 フル版で解放して受験"}
            </button>
          </div>`;
      }).join("");

      const histHtml = state.mockHistory.length
        ? `<div class="card" style="margin-top:20px;">
            <h3 class="section-title" style="margin-bottom:10px;">過去の模試結果</h3>
            <table class="exam-data-table">
              <thead><tr><th>模試</th><th>受験日時</th><th class="num">得点</th><th>判定</th></tr></thead>
              <tbody>
                ${state.mockHistory.slice().reverse().map((h) => `
                  <tr>
                    <td>${esc(h.examTitle || "第1回 CBT本番模試")}</td>
                    <td>${new Date(h.date).toLocaleString("ja-JP")}</td>
                    <td class="num"><strong>${h.score} / ${h.total}点</strong></td>
                    <td>${h.passed ? `<span class="pill success">合格</span>` : `<span class="pill warning">あと${70 - h.score}点</span>`}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`
        : "";
      return `
        <div class="section-header">
          <div>
            <h2 class="section-title">⏱️ 日商簿記3級 CBT本番模擬試験（全3回・計300点分）</h2>
            <p class="section-sub">すべて本番ネット試験準拠（60分・100点満点・70点合格）。第1回〜第3回で出題論点を幅広くカバーしています。</p>
          </div>
        </div>
        <div class="mock-grid">${cardsHtml}</div>
        ${histHtml}
      `;
    }

    const activeExam = getActiveExam();
    if (mockSession.submitted && mockSession.result) {
      const r = mockSession.result;
      const missedPrereqSet = new Set();
      const details = activeExam.sections.map((sec) => {
        const itemsHtml = sec.items.map((it) => {
          const ans = mockSession.answers[it.id] || {};
          if (it.type === "journal") {
            const ok = gradeJournal(it, ans);
            if (!ok) (it.prerequisiteLessons || []).forEach((id) => missedPrereqSet.add(id));
            return `
              <div class="card card-compact" style="margin-bottom:10px;border-left:4px solid ${ok ? "var(--success)" : "var(--danger)"};">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                  <strong>${esc(it.question)}</strong>
                  <span class="pill ${ok ? "success" : "danger"}">${ok ? `正解 +${it.points}点` : `不正解 0/${it.points}点`}</span>
                </div>
                ${renderDiagram({
                  type: "journal_example",
                  caption: "正解仕訳",
                  debit: it.debit.map((e) => ({ account: e.account, amount: e.amount, cat: "asset" })),
                  credit: it.credit.map((e) => ({ account: e.account, amount: e.amount, cat: "revenue" }))
                })}
                <div class="muted-text">${renderTextWithGlossary(it.explanation)}</div>
                ${renderPrereqButtons(it.prerequisiteLessons)}
                ${!ok && it.prerequisiteLessons?.length ? `<div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" data-add-prereq-review="${esc(it.prerequisiteLessons.join(","))}">＋ この論点の単元問題をスマート復習に追加</button></div>` : ""}
              </div>`;
          }
          if (it.type === "multi_choice") {
            const picked = Array.from(new Set(ans.choiceIndices || [])).sort((a, b) => a - b);
            const expected = Array.from(new Set(it.answerIndices || [])).sort((a, b) => a - b);
            const ok = expected.length > 0 && picked.length === expected.length && picked.every((v, i) => v === expected[i]);
            if (!ok) (it.prerequisiteLessons || []).forEach((id) => missedPrereqSet.add(id));
            return `<div class="card card-compact" style="margin-bottom:10px;border-left:4px solid ${ok ? "var(--success)" : "var(--danger)"};">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                <strong>${esc(it.question)}</strong>
                <span class="pill ${ok ? "success" : "danger"}">${ok ? `正解 +${it.points}点` : `不正解 0/${it.points}点`}</span>
              </div>
              <div style="margin-bottom:6px;"><strong>正解：</strong>${expected.map((i) => `<span class="pill success" style="margin-right:4px;">${esc(it.options[i])}</span>`).join("")}</div>
              <div class="muted-text">${renderTextWithGlossary(it.explanation)}</div>
              ${renderPrereqButtons(it.prerequisiteLessons)}
            </div>`;
          }
          let anyWrong = false;
          const fieldRows = (it.fields || []).map((f, idx) => {
            const v = parseNumeric(ans.values?.[idx]);
            const ok = !isNaN(v) && Math.abs(v - f.answer) < 0.0001;
            if (!ok) anyWrong = true;
            return `<tr>
              <td>${esc(f.label)}</td>
              <td class="num">${isNaN(v) ? "未入力" : `${fmtNum(v)}${esc(f.unit || "")}`}</td>
              <td class="num"><strong>${fmtNum(f.answer)}${esc(f.unit || "")}</strong></td>
              <td>${ok ? `<span class="pill success">+${it.points}点</span>` : `<span class="pill danger">0点</span>`}</td>
            </tr>`;
          }).join("");
          if (anyWrong) (it.prerequisiteLessons || []).forEach((id) => missedPrereqSet.add(id));
          return `
            <div class="card card-compact" style="margin-bottom:10px;">
              <strong>${esc(it.question).replace(/\n/g, "<br/>")}</strong>
              <table class="exam-data-table">
                <thead><tr><th>項目</th><th class="num">あなたの解答</th><th class="num">正解</th><th>判定</th></tr></thead>
                <tbody>${fieldRows}</tbody>
              </table>
              <div class="muted-text">${renderTextWithGlossary(it.explanation)}</div>
              ${renderPrereqButtons(it.prerequisiteLessons)}
              ${anyWrong && it.prerequisiteLessons?.length ? `<div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" data-add-prereq-review="${esc(it.prerequisiteLessons.join(","))}">＋ この論点の単元問題をスマート復習に追加</button></div>` : ""}
            </div>`;
        }).join("");
        return `<section style="margin-bottom:20px;"><h3 class="section-title" style="margin-bottom:10px;">${esc(sec.title)}</h3>${itemsHtml}</section>`;
      }).join("");

      const missedLessonsList = Array.from(missedPrereqSet);
      return `
        <div class="exam-score-hero ${r.passed ? "pass" : "fail"}">
          <div style="font-size:13px;font-weight:700;opacity:0.85;margin-bottom:4px;">${esc(activeExam.title)}</div>
          <div style="font-size:14px;font-weight:800;margin-bottom:6px;">${r.passed ? "🎉 合格ライン突破！" : "💪 もう一歩！間違えた単元を復習しよう"}</div>
          <div class="exam-score-big">${r.totalScore}<span style="font-size:20px;"> / 100点</span></div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
            ${r.sectionScores.map((s) => `<span class="pill concept">${esc(s.label)}: ${s.score}/${s.max}点</span>`).join("")}
          </div>
          <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            ${missedLessonsList.length ? `<button type="button" class="btn btn-success" data-add-prereq-review="${esc(missedLessonsList.join(","))}">🔁 間違えた論点をスマート復習に一括追加（${missedLessonsList.length}単元）</button>` : ""}
            <button type="button" class="btn btn-primary" data-start-mock="${esc(activeExam.id)}">もう一度受験する</button>
            <button type="button" class="btn btn-outline" id="exit-mock-btn">模試一覧へ戻る</button>
          </div>
        </div>
        ${details}
      `;
    }

    const sec = activeExam.sections[mockSession.activeTab];
    const tabs = activeExam.sections.map((s, i) => `
      <button type="button" class="exam-tab ${i === mockSession.activeTab ? "active" : ""} ${mockSession.flags[s.id] ? "flagged" : ""}" data-mock-tab="${i}">
        ${esc(s.tabLabel)}
      </button>`).join("");

    const itemsHtml = sec.items.map((it) => {
      const ans = mockSession.answers[it.id] || {};
      let body = "";
      if (it.type === "journal") {
        body = renderJournalInputHTML(`mock-${it.id}`, it, ans, false);
      } else if (it.type === "multi_choice") {
        const picked = new Set(ans.choiceIndices || []);
        body = `<p class="muted-text" style="margin:0 0 8px;font-weight:700;">※当てはまるものをすべて選択</p><div class="choice-list">` +
          it.options.map((opt, i) => `<button type="button" class="choice-btn ${picked.has(i) ? "multi-selected" : ""}" data-mock-multi-item="${esc(it.id)}" data-mock-multi-idx="${i}">
            <span class="choice-key">${picked.has(i) ? "✓" : (i + 1)}</span>
            <span>${esc(opt)}</span>
          </button>`).join("") + `</div>`;
      } else if (it.type === "choice") {
        body = `<div class="choice-list">` +
          it.options.map((opt, i) => `<button type="button" class="choice-btn ${ans.choiceIndex === i ? "selected" : ""}" data-mock-choice-item="${esc(it.id)}" data-mock-choice-idx="${i}">
            <span class="choice-key">${i + 1}</span>
            <span>${esc(opt)}</span>
          </button>`).join("") + `</div>`;
      } else {
        body = `<div class="number-fields-grid">` +
          (it.fields || []).map((f, idx) => `
            <div class="num-field-card">
              <label class="num-field-label" for="mock-${esc(it.id)}-${idx}">${esc(f.label)}</label>
              <div class="num-field-input-wrap">
                <input id="mock-${esc(it.id)}-${idx}" type="text" inputmode="decimal" class="form-input amount-input mock-num-input" data-item-id="${esc(it.id)}" data-num-idx="${idx}" value="${esc(ans.values?.[idx] ?? "")}" placeholder="金額・数値" />
                <span class="num-unit">${esc(f.unit || "")}</span>
              </div>
            </div>`).join("") + `</div>`;
      }
      return `
        <article class="question-card" style="margin-bottom:14px;">
          <p class="q-prompt">${esc(it.question).replace(/\n/g, "<br/>")}</p>
          ${body}
        </article>`;
    }).join("");

    return `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <span class="timer-display" id="mock-timer">${formatTime(mockSession.remainingSeconds)}</span>
          <button type="button" class="btn btn-outline btn-sm" id="toggle-mock-pause-btn">${mockSession.paused ? "▶ 再開" : "⏸ 一時停止"}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="toggle-mock-flag-btn">${mockSession.flags[sec.id] ? "🚩 見直しフラグ解除" : "🏳 この大問にフラグ"}</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" data-open-scratchpad="1">✏️ 計算メモ</button>
          <button type="button" class="btn btn-success btn-sm" id="submit-mock-btn">採点して提出する</button>
        </div>
      </div>
      <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">受験中：${esc(activeExam.title)}</div>
      <div class="exam-tabs">${tabs}</div>
      <div class="card" style="margin-bottom:14px;">
        <h2 class="section-title">${esc(sec.title)}</h2>
        <p class="section-sub">${esc(sec.intro || sec.desc || "問題文を読んで解答してください。")}</p>
        ${sec.referenceHtml || ""}
      </div>
      ${itemsHtml}
    `;
  }

  /* ================= AUXILIARY PANELS ================= */
  function renderFiveElemList(query = "") {
    const q = query.trim();
    const entries = Object.entries(App.glossary).filter(([term, data]) => {
      if (!q) return true;
      return term.includes(q) || data.short.includes(q) || data.badge.includes(q);
    });
    $("#elem-account-list").innerHTML = entries
      .map(
        ([term, data]) => `
        <div class="elem-acc-card">
          <div class="elem-acc-top">
            <strong>${esc(term)}</strong>
            <span class="pill ${esc(data.category)}">${esc(data.badge)}</span>
          </div>
          <div class="elem-acc-short">${esc(data.short)}</div>
        </div>`
      )
      .join("") || `<p class="muted-text">該当する科目が見つかりません。</p>`;
  }

  function openGlossaryPopover(term, anchorEl) {
    const data = App.glossary[term];
    if (!data) return;
    const pop = $("#glossary-popover");
    $("#glossary-pop-term").textContent = term;
    const badge = $("#glossary-pop-badge");
    badge.textContent = data.badge;
    badge.className = `glossary-badge pill ${data.category}`;
    $("#glossary-pop-short").textContent = data.short;
    $("#glossary-pop-detail").textContent = data.detail;
    pop.hidden = false;
    const rect = anchorEl.getBoundingClientRect();
    const top = Math.min(window.innerHeight - 210, Math.max(12, rect.bottom + 8));
    const left = Math.min(window.innerWidth - 332, Math.max(12, rect.left));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
  }

  function openLessonModal(lessonId) {
    if (!isLessonUnlocked(lessonId)) {
      openPaywall(`単元「${lessonId}」の講義スライドはフル版でご利用いただけます。`);
      return;
    }
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    $("#lesson-modal-title").textContent = `${lesson.id} ${lesson.title}`;
    $("#lesson-modal-body").innerHTML = lesson.slides
      .map(
        (s, i) => `
        <div class="slide-card" style="margin-bottom:14px;">
          <div class="slide-step-label">STEP ${i + 1} / ${lesson.slides.length}</div>
          <h3 class="slide-title" style="font-size:17px;">${esc(s.title)}</h3>
          ${renderDiagram(s.diagram)}
          <div class="slide-body" style="font-size:14px;">${renderTextWithGlossary(s.body)}</div>
          <div class="slide-keypoint">💡 ${renderTextWithGlossary(s.keyPoint)}</div>
        </div>`
      )
      .join("");
    $("#lesson-modal").hidden = false;
  }

  /* ================= CALCULATOR ================= */
  function updateCalcUI() {
    $("#calc-history").textContent = calcExpr || "\u00a0";
    $("#calc-display").textContent = calcDisplay;
  }

  function handleCalcKey(k) {
    if (k === "C") {
      calcExpr = "";
      calcDisplay = "0";
      calcJustEvaluated = false;
    } else if (k === "BS") {
      if (calcJustEvaluated) {
        calcDisplay = "0";
        calcJustEvaluated = false;
      } else {
        calcDisplay = calcDisplay.length > 1 ? calcDisplay.slice(0, -1) : "0";
      }
    } else if (["+", "-", "*", "/"].includes(k)) {
      calcExpr = `${calcDisplay} ${k} `;
      calcJustEvaluated = true;
    } else if (k === "%") {
      const num = parseFloat(calcDisplay);
      if (!isNaN(num)) calcDisplay = String(Number((num / 100).toPrecision(12)));
    } else if (k === "=") {
      if (!calcExpr) return;
      const full = calcExpr + calcDisplay;
      try {
        if (!/^[\d+\-*/.\s()]+$/.test(full)) return;
        const result = Function(`"use strict"; return (${full});`)();
        if (isFinite(result)) {
          calcExpr = `${full} =`;
          calcDisplay = String(Number(result.toPrecision(12)));
        } else {
          calcDisplay = "エラー";
        }
      } catch (e) {
        calcDisplay = "エラー";
      }
      calcJustEvaluated = true;
    } else {
      if (calcJustEvaluated || calcDisplay === "エラー") {
        calcDisplay = k === "." ? "0." : (k === "00" || k === "000" ? "0" : k);
        calcJustEvaluated = false;
      } else {
        if (k === "." && calcDisplay.includes(".")) return;
        if (calcDisplay === "0" && k !== ".") calcDisplay = k === "00" || k === "000" ? "0" : k;
        else calcDisplay += k;
      }
    }
    updateCalcUI();
  }

  /* ================= EVENTS ================= */
  function syncJournalStateFromInput(el) {
    const prefix = el.dataset.prefix;
    const side = el.dataset.side;
    const idx = Number(el.dataset.idx);
    let targetObj = null;
    if (prefix === "quiz-j" && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || { debit: [], credit: [] };
      targetObj = quizSession.answers[q.id];
    } else if (prefix.startsWith("mock-") && mockSession) {
      const itemId = prefix.slice(5);
      mockSession.answers[itemId] = mockSession.answers[itemId] || { debit: [], credit: [] };
      targetObj = mockSession.answers[itemId];
    }
    if (!targetObj) return;
    targetObj[side] = targetObj[side] || [];
    targetObj[side][idx] = targetObj[side][idx] || { account: "", amount: "" };
    if (el.classList.contains("ji-acc")) targetObj[side][idx].account = el.value;
    else targetObj[side][idx].amount = el.value;

    const dSum = (targetObj.debit || []).reduce((s, r) => s + (parseNumeric(r?.amount) || 0), 0);
    const cSum = (targetObj.credit || []).reduce((s, r) => s + (parseNumeric(r?.amount) || 0), 0);
    const dEl = document.getElementById(`${prefix}-debit-sum`);
    const cEl = document.getElementById(`${prefix}-credit-sum`);
    const bEl = document.getElementById(`${prefix}-balance`);
    if (dEl) dEl.textContent = `${fmtNum(dSum)}円`;
    if (cEl) cEl.textContent = `${fmtNum(cSum)}円`;
    if (bEl) {
      const ok = dSum > 0 && dSum === cSum;
      bEl.className = `balance-indicator ${ok ? "ok" : "ng"}`;
      bEl.textContent = ok
        ? "✓ 貸借一致しています"
        : dSum === 0 && cSum === 0
          ? "勘定科目と金額を入力してください"
          : `⚠ 差額があります（${fmtNum(Math.abs(dSum - cSum))}円）`;
    }
  }

  document.addEventListener("focusin", (e) => {
    if (e.target.matches(".amount-input")) lastFocusedAmountInput = e.target;
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches(".ji-amt")) syncJournalStateFromInput(t);
    else if (t.matches(".quiz-num-input") && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || { values: [] };
      quizSession.answers[q.id].values = quizSession.answers[q.id].values || [];
      quizSession.answers[q.id].values[Number(t.dataset.numIdx)] = t.value;
    } else if (t.matches(".mock-num-input") && mockSession) {
      const id = t.dataset.itemId;
      mockSession.answers[id] = mockSession.answers[id] || { values: [] };
      mockSession.answers[id].values = mockSession.answers[id].values || [];
      mockSession.answers[id].values[Number(t.dataset.numIdx)] = t.value;
    } else if (t.id === "elem-search-input") {
      renderFiveElemList(t.value);
    } else if (t.id === "memo-textarea") {
      state.memo = t.value;
      saveState();
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches(".ji-acc")) syncJournalStateFromInput(t);
    else if (t.id === "quiz-low-conf" && quizSession) {
      const q = quizSession.questions[quizSession.index];
      quizSession.answers[q.id] = quizSession.answers[q.id] || {};
      quizSession.answers[q.id].lowConfidence = t.checked;
    } else if (t.id === "review-shuffle-toggle") {
      reviewShuffle = t.checked;
      showToast(reviewShuffle ? "数字シャッフルをONにしました" : "数字シャッフルをOFFにしました");
    } else if (t.id === "exam-date-input") {
      state.examDate = t.value || "";
      saveState();
      renderCurrentView();
      if (state.examDate) showToast(`目標試験日を ${state.examDate} に設定しました`);
    } else if (t.id === "import-data-input" && t.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          state = migrateProgressState(Object.assign(defaultState(), imported));
          saveState();
          $("#memo-textarea").value = state.memo || "";
          updateGlobalChrome();
          renderCurrentView();
          const msg = $("#data-status-msg");
          msg.textContent = "✓ 学習データを復元しました。";
          msg.hidden = false;
        } catch (err) {
          const msg = $("#data-status-msg");
          msg.textContent = "✕ JSONファイルの読み込みに失敗しました。";
          msg.hidden = false;
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  document.addEventListener("focusout", (e) => {
    const t = e.target;
    if (t.matches(".amount-input") && t.value.trim() !== "") {
      const num = parseNumeric(t.value);
      if (!isNaN(num)) {
        t.value = num.toLocaleString("ja-JP");
        if (t.matches(".ji-amt")) syncJournalStateFromInput(t);
      }
    }
  });

  document.addEventListener("click", (e) => {
    const pop = $("#glossary-popover");
    if (!pop.hidden && !e.target.closest("#glossary-popover") && !e.target.closest(".glossary-term")) {
      pop.hidden = true;
    }

    const gTerm = e.target.closest(".glossary-term");
    if (gTerm) {
      openGlossaryPopover(gTerm.dataset.term, gTerm);
      return;
    }

    const scratchBtn = e.target.closest("[data-open-scratchpad]");
    if (scratchBtn) {
      if (window.BokiHandwriting) window.BokiHandwriting.toggle();
      return;
    }

    const tutoTab = e.target.closest("[data-tuto-step]");
    if (tutoTab) {
      tutoStep = Number(tutoTab.dataset.tutoStep);
      renderTutorialSlide();
      return;
    }

    const legalBtn = e.target.closest("[data-open-legal]");
    if (legalBtn) {
      openLegalModal(legalBtn.dataset.openLegal);
      return;
    }

    const navBtn = e.target.closest("[data-view]");
    if (navBtn) {
      if (navBtn.dataset.view === "practice") quizSession = null;
      navigate(navBtn.dataset.view);
      return;
    }

    const goView = e.target.closest("[data-go-view]");
    if (goView) {
      navigate(goView.dataset.goView);
      return;
    }

    const openStage = e.target.closest("[data-open-stage]");
    if (openStage) {
      const sid = Number(openStage.dataset.openStage);
      if (sid === 6) navigate("mock");
      else navigate("learn", { stage: sid });
      return;
    }

    const learnTab = e.target.closest("[data-learn-tab]");
    if (learnTab) {
      learnFilterStage = learnTab.dataset.learnTab;
      renderCurrentView();
      return;
    }

    const startLesson = e.target.closest("[data-start-lesson]");
    if (startLesson) {
      navigate("learn", { lessonId: startLesson.dataset.startLesson });
      return;
    }

    const slideDot = e.target.closest("[data-slide-idx]");
    if (slideDot) {
      activeSlideIndex = Number(slideDot.dataset.slideIdx);
      renderCurrentView();
      return;
    }

    const startQuiz = e.target.closest("[data-start-unit-quiz]");
    if (startQuiz) {
      startUnitQuiz(startQuiz.dataset.startUnitQuiz, false);
      return;
    }

    const startQuizShuf = e.target.closest("[data-start-unit-shuffle]");
    if (startQuizShuf) {
      startUnitQuiz(startQuizShuf.dataset.startUnitShuffle, true, false);
      return;
    }

    const startQuizLv2 = e.target.closest("[data-start-unit-lv2]");
    if (startQuizLv2) {
      startUnitQuiz(startQuizLv2.dataset.startUnitLv2, false, true);
      return;
    }

    const practiceTab = e.target.closest("[data-practice-tab]");
    if (practiceTab) {
      practiceFilterStage = practiceTab.dataset.practiceTab;
      renderCurrentView();
      return;
    }

    const dojoCountBtn = e.target.closest("[data-dojo-count]");
    if (dojoCountBtn) {
      dojoCount = Number(dojoCountBtn.dataset.dojoCount);
      renderCurrentView();
      return;
    }

    const addPrereqBtn = e.target.closest("[data-add-prereq-review]");
    if (addPrereqBtn) {
      const ids = addPrereqBtn.dataset.addPrereqReview.split(",").filter(Boolean);
      const count = addLessonsToReview(ids);
      showToast(count > 0 ? `🔁 スマート復習ボックスに ${count}問 追加しました！` : "すでに対象の問題は要復習に入っています");
      return;
    }

    const startMockBtn = e.target.closest("[data-start-mock]");
    if (startMockBtn) {
      startMockExam(startMockBtn.dataset.startMock);
      return;
    }

    const dojoBtn = e.target.closest("[data-start-dojo]");
    if (dojoBtn) {
      startDojo(dojoBtn.dataset.startDojo);
      return;
    }

    const modalLessonBtn = e.target.closest("[data-open-lesson-modal]");
    if (modalLessonBtn) {
      openLessonModal(modalLessonBtn.dataset.openLessonModal);
      return;
    }

    const multiChoiceBtn = e.target.closest("[data-toggle-multi-choice]");
    if (multiChoiceBtn && quizSession) {
      const q = quizSession.questions[quizSession.index];
      if (quizSession.submitted[q.id]) return;
      const idx = Number(multiChoiceBtn.dataset.toggleMultiChoice);
      quizSession.answers[q.id] = quizSession.answers[q.id] || {};
      const cur = new Set(quizSession.answers[q.id].choiceIndices || []);
      if (cur.has(idx)) cur.delete(idx); else cur.add(idx);
      quizSession.answers[q.id].choiceIndices = Array.from(cur).sort((a, b) => a - b);
      renderCurrentView();
      return;
    }

    const mockMultiBtn = e.target.closest("[data-mock-multi-item]");
    if (mockMultiBtn && mockSession) {
      const iid = mockMultiBtn.dataset.mockMultiItem;
      const idx = Number(mockMultiBtn.dataset.mockMultiIdx);
      mockSession.answers[iid] = mockSession.answers[iid] || {};
      const cur = new Set(mockSession.answers[iid].choiceIndices || []);
      if (cur.has(idx)) cur.delete(idx); else cur.add(idx);
      mockSession.answers[iid].choiceIndices = Array.from(cur).sort((a, b) => a - b);
      renderCurrentView();
      return;
    }

    const mockChoiceBtn = e.target.closest("[data-mock-choice-item]");
    if (mockChoiceBtn && mockSession) {
      const iid = mockChoiceBtn.dataset.mockChoiceItem;
      mockSession.answers[iid] = mockSession.answers[iid] || {};
      mockSession.answers[iid].choiceIndex = Number(mockChoiceBtn.dataset.mockChoiceIdx);
      renderCurrentView();
      return;
    }

    const choiceBtn = e.target.closest("[data-select-choice]");
    if (choiceBtn && quizSession) {
      const q = quizSession.questions[quizSession.index];
      if (quizSession.submitted[q.id]) return;
      quizSession.answers[q.id] = quizSession.answers[q.id] || {};
      quizSession.answers[q.id].choiceIndex = Number(choiceBtn.dataset.selectChoice);
      renderCurrentView();
      return;
    }

    const revFilter = e.target.closest("[data-review-filter]");
    if (revFilter) {
      reviewFilter = revFilter.dataset.reviewFilter;
      renderCurrentView();
      return;
    }

    const revSingle = e.target.closest("[data-review-single]");
    if (revSingle) {
      startReviewSession([revSingle.dataset.reviewSingle]);
      return;
    }

    const mockTab = e.target.closest("[data-mock-tab]");
    if (mockTab && mockSession) {
      mockSession.activeTab = Number(mockTab.dataset.mockTab);
      renderCurrentView();
      return;
    }

    const calcBtn = e.target.closest("[data-calc]");
    if (calcBtn) {
      handleCalcKey(calcBtn.dataset.calc);
      return;
    }

    const tplBtn = e.target.closest("[data-memo-tpl]");
    if (tplBtn) {
      const ta = $("#memo-textarea");
      const tpls = {
        t_account: "\n[勘定名]\n----------｜----------\n          ｜          \n          ｜          \n",
        worksheet: "\n[決算整理メモ]\nし・くり・くり・し:\n貸倒引当金(差額):\n減価償却費(定額):\n経過勘定(月割):\n",
        inventory: "\n[商品有高帳・単価計算]\n受入:   個 × @    = \n払出:   個 × @    = \n残高:   個 × @    = \n"
      };
      ta.value += tpls[tplBtn.dataset.memoTpl] || "";
      state.memo = ta.value;
      saveState();
      ta.focus();
      return;
    }

    const idTarget = e.target.closest("button[id], #five-elem-backdrop");
    switch (idTarget ? idTarget.id : "") {
      case "start-flash-drill-btn":
        startFlashDrill();
        break;
      case "tuto-prev-btn":
        tutoStep = Math.max(0, tutoStep - 1);
        renderTutorialSlide();
        break;
      case "tuto-next-btn":
        tutoStep = Math.min(4, tutoStep + 1);
        renderTutorialSlide();
        break;
      case "tuto-demo-transfer-btn":
        tutoDemoTransferred = true;
        renderTutorialSlide();
        break;
      case "tuto-try-five-elem-btn":
        closeTutorialModal();
        $("#five-elem-drawer").hidden = false;
        $("#five-elem-backdrop").hidden = false;
        renderFiveElemList($("#elem-search-input").value);
        break;
      case "tuto-try-draw-btn":
        closeTutorialModal();
        if (window.BokiHandwriting) window.BokiHandwriting.open("draw");
        showToast("方眼シートに指やペンで書いてみましょう！上の画面もそのまま操作できます");
        break;
      case "tuto-try-calc-btn":
        closeTutorialModal();
        $("#calc-panel").hidden = false;
        $("#toggle-calc-btn").classList.add("active");
        break;
      case "tuto-start-1-1-btn":
        closeTutorialModal();
        navigate("learn", { lessonId: "1-1" });
        break;
      case "data-open-tutorial-btn":
        $("#data-modal").hidden = true;
        openTutorialModal(0);
        break;
      case "toggle-draw-btn":
        if (window.BokiHandwriting) window.BokiHandwriting.toggle();
        break;
      case "sidebar-pro-btn":
      case "hero-open-paywall-btn":
      case "data-open-paywall-btn":
        if (!isPro()) openPaywall();
        break;
      case "close-paywall-btn":
        $("#paywall-modal").hidden = true;
        break;
      case "buy-pro-btn": {
        if (!Store) break;
        const btn = $("#buy-pro-btn");
        const stMsg = $("#paywall-status-msg");
        btn.disabled = true;
        Store.purchasePro().then((res) => {
          btn.disabled = false;
          if (res.ok) {
            $("#paywall-modal").hidden = true;
            updateGlobalChrome();
            renderCurrentView();
            openCelebrationModal(
              "👑",
              res.sandbox ? "プレビュー解放完了" : "ご購入ありがとうございます！",
              "フル版がすべて解放されました",
              res.sandbox
                ? "ブラウザ確認用プレビューとして、全30単元・180問・特訓道場6種・CBT模試3回分が解放されました（課金は発生していません）。"
                : "全30単元・180問・特訓道場6種・CBT模試3回分をずっとお使いいただけます！"
            );
          } else {
            stMsg.textContent = res.message || "購入処理を完了できませんでした。";
            stMsg.hidden = false;
          }
        });
        break;
      }
      case "restore-pro-btn":
      case "data-restore-btn": {
        if (!Store) break;
        Store.restorePurchases().then((res) => {
          showToast(res.message || (res.ok ? "購入を復元しました" : "復元できる履歴がありません"));
          if (res.ok) {
            $("#paywall-modal").hidden = true;
            updateGlobalChrome();
            renderCurrentView();
          }
        });
        break;
      }
      case "sandbox-reset-pro-btn":
        if (Store && Store.resetSandboxPro()) {
          updateGlobalChrome();
          renderCurrentView();
          showToast("無料お試し版の状態に戻しました（テスト用）");
        }
        break;
      case "close-legal-modal-btn":
        $("#legal-modal").hidden = true;
        break;
      case "back-to-learn-list-btn":
        activeLessonId = null;
        renderCurrentView();
        break;
      case "prev-slide-btn":
        activeSlideIndex = Math.max(0, activeSlideIndex - 1);
        renderCurrentView();
        break;
      case "next-slide-btn":
        activeSlideIndex++;
        renderCurrentView();
        break;
      case "finish-lesson-btn":
        if (activeLessonId) {
          const doneId = activeLessonId;
          state.completedLessons[doneId] = true;
          markStudyToday();
          saveState();
          updateGlobalChrome();
          showToast(`✓ 単元 ${doneId} を完了しました！`);
          startUnitQuiz(doneId, false);
          checkAndTriggerStageCelebration(doneId);
        }
        break;
      case "exit-quiz-btn":
      case "finish-quiz-session-btn": {
        const backMode = quizSession?.mode;
        quizSession = null;
        if (backMode === "review") navigate("review");
        else renderCurrentView();
        break;
      }
      case "submit-quiz-answer-btn": {
        if (!quizSession) break;
        const q = quizSession.questions[quizSession.index];
        const ans = quizSession.answers[q.id] || {};
        let isCorrect = false;
        if (q.type === "choice") isCorrect = ans.choiceIndex === q.answerIndex;
        else if (q.type === "multi_choice") {
          const picked = Array.from(new Set(ans.choiceIndices || [])).sort((a, b) => a - b);
          const expected = Array.from(new Set(q.answerIndices || [])).sort((a, b) => a - b);
          isCorrect = expected.length > 0 && picked.length === expected.length && picked.every((v, i) => v === expected[i]);
        } else if (q.type === "journal") isCorrect = gradeJournal(q, ans);
        else if (q.type === "number") isCorrect = gradeNumber(q, ans);
        const lowConf = !!ans.lowConfidence;
        const updated = quizSession.mode === "flash"
          ? { status: isCorrect ? "mastered" : "review0" }
          : recordProgress(q.id, isCorrect, lowConf);
        quizSession.submitted[q.id] = { isCorrect, lowConfidence: lowConf, newStatus: updated.status };
        renderCurrentView();
        break;
      }
      case "next-quiz-q-btn":
        if (quizSession) {
          quizSession.index++;
          renderCurrentView();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        break;
      case "start-all-review-btn": {
        const ids = App.questions
          .filter((q) => {
            const p = state.progress[q.id];
            if (!p || p.status === "mastered" || !isLessonUnlocked(q.lessonId)) return false;
            return reviewFilter === "pending" || reviewFilter === "all" || p.status === reviewFilter;
          })
          .map((q) => q.id);
        startReviewSession(ids);
        break;
      }
      case "exit-mock-btn":
        if (mockTimerInterval) clearInterval(mockTimerInterval);
        mockSession = null;
        renderCurrentView();
        break;
      case "toggle-mock-pause-btn":
        if (mockSession) {
          mockSession.paused = !mockSession.paused;
          renderCurrentView();
        }
        break;
      case "toggle-mock-flag-btn":
        if (mockSession) {
          const sid = getActiveExam().sections[mockSession.activeTab].id;
          mockSession.flags[sid] = !mockSession.flags[sid];
          renderCurrentView();
        }
        break;
      case "submit-mock-btn":
        submitMockExam();
        break;
      case "toggle-five-elem-btn": {
        const dr = $("#five-elem-drawer");
        const bd = $("#five-elem-backdrop");
        const open = dr.hidden;
        dr.hidden = !open;
        bd.hidden = !open;
        if (open) renderFiveElemList($("#elem-search-input").value);
        break;
      }
      case "close-five-elem-btn":
      case "five-elem-backdrop":
        $("#five-elem-drawer").hidden = true;
        $("#five-elem-backdrop").hidden = true;
        break;
      case "toggle-calc-btn": {
        const p = $("#calc-panel");
        p.hidden = !p.hidden;
        idTarget.classList.toggle("active", !p.hidden);
        break;
      }
      case "close-calc-btn":
        $("#calc-panel").hidden = true;
        $("#toggle-calc-btn").classList.remove("active");
        break;
      case "calc-insert-btn":
        if (lastFocusedAmountInput && !lastFocusedAmountInput.disabled && calcDisplay !== "エラー") {
          const n = parseNumeric(calcDisplay);
          if (!isNaN(n)) {
            lastFocusedAmountInput.value = n.toLocaleString("ja-JP");
            lastFocusedAmountInput.dispatchEvent(new Event("input", { bubbles: true }));
            showToast(`金額欄へ ${n.toLocaleString("ja-JP")} を転記しました`);
          }
        } else {
          showToast("先に金額の入力欄をクリックしてください");
        }
        break;

      case "clear-memo-btn":
        $("#memo-textarea").value = "";
        state.memo = "";
        saveState();
        break;
      case "toggle-theme-btn":
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        updateGlobalChrome();
        break;
      case "close-glossary-btn":
        $("#glossary-popover").hidden = true;
        break;
      case "close-lesson-modal-btn":
        $("#lesson-modal").hidden = true;
        break;
      case "open-data-modal-btn":
      case "topbar-data-modal-btn":
        $("#data-status-msg").hidden = true;
        updateGlobalChrome();
        $("#data-modal").hidden = false;
        break;
      case "open-welcome-btn":
        openTutorialModal(0);
        break;
      case "close-welcome-modal-btn":
      case "welcome-start-btn":
      case "tuto-skip-btn":
        closeTutorialModal();
        break;
      case "close-celeb-modal-btn": {
        $("#celebration-modal").hidden = true;
        const ms = pendingReviewMilestone;
        pendingReviewMilestone = null;
        if (ms) maybeRequestNativeReview(ms);
        break;
      }
      case "close-data-modal-btn":
        $("#data-modal").hidden = true;
        break;
      case "export-data-btn": {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "boki3-master-backup.json";
        a.click();
        URL.revokeObjectURL(url);
        const msg = $("#data-status-msg");
        msg.textContent = "✓ バックアップJSONを書き出しました。";
        msg.hidden = false;
        break;
      }
      case "reset-data-btn":
        if (confirm("学習履歴・復習ボックス・メモをすべて初期化しますか？")) {
          state = defaultState();
          saveState();
          $("#memo-textarea").value = "";
          updateGlobalChrome();
          renderCurrentView();
          const msg = $("#data-status-msg");
          msg.textContent = "✓ 学習データを初期化しました。";
          msg.hidden = false;
        }
        break;
    }
  });

  if (Store) {
    Store.onChange(() => {
      updateGlobalChrome();
      renderCurrentView();
    });
    Store.init();
  }

  function openTutorialModal(step = 0) {
    tutoStep = Math.max(0, Math.min(4, step));
    renderTutorialSlide();
    $("#welcome-modal").hidden = false;
  }

  function closeTutorialModal() {
    state.welcomeSeen = true;
    saveState();
    $("#glossary-popover").hidden = true;
    $("#welcome-modal").hidden = true;
  }

  function renderTutorialSlide() {
    const container = $("#tuto-slide-container");
    if (!container) return;

    $$("#tuto-tabs .tuto-tab").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.tutoStep) === tutoStep);
    });

    const prevBtn = $("#tuto-prev-btn");
    const nextBtn = $("#tuto-next-btn");
    const startBtn = $("#welcome-start-btn");
    if (prevBtn) prevBtn.disabled = tutoStep === 0;
    if (nextBtn) nextBtn.hidden = tutoStep === 4;
    if (startBtn) startBtn.hidden = tutoStep !== 4;

    if (tutoStep === 0) {
      container.innerHTML = `
        <div class="tuto-slide-card">
          <h3 class="tuto-slide-title">知識ゼロから最短合格！挫折しないロードマップ</h3>
          <p class="tuto-slide-lead">簿記がはじめてでも大丈夫！<strong>超入門 → 日常取引 → 補助簿・伝票 → 決算・精算表</strong>の順で迷わず合格を目指せます。</p>
          <div class="tuto-feature-grid">
            <div class="tuto-feature-card">
              <span class="pill free-open" style="width:fit-content;">無料公開</span>
              <strong>Stage 1 超入門（5単元）</strong>
              <p>5つの箱と仕訳の左右ルールをゼロから図解でマスターします。</p>
            </div>
            <div class="tuto-feature-card accent">
              <span class="pill free-open" style="width:fit-content;">3単元無料</span>
              <strong>Stage 2 現金・商品（1単元無料）</strong>
              <p>現金過不足・当座預金・三分法・手形・有高帳まで図解でしっかり定着！</p>
            </div>
            <div class="tuto-feature-card">
              <span class="pill pro-lock" style="width:fit-content;">フル版 ¥600</span>
              <strong>Stage 3〜6 固定資産・補助簿・決算・模試</strong>
              <p>全30単元・180問・60分CBT模試3回分が買い切りでずっと使えます。</p>
            </div>
          </div>
          <div class="welcome-pc-tip">
            <strong>💡 ずっと無料で試せる範囲：</strong>6単元（36問）・無料お試し道場・手書き計算メモ・電卓・用語辞書はすべて無料です。月額課金・自動更新はありません。
          </div>
        </div>`;
    } else if (tutoStep === 1) {
      container.innerHTML = `
        <div class="tuto-slide-card">
          <h3 class="tuto-slide-title">専門用語で止まらない！点線タップ辞書 ＆ 5要素ナビ</h3>
          <p class="tuto-slide-lead">講義や解説に出てくる<strong>点線の用語</strong>をタップすると、その場で優しい意味が表示されます。</p>
          <div class="tuto-demo-box">
            <div class="tuto-demo-label">👇 今ここで点線の用語をタップしてみてください！</div>
            <div class="tuto-glossary-row">
              <button type="button" class="glossary-term" data-term="売掛金">売掛金</button>
              <button type="button" class="glossary-term" data-term="買掛金">買掛金</button>
              <button type="button" class="glossary-term" data-term="商品有高帳">商品有高帳</button>
              <button type="button" class="glossary-term" data-term="減価償却">減価償却</button>
            </div>
          </div>
          <div class="tuto-homepos-bar">
            <div class="tuto-hp-card left"><strong>左（借方）がホーム</strong><br/>資産・費用（増えたら左）</div>
            <div class="tuto-hp-card right"><strong>右（貸方）がホーム</strong><br/>負債・純資産・収益（増えたら右）</div>
          </div>
          <div class="tuto-action-row">
            <button type="button" class="btn btn-outline btn-sm" id="tuto-try-five-elem-btn">🧭 5要素ナビを実際に開いてみる</button>
          </div>
        </div>`;
    } else if (tutoStep === 2) {
      container.innerHTML = `
        <div class="tuto-slide-card">
          <h3 class="tuto-slide-title">方眼計算用紙でラクラク計算！手書き ⇔ テキスト統合メモ</h3>
          <p class="tuto-slide-lead">右上の<strong>「✏️ 計算メモ」</strong>（問題画面内のボタンでもOK）を押すと、画面下に<strong>方眼ノート</strong>が開きます。</p>
          <div class="tuto-mock-canvas">
            <div class="tuto-mock-sketch">[現金過不足・T字勘定]
借方: 現金過不足 2,000 ｜ 貸方: 現金 2,000
残高: 仕入 120,000 − 繰越商品 20,000</div>
            <div class="tuto-mock-toolbar">
              <span class="pill primary">✏️ 手書き</span><span>⌨️ テキスト</span>
              <span>●黒</span><span>●青</span><span>●赤</span><span>🧽 消しゴム</span>
            </div>
          </div>
          <div class="welcome-pc-tip">
            <strong>✨ 3級の計算用紙ゼロ：</strong>上の問題を見ながら下の<strong>マス目シート</strong>にT字勘定や精算表メモを書けます。キーボードでメモしたいときは<strong>「⌨️ テキスト」</strong>タブへワンタップ切替！
          </div>
          <div class="tuto-action-row">
            <button type="button" class="btn btn-outline btn-sm" id="tuto-try-draw-btn">✏️ 方眼計算メモを実際に開く</button>
          </div>
        </div>`;
    } else if (tutoStep === 3) {
      container.innerHTML = `
        <div class="tuto-slide-card">
          <h3 class="tuto-slide-title">00 / 000キー搭載！計算結果をワンタップで金額欄へ転記</h3>
          <p class="tuto-slide-lead">桁の多い簿記の計算も、アプリ内電卓から<strong>ワンタップで解答欄に入力</strong>できるため転記ミスを防げます。</p>
          <div class="tuto-demo-box">
            <div class="tuto-demo-label">👇 ミニ体験：電卓の答えを下の金額欄に転記してみましょう！</div>
            <div class="tuto-calc-preview">
              <div class="tuto-calc-screen">
                <div class="expr">250,000 × 0.5 =</div>
                <div class="val">125,000</div>
              </div>
              <div class="tuto-calc-target">
                <input type="text" id="tuto-demo-amt-input" class="form-input" value="${tutoDemoTransferred ? "125,000" : ""}" placeholder="転記ボタンを押すとここに入ります" readonly />
                <button type="button" class="btn btn-success btn-sm" id="tuto-demo-transfer-btn">↘ 金額欄に転記 を試す</button>
              </div>
            </div>
            ${tutoDemoTransferred ? `<div class="tuto-demo-ok">✓ 一発で転記されました！テスト中は金額欄をタップ → 電卓の「↘ 金額欄に転記」で入力ミスを防げます。</div>` : ""}
          </div>
          <div class="tuto-action-row">
            <button type="button" class="btn btn-outline btn-sm" id="tuto-try-calc-btn">🧮 実物の簿記電卓を開く</button>
          </div>
        </div>`;
    } else {
      container.innerHTML = `
        <div class="tuto-slide-card">
          <h3 class="tuto-slide-title">答えの丸暗記を防ぐ！スマート復習 ＆ 60分CBT模試</h3>
          <p class="tuto-slide-lead">間違えた問題はもちろん、たまたま正解した問題も<strong>「自信なし」</strong>チェックで自動復習リストへ登録されます。</p>
          <div class="tuto-flow-pills">
            <div class="tuto-flow-step">
              <span class="pill danger">要復習 Lv.0</span>
              <strong>ミス / 自信なし</strong>
              <p>自動で復習ボックスに入り、苦手を見逃しません。</p>
            </div>
            <div class="tuto-flow-step">
              <span class="pill warning">🔀 数字シャッフル</span>
              <strong>金額を変えて再出題</strong>
              <p>答えの丸暗記を防ぎ、本番で使える理解力へ。</p>
            </div>
            <div class="tuto-flow-step">
              <span class="pill success">マスター卒業 🎉</span>
              <strong>2回連続正解</strong>
              <p>定着確認が終わったらリストからスッキリ卒業！</p>
            </div>
          </div>
          <div class="welcome-pc-tip">
            <strong>⏱️ CBT本番模試＆挫折防止：</strong>模試で間違えた論点はワンタップで復習ボックスへ一括追加できます。ホーム画面の「🔥 連続学習日数」「📅 目標試験日カウントダウン」も活用してください！
          </div>
          <div class="tuto-action-row">
            <button type="button" class="btn btn-success btn-sm" id="tuto-start-1-1-btn">📘 さっそく単元 1-1（無料）を開く</button>
          </div>
        </div>`;
    }
  }

  $("#memo-textarea").value = state.memo || "";
  renderFiveElemList("");
  updateGlobalChrome();
  renderCurrentView();
  if (!state.welcomeSeen) {
    openTutorialModal(0);
  }
})();
