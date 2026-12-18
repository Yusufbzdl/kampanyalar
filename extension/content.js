chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === "APPLY_BEST_COUPON") {
    const input = document.querySelector('input[placeholder*="Kupon"], input[name*="coupon"], input[id*="coupon"]');
    if (input) {
      input.value = "FIRSAT150";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      sendResponse({ ok: true, message: "En yüksek indirimli kod (FIRSAT150) sepete uygulandı!" });
    } else {
      sendResponse({ ok: false, message: "Kupon giriş alanı bulunamadı, sepet adımına geçin." });
    }
  }
});
