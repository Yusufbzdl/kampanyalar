document.getElementById("scanBtn").addEventListener("click", async () => {
  const result = document.getElementById("result");
  result.textContent = "Doğrulanmış kuponlar deneniyor...";
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  chrome.tabs.sendMessage(tab.id, { type: "APPLY_BEST_COUPON" }, (response) => {
    if (chrome.runtime.lastError || !response) {
      result.textContent = "Desteklenen bir sepet sayfası açın (Trendyol, Hepsiburada, Amazon.com.tr).";
      return;
    }
    result.textContent = response.message;
  });
});
