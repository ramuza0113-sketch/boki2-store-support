(function () {
  "use strict";

  let panel = null;
  let canvasWrap = null;
  let canvas = null;
  let ctx = null;
  let toolbar = null;
  let watermark = null;
  let toggleBtn = null;
  let tabDraw = null;
  let tabText = null;
  let paneDraw = null;
  let paneText = null;
  let sizeBtn = null;

  let isOpen = false;
  let activeTab = "draw";
  let isExpanded = false;
  let isDrawing = false;
  let mode = "pen";
  let penColor = "#1c1917";
  let penWidth = 2.6;
  let eraserWidth = 24;

  // Stack items: either stroke {type:"stroke", mode, color, width, points} or stamp {type:"stamp", kind, w, h}
  let items = [];
  let activeStroke = null;
  let dpr = 1;

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function effectiveColor(strokeColor) {
    if ((strokeColor === "#1c1917" || strokeColor === "#111827") && isDark()) {
      return "#f5f5f4";
    }
    return strokeColor;
  }

  function resizeCanvas() {
    if (!canvas || !ctx || !canvasWrap || !isOpen || activeTab !== "draw") return;
    const rect = canvasWrap.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
  }

  function drawArrow(x1, y1, x2, y2, color, label) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.45), y2 - len * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.45), y2 - len * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = "700 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(label, (x1 + x2) / 2, (y1 + y2) / 2 - 6);
    }
    ctx.restore();
  }

  function drawBox(x, y, w, h, title, sub, strokeCol, fillCol, textCol) {
    ctx.save();
    ctx.fillStyle = fillCol;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, 8) : ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = textCol;
    ctx.font = "800 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + w / 2, sub ? y + h * 0.4 : y + h / 2);
    if (sub) {
      ctx.font = "600 10px sans-serif";
      ctx.globalAlpha = 0.85;
      ctx.fillText(sub, x + w / 2, y + h * 0.72);
    }
    ctx.restore();
  }

  function renderStamp(st) {
    if (!ctx || !canvas) return;
    const rect = canvasWrap.getBoundingClientRect();
    const W = Math.max(260, rect.width || 340);
    const H = Math.max(160, rect.height || 200);
    const dark = isDark();
    const lineCol = dark ? "#fdba74" : "#9a3412";
    const greenCol = dark ? "#86efac" : "#14532d";
    const fillCol = dark ? "rgba(41,37,36,0.9)" : "rgba(255,255,255,0.92)";
    const textCol = dark ? "#fafaf9" : "#1c1917";

    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    if (st.kind === "abc") {
      const bw = Math.min(72, W * 0.21);
      const bh = 46;
      const y = Math.max(24, H * 0.24);
      const gap = (W - bw * 3) / 4;
      drawBox(gap, y, bw, bh, "A", "本人/売主", lineCol, fillCol, textCol);
      drawBox(gap * 2 + bw, y, bw, bh, "B", "相手/買主", lineCol, fillCol, textCol);
      drawBox(gap * 3 + bw * 2, y, bw, bh, "C", "第三者", greenCol, fillCol, textCol);
      drawArrow(gap + bw + 3, y + bh / 2, gap * 2 + bw - 3, y + bh / 2, lineCol, "契約・詐欺");
      drawArrow(gap * 2 + bw * 2 + 3, y + bh / 2, gap * 3 + bw * 2 - 3, y + bh / 2, greenCol, "転売・対抗");
      ctx.fillStyle = textCol;
      ctx.globalAlpha = 0.72;
      ctx.font = "600 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("善意・無過失？／登記の先後？／取消前か後か？", W / 2, y + bh + 28);
    } else if (st.kind === "lease") {
      const bw = Math.min(82, W * 0.24);
      const bh = 44;
      const topY = Math.max(18, H * 0.14);
      const botY = Math.min(H - bh - 22, topY + 76);
      const leftX = W * 0.12;
      const rightX = W * 0.62;
      drawBox(leftX, topY, bw, bh, "貸主/設定者", "所有権", lineCol, fillCol, textCol);
      drawBox(rightX, topY, bw, bh, "抵当権者", "銀行等", greenCol, fillCol, textCol);
      drawBox(leftX, botY, bw, bh, "借主/転借人", "引渡・対抗", lineCol, fillCol, textCol);
      drawArrow(leftX + bw + 4, topY + bh / 2, rightX - 4, topY + bh / 2, greenCol, "抵当権登記");
      drawArrow(leftX + bw / 2, topY + bh + 4, leftX + bw / 2, botY - 4, lineCol, "");
      ctx.fillStyle = textCol;
      ctx.font = "600 11px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("賃借権・敷金・先後関係", leftX + bw + 12, botY + bh / 2 + 4);
    } else if (st.kind === "fee") {
      const x = Math.max(16, W * 0.06);
      const w = W - x * 2;
      const h = Math.min(132, H - 30);
      const y = Math.max(14, (H - h) / 2);
      ctx.fillStyle = fillCol;
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, w, h, 10) : ctx.rect(x, y, w, h);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = lineCol;
      ctx.font = "800 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("報酬限度額 速算枠（税抜価額 × 1.1）", x + 12, y + 22);
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.22)" : "rgba(154,52,18,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 32); ctx.lineTo(x + w - 10, y + 32);
      ctx.moveTo(x + 10, y + 66); ctx.lineTo(x + w - 10, y + 66);
      ctx.moveTo(x + 10, y + 98); ctx.lineTo(x + w - 10, y + 98);
      ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.font = "600 11px sans-serif";
      ctx.fillText("① 税抜代金：        万円（空家800万以下→特例33万税込）", x + 12, y + 53);
      ctx.fillText("② 速算式（400万超）：      × 3% ＋ 6万 ＝        万円", x + 12, y + 86);
      ctx.fillText("③ 課税(×1.1) / 免税(×1.04) 報酬上限：        円", x + 12, y + 118);
    }
    ctx.restore();
  }

  function drawStroke(s) {
    if (!ctx || !s || !s.points.length) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (s.mode === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.lineWidth = s.width;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = effectiveColor(s.color);
      ctx.lineWidth = s.width;
    }
    if (s.points.length === 1) {
      const p = s.points[0];
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, ctx.lineWidth / 2), 0, Math.PI * 2);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length - 1; i++) {
      const midX = (s.points[i].x + s.points[i + 1].x) / 2;
      const midY = (s.points[i].y + s.points[i + 1].y) / 2;
      ctx.quadraticCurveTo(s.points[i].x, s.points[i].y, midX, midY);
    }
    const last = s.points[s.points.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
    ctx.restore();
  }

  function redrawAll() {
    if (!ctx || !canvas) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.type === "stamp") renderStamp(it);
      else drawStroke(it);
    }
    if (activeStroke) drawStroke(activeStroke);
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

  function updateWatermark() {
    if (watermark) watermark.hidden = items.length > 0 || activeStroke !== null;
  }

  function drawStamp(kind) {
    items.push({ type: "stamp", kind });
    if (activeTab !== "draw") activeTab = "draw";
    if (!isOpen) isOpen = true;
    mode = "pen";
    updateUI();
    redrawAll();
  }

  function onPointerDown(e) {
    if (!isOpen || activeTab !== "draw") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    isDrawing = true;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    const width = mode === "eraser"
      ? eraserWidth
      : (e.pointerType === "pen" ? Math.max(1.6, penWidth * (0.65 + (e.pressure || 0.5) * 0.7)) : penWidth);
    activeStroke = { type: "stroke", mode, color: penColor, width, points: [getPoint(e)] };
    updateWatermark();
    drawStroke(activeStroke);
  }

  function onPointerMove(e) {
    if (!isDrawing || !activeStroke) return;
    e.preventDefault();
    activeStroke.points.push(getPoint(e));
    const pts = activeStroke.points;
    if (pts.length >= 2) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (activeStroke.mode === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "rgba(0,0,0,1)";
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = effectiveColor(activeStroke.color);
      }
      ctx.lineWidth = activeStroke.width;
      const p0 = pts[pts.length - 2];
      const p1 = pts[pts.length - 1];
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  function onPointerUp(e) {
    if (!isDrawing || !activeStroke) return;
    isDrawing = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    items.push(activeStroke);
    activeStroke = null;
    redrawAll();
    updateUI();
  }

  function updateUI() {
    if (!panel) return;
    panel.hidden = !isOpen;
    panel.classList.toggle("expanded", isExpanded);
    document.body.classList.toggle("scratchpad-open", isOpen);

    if (tabDraw) {
      tabDraw.classList.toggle("active", activeTab === "draw");
      tabDraw.setAttribute("aria-selected", activeTab === "draw" ? "true" : "false");
    }
    if (tabText) {
      tabText.classList.toggle("active", activeTab === "text");
      tabText.setAttribute("aria-selected", activeTab === "text" ? "true" : "false");
    }
    if (paneDraw) paneDraw.hidden = activeTab !== "draw";
    if (paneText) paneText.hidden = activeTab !== "text";
    if (sizeBtn) sizeBtn.textContent = isExpanded ? "⤡ 半分" : "⤢ 広く";

    if (toggleBtn) {
      toggleBtn.classList.toggle("active", isOpen);
      toggleBtn.classList.toggle("draw-active-topbtn", isOpen);
      toggleBtn.innerHTML = isOpen
        ? '<span aria-hidden="true">✕</span><span class="tool-label-force">閉じる</span>'
        : '<span aria-hidden="true">✏️</span><span class="tool-label">メモ</span>';
      toggleBtn.title = isOpen ? "関係図メモを閉じる" : "関係図スタンプ付き・方眼手書きメモ";
    }

    if (toolbar) {
      toolbar.querySelectorAll("[data-draw-color]").forEach((btn) => {
        btn.classList.toggle("active", mode === "pen" && penColor === btn.dataset.drawColor);
      });
      const eraserBtn = toolbar.querySelector("#draw-eraser-btn");
      if (eraserBtn) eraserBtn.classList.toggle("active", mode === "eraser");
      const undoBtn = toolbar.querySelector("#draw-undo-btn");
      if (undoBtn) undoBtn.disabled = items.length === 0;
    }

    updateWatermark();
    if (isOpen && activeTab === "draw") requestAnimationFrame(resizeCanvas);
  }

  function open(tab) { isOpen = true; if (tab === "draw" || tab === "text") activeTab = tab; updateUI(); }
  function close() { isOpen = false; isDrawing = false; activeStroke = null; updateUI(); }
  function toggle() { if (isOpen) close(); else open(); }
  function undo() { if (!items.length) return; items.pop(); redrawAll(); updateUI(); }
  function clear() { items = []; activeStroke = null; redrawAll(); updateUI(); }

  function init() {
    panel = document.getElementById("scratchpad-panel");
    canvasWrap = document.getElementById("sp-canvas-wrap");
    canvas = document.getElementById("handwriting-canvas");
    toolbar = document.getElementById("draw-toolbar");
    watermark = document.getElementById("sp-watermark");
    toggleBtn = document.getElementById("toggle-draw-btn");
    tabDraw = document.getElementById("sp-tab-draw");
    tabText = document.getElementById("sp-tab-text");
    paneDraw = document.getElementById("sp-pane-draw");
    paneText = document.getElementById("sp-pane-text");
    sizeBtn = document.getElementById("sp-size-btn");
    if (!panel || !canvas || !canvasWrap) return;

    ctx = canvas.getContext("2d");
    window.addEventListener("resize", () => { if (isOpen && activeTab === "draw") resizeCanvas(); });

    canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
    canvas.addEventListener("pointermove", onPointerMove, { passive: false });
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    panel.addEventListener("click", (e) => {
      const colorBtn = e.target.closest("[data-draw-color]");
      if (colorBtn) { penColor = colorBtn.dataset.drawColor; mode = "pen"; updateUI(); return; }
      const btn = e.target.closest("button[id]");
      if (!btn) return;
      switch (btn.id) {
        case "sp-tab-draw": activeTab = "draw"; updateUI(); break;
        case "sp-tab-text": activeTab = "text"; updateUI(); break;
        case "sp-size-btn": isExpanded = !isExpanded; updateUI(); break;
        case "draw-eraser-btn": mode = "eraser"; updateUI(); break;
        case "draw-undo-btn": undo(); break;
        case "draw-clear-btn": clear(); break;
        case "draw-close-btn": close(); break;
        case "stamp-abc-btn": drawStamp("abc"); break;
        case "stamp-lease-btn": drawStamp("lease"); break;
        case "stamp-fee-btn": drawStamp("fee"); break;
      }
    });

    const mo = new MutationObserver(() => redrawAll());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    updateUI();
  }

  window.TakkenHandwriting = { init, open, close, toggle, undo, clear, drawStamp, redrawAll, isOpen: () => isOpen };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
