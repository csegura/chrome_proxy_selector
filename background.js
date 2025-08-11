chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ proxyEnabled: false });
  updateBadge(false);
});

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get("proxyEnabled", data => {
    updateBadge(data.proxyEnabled);
    setProxy(data.proxyEnabled);
  });
});

function setProxy(enabled) {
  if (enabled) {
    chrome.proxy.settings.set(
      {
        value: {
          mode: "fixed_servers",
          rules: {
            singleProxy: {
              scheme: "socks5",
              host: "127.0.0.1",
              port: 5555,
            },
          },
        },
        scope: "regular",
      },
      () => console.log("SOCKS5 proxy enabled")
    );
  } else {
    chrome.proxy.settings.clear({ scope: "regular" }, () =>
      console.log("Proxy disabled")
    );
  }
}

function updateBadge(enabled) {
  if (enabled) {
    chrome.action.setBadgeText({ text: "ON" });
    chrome.action.setBadgeBackgroundColor({ color: "#b7ffaf" }); // Blue color
  } else {
    chrome.action.setBadgeText({ text: "OFF" });
    chrome.action.setBadgeBackgroundColor({ color: "#FF0000" }); // Red color
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "toggleProxy") {
    chrome.storage.local.get("proxyEnabled", (data) => {
      const newState = !data.proxyEnabled;
      setProxy(newState);
      updateBadge(newState);
      chrome.storage.local.set({ proxyEnabled: newState }, () => {
        sendResponse({ proxyEnabled: newState });
      });
    });
    return true; // keep message channel open
  }
});
