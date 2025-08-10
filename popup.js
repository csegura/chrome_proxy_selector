document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toggleBtn");

  chrome.storage.local.get("proxyEnabled", data => {
    btn.textContent = data.proxyEnabled ? "Disable Proxy" : "Enable Proxy";
  });

  btn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "toggleProxy" }, response => {
      btn.textContent = response.proxyEnabled ? "Disable Proxy" : "Enable Proxy";
    });
  });
});
