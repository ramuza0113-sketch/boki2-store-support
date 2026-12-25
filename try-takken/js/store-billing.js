(function () {
  "use strict";

  const ENTITLEMENT_KEY = "takken_store_entitlement_v1";
  const PRODUCT_ID = "jp.ramuza.takkenmaster.pro";
  const FREE_LESSONS = ["1-1", "1-2", "1-3", "1-4", "1-5", "2-1", "3-1"];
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

  function saveEntitlement(isPro, source) {
    entitlement = { isPro: !!isPro, productId: PRODUCT_ID, source: source || "storekit2", updatedAt: new Date().toISOString() };
    try { localStorage.setItem(ENTITLEMENT_KEY, JSON.stringify(entitlement)); } catch (e) {}
    listeners.forEach((fn) => { try { fn(entitlement); } catch (e) {} });
    try { window.dispatchEvent(new CustomEvent("takken-store-change", { detail: entitlement })); } catch (e) {}
  }

  function getNativePlugin() {
    const cap = window.Capacitor;
    if (!cap || !cap.Plugins) return null;
    if (cap.Plugins.StoreKitPlugin) return cap.Plugins.StoreKitPlugin;
    return null;
  }

  function isNativeApp() {
    const cap = window.Capacitor;
    if (!cap) return false;
    try { return typeof cap.isNativePlatform === "function" ? cap.isNativePlatform() : !!getNativePlugin(); }
    catch (e) { return false; }
  }

  async function init() {
    const plugin = getNativePlugin();
    if (!plugin) return { isPro: entitlement.isPro, price: displayPrice, isNative: false };
    try {
      if (typeof plugin.loadProduct === "function") {
        const prod = await plugin.loadProduct({ productId: PRODUCT_ID });
        if (prod && prod.displayPrice) displayPrice = prod.displayPrice;
      }
      if (typeof plugin.checkEntitlements === "function") {
        const res = await plugin.checkEntitlements({ productId: PRODUCT_ID });
        if (res && typeof res.isPro === "boolean") saveEntitlement(res.isPro, "storekit2_sync");
      }
    } catch (e) {}
    return { isPro: entitlement.isPro, price: displayPrice, isNative: true };
  }

  async function purchase() {
    const plugin = getNativePlugin();
    if (!plugin) {
      return {
        ok: false,
        webPreview: true,
        message: "フル版（買い切り " + displayPrice + "）は iOS / iPadOS アプリ版（App Store）でご購入いただけます。"
      };
    }
    try {
      const res = await plugin.purchasePro({ productId: PRODUCT_ID });
      if (res && res.status === "purchased") {
        saveEntitlement(true, "storekit2_purchase");
        return { ok: true, status: "purchased", message: "フル版の購入が完了しました！全32単元・模試3回が解放されました。" };
      }
      if (res && res.status === "cancelled") return { ok: false, status: "cancelled", message: "購入はキャンセルされました。" };
      if (res && res.status === "pending") return { ok: false, status: "pending", message: "承認待ちです。承認後に自動で解放されます。" };
      return { ok: false, status: "error", message: (res && res.message) || "購入処理に失敗しました。" };
    } catch (e) {
      return { ok: false, status: "error", message: "購入処理中にエラーが発生しました。" };
    }
  }

  async function restore() {
    const plugin = getNativePlugin();
    if (!plugin) {
      return { ok: false, webPreview: true, message: "購入の復元は iOS / iPadOS アプリ版（App Store）でご利用いただけます。" };
    }
    try {
      const res = await plugin.restorePurchases({ productId: PRODUCT_ID });
      if (res && res.isPro) {
        saveEntitlement(true, "storekit2_restore");
        return { ok: true, isPro: true, message: "購入を復元しました！フル版が利用できます。" };
      }
      return { ok: false, isPro: false, message: "このApple IDで購入済みのフル版が見つかりませんでした。" };
    } catch (e) {
      return { ok: false, isPro: false, message: "復元中にエラーが発生しました。" };
    }
  }

  function isPro() { return !!entitlement.isPro; }
  function isLessonUnlocked(lessonId) { return isPro() || FREE_LESSON_SET.has(lessonId); }
  function isDojoUnlocked(dojo) { return isPro() || !!(dojo && dojo.isFree); }
  function isMockUnlocked(exam) { return isPro() || !!(exam && exam.isFree); }
  function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

  window.TakkenStore = {
    PRODUCT_ID,
    FREE_LESSONS,
    init,
    purchase,
    restore,
    isPro,
    isNativeApp,
    getPrice: () => displayPrice,
    getEntitlement: () => Object.assign({}, entitlement),
    isLessonUnlocked,
    isDojoUnlocked,
    isMockUnlocked,
    onChange
  };
})();
