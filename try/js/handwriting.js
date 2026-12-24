(function () {
  "use strict";

  let canvas = null;
  let ctx = null;
  let toolbar = null;
  let toggleBtn = null;

  let isOpen = false;
  let isPassthrough = false;
  let isDrawing = false;
  let mode = "pen"; // "pen" | "eraser"
  let penColor = "#111827";
  let penWidth = 2.6;
  let eraserWidth = 24;

  // Stroke stack for undo & high-DPI redraw
  // Each stroke: { mode, color, width, points: [{ x, y, pressure }] }
  let strokes = [];
  let activeStroke = null;
  let dpr = 1;

  function effectiveColor(strokeColor) {
    if (strokeColor === "#111827" && document.documentElement.getAttribute("data-theme") === "dark") {
      return "#f8fafc";
    }
    return strokeColor;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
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
    for (let i = 0; i < strokes.length; i++) {
      drawStroke(strokes[i]);
    }
    if (activeStroke) drawStroke(activeStroke);
  }

  function getPoint(e) {
    return {
      x: e.clientX,
      y: e.clientY,
      pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

  function onPointerDown(e) {
    if (!isOpen || isPassthrough) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    isDrawing = true;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      // ignore
    }
    const width = mode === "eraser"
      ? eraserWidth
      : (e.pointerType === "pen" ? Math.max(1.6, penWidth * (0.65 + (e.pressure || 0.5) * 0.7)) : penWidth);
    activeStroke = {
      mode,
      color: penColor,
      width,
      points: [getPoint(e)]
    };
    drawStroke(activeStroke);
  }

  function onPointerMove(e) {
    if (!isDrawing || !activeStroke) return;
    e.preventDefault();
    activeStroke.points.push(getPoint(e));
    // Redraw latest segment cleanly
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
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (err) {
      // ignore
    }
    strokes.push(activeStroke);
    activeStroke = null;
    redrawAll();
    updateUI();
  }

  function updateUI() {
    if (!canvas || !toolbar) return;
    canvas.hidden = !isOpen;
    toolbar.hidden = !isOpen;
    canvas.classList.toggle("passthrough", isPassthrough);
    if (toggleBtn) {
      toggleBtn.classList.toggle("active", isOpen);
      toggleBtn.classList.toggle("draw-active-topbtn", isOpen);
      toggleBtn.innerHTML = isOpen
        ? '<span aria-hidden="true">✕</span><span class="tool-label-force">閉じる</span>'
        : '<span aria-hidden="true">✏️</span><span class="tool-label">手書き</span>';
      toggleBtn.title = isOpen ? "手書きメモを閉じる" : "手書き計算メモ（Apple Pencil対応）";
    }

    toolbar.querySelectorAll("[data-draw-color]").forEach((btn) => {
      const c = btn.dataset.drawColor;
      btn.classList.toggle("active", mode === "pen" && !isPassthrough && penColor === c);
    });
    const eraserBtn = toolbar.querySelector("#draw-eraser-btn");
    if (eraserBtn) eraserBtn.classList.toggle("active", mode === "eraser" && !isPassthrough);

    const passBtn = toolbar.querySelector("#draw-passthrough-btn");
    if (passBtn) {
      passBtn.classList.toggle("active", isPassthrough);
      passBtn.innerHTML = isPassthrough ? "<span>✏️ 描く</span>" : "<span>👆 入力操作</span>";
      passBtn.title = isPassthrough ? "手書きモードに戻る" : "メモを残したまま下の問題を操作する";
    }

    const undoBtn = toolbar.querySelector("#draw-undo-btn");
    if (undoBtn) undoBtn.disabled = strokes.length === 0;
  }

  function open() {
    isOpen = true;
    isPassthrough = false;
    resizeCanvas();
    updateUI();
  }

  function close() {
    isOpen = false;
    isDrawing = false;
    activeStroke = null;
    updateUI();
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function undo() {
    if (!strokes.length) return;
    strokes.pop();
    redrawAll();
    updateUI();
  }

  function clear() {
    strokes = [];
    activeStroke = null;
    redrawAll();
    updateUI();
  }

  function init() {
    canvas = document.getElementById("handwriting-canvas");
    toolbar = document.getElementById("draw-toolbar");
    toggleBtn = document.getElementById("toggle-draw-btn");
    if (!canvas || !toolbar) return;

    ctx = canvas.getContext("2d");
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
    canvas.addEventListener("pointermove", onPointerMove, { passive: false });
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    toolbar.addEventListener("click", (e) => {
      const colorBtn = e.target.closest("[data-draw-color]");
      if (colorBtn) {
        penColor = colorBtn.dataset.drawColor;
        mode = "pen";
        isPassthrough = false;
        updateUI();
        return;
      }
      const btn = e.target.closest("button[id]");
      if (!btn) return;
      switch (btn.id) {
        case "draw-eraser-btn":
          mode = "eraser";
          isPassthrough = false;
          updateUI();
          break;
        case "draw-passthrough-btn":
          isPassthrough = !isPassthrough;
          updateUI();
          break;
        case "draw-undo-btn":
          undo();
          break;
        case "draw-clear-btn":
          clear();
          break;
        case "draw-close-btn":
          close();
          break;
      }
    });

    // Redraw ink when theme changes so black ink stays visible on dark mode
    const mo = new MutationObserver(() => redrawAll());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    updateUI();
  }

  window.BokiHandwriting = {
    init,
    open,
    close,
    toggle,
    undo,
    clear,
    redrawAll,
    isOpen: () => isOpen
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
