chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ proxyEnabled: false });
});

function setProxy(enabled) {
  if (enabled) {
    chrome.proxy.settings.set(
      { value: {
          mode: "fixed_servers",
          rules: {
            singleProxy: {
              scheme: "socks5",
              host: "127.0.0.1",
              port: 5555
            }
          }
        },
        scope: "regular"
      },
      () => console.log("SOCKS5 proxy enabled")
    );
  } else {
    chrome.proxy.settings.clear({ scope: "regular" }, () => console.log("Proxy disabled"));
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "toggleProxy") {
    chrome.storage.local.get("proxyEnabled", data => {
      const newState = !data.proxyEnabled;
      setProxy(newState);
      chrome.storage.local.set({ proxyEnabled: newState }, () => {
        sendResponse({ proxyEnabled: newState });
      });
    });
    return true; // keep message channel open
  }
});
