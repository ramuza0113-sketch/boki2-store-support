(function () {
  "use strict";

  const ENTITLEMENT_KEY = "boki2_store_entitlement_v1";
  const PRODUCT_ID = "jp.ramuza.boki2master.pro";
  const FREE_LESSONS = ["1-1", "1-2", "1-3", "1-4", "1-5", "2-1", "2-2", "2-3"];
  const FREE_LESSON_SET = new Set(FREE_LESSONS);

  let entitlement = loadEntitlement();
  let displayPrice = "¥1,000";
  const listeners = new Set();

  function loadEntitlement() {
    try {
      const raw = localStorage.getItem(ENTITLEMENT_KEY);
      if (!raw) return { isPro: false, productId: PRODUCT_ID, source: "none", updatedAt: null };
      const parsed = JSON.parse(raw);
      return {
        isPro: !!parsed.isPro,
        productId: PRODUCT_ID,
        source: parsed.source || "cache",
        updatedAt: parsed.updatedAt || null
      };
    } catch (e) {
      return { isPro: false, productId: PRODUCT_ID, source: "none", updatedAt: null };
    }
  }

  function saveEntitlement(next) {
    entitlement = {
      isPro: !!next.isPro,
      productId: PRODUCT_ID,
      source: next.source || "storekit",
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(ENTITLEMENT_KEY, JSON.stringify(entitlement));
    } catch (e) {
      // ignore storage quota errors
    }
    notify();
  }

  function notify() {
    const snap = getStatus();
    listeners.forEach((cb) => {
      try {
        cb(snap);
      } catch (e) {
        // ignore listener errors
      }
    });
    window.dispatchEvent(new CustomEvent("bokistore:change", { detail: snap }));
  }

  let cachedPlugin = null;

  function getNativePlugin() {
    if (!window.Capacitor || typeof window.Capacitor.isNativePlatform !== "function" || !window.Capacitor.isNativePlatform()) {
      return null;
    }
    if (cachedPlugin) return cachedPlugin;
    if (window.Capacitor.Plugins && window.Capacitor.Plugins.StoreKitPlugin) {
      cachedPlugin = window.Capacitor.Plugins.StoreKitPlugin;
      return cachedPlugin;
    }
    if (typeof window.Capacitor.registerPlugin === "function") {
      cachedPlugin = window.Capacitor.registerPlugin("StoreKitPlugin");
      return cachedPlugin;
    }
    return null;
  }

  function isNative() {
    return !!getNativePlugin();
  }

  function isPro() {
    return !!entitlement.isPro;
  }

  function isLessonUnlocked(lessonId) {
    if (isPro()) return true;
    return FREE_LESSON_SET.has(String(lessonId));
  }

  function isQuestionUnlocked(q) {
    if (!q) return false;
    if (isPro()) return true;
    return FREE_LESSON_SET.has(String(q.lessonId));
  }

  function isDojoUnlocked(dojoId) {
    if (isPro()) return true;
    return dojoId === "trial-free";
  }

  function isMockUnlocked() {
    return isPro();
  }

  function getStatus() {
    return {
      isPro: isPro(),
      productId: PRODUCT_ID,
      displayPrice,
      isNative: isNative(),
      source: entitlement.source,
      updatedAt: entitlement.updatedAt,
      freeLessonCount: FREE_LESSONS.length,
      freeLessons: FREE_LESSONS.slice()
    };
  }

  async function init() {
    const plugin = getNativePlugin();
    if (!plugin) return getStatus();

    try {
      if (typeof plugin.loadProduct === "function") {
        const info = await plugin.loadProduct({ productId: PRODUCT_ID });
        if (info && info.displayPrice) {
          displayPrice = String(info.displayPrice);
        }
      }
      if (typeof plugin.checkEntitlements === "function") {
        const res = await plugin.checkEntitlements({ productId: PRODUCT_ID });
        if (res && typeof res.isPro === "boolean") {
          saveEntitlement({ isPro: res.isPro, source: "storekit" });
        }
      }
    } catch (e) {
      // Keep cached entitlement while offline or if StoreKit is temporarily unavailable
    }
    return getStatus();
  }

  async function purchasePro() {
    const plugin = getNativePlugin();
    if (plugin && typeof plugin.purchasePro === "function") {
      try {
        const res = await plugin.purchasePro({ productId: PRODUCT_ID });
        if (res && res.status === "purchased") {
          saveEntitlement({ isPro: true, source: "storekit" });
          return { ok: true, status: "purchased", sandbox: false };
        }
        if (res && res.status === "cancelled") {
          return { ok: false, status: "cancelled", message: "購入はキャンセルされました。" };
        }
        if (res && res.status === "pending") {
          return { ok: false, status: "pending", message: "承認待ちです。承認完了後に自動で解放されます。" };
        }
        return { ok: false, status: "error", message: (res && res.message) || "購入処理に失敗しました。" };
      } catch (err) {
        return { ok: false, status: "error", message: (err && err.message) || "App Storeに接続できませんでした。" };
      }
    }

    // Browser preview / QA sandbox simulator
    saveEntitlement({ isPro: true, source: "sandbox" });
    return {
      ok: true,
      status: "purchased",
      sandbox: true,
      message: "【プレビュー体験】全コンテンツを解放しました（実際の課金は発生しません）。"
    };
  }

  async function restorePurchases() {
    const plugin = getNativePlugin();
    if (plugin && typeof plugin.restorePurchases === "function") {
      try {
        const res = await plugin.restorePurchases({ productId: PRODUCT_ID });
        if (res && res.isPro) {
          saveEntitlement({ isPro: true, source: "storekit-restore" });
          return { ok: true, restored: true, message: "購入を復元しました。すべての単元・模試が利用できます。" };
        }
        return { ok: false, restored: false, message: "復元できる購入履歴が見つかりませんでした。" };
      } catch (err) {
        return { ok: false, restored: false, message: (err && err.message) || "復元に失敗しました。" };
      }
    }

    // Browser preview fallback
    if (isPro()) {
      return { ok: true, restored: true, sandbox: true, message: "【プレビュー】すでにフル版が有効です。" };
    }
    return { ok: false, restored: false, sandbox: true, message: "【プレビュー】購入履歴がありません（本番iOS版ではApp Storeから自動復元されます）。" };
  }

  function resetSandboxPro() {
    if (isNative()) return false;
    saveEntitlement({ isPro: false, source: "sandbox-reset" });
    return true;
  }

  async function requestReview() {
    const plugin = getNativePlugin();
    if (plugin && typeof plugin.requestReview === "function") {
      try {
        await plugin.requestReview();
        return { ok: true, native: true };
      } catch (e) {
        return { ok: false, native: true };
      }
    }
    return { ok: true, native: false };
  }

  function onChange(cb) {
    if (typeof cb !== "function") return () => {};
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  window.BokiStore = {
    PRODUCT_ID,
    FREE_LESSONS,
    init,
    isNative,
    isPro,
    isLessonUnlocked,
    isQuestionUnlocked,
    isDojoUnlocked,
    isMockUnlocked,
    getStatus,
    purchasePro,
    restorePurchases,
    resetSandboxPro,
    requestReview,
    onChange
  };
})();
