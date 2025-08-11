chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    proxyEnabled: false,
    servers: [
      { name: "Default", host: "127.0.0.1", port: 5555, scheme: "socks5" }
    ],
    selectedServer: 0,
  });
  updateBadge(false);
});

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get(["proxyEnabled", "servers", "selectedServer"], (data) => {
    updateBadge(data.proxyEnabled);
    if (data.proxyEnabled) {
      setProxy(true, data.servers[data.selectedServer]);
    }
  });
});

function setProxy(enabled, server) {
  if (enabled && server) {
    chrome.proxy.settings.set(
      {
        value: {
          mode: "fixed_servers",
          rules: {
            singleProxy: {
              scheme: server.scheme,
              host: server.host,
              port: server.port,
            },
          },
        },
        scope: "regular",
      },
      () => console.log("SOCKS5 proxy enabled for", server.name)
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
    chrome.action.setBadgeBackgroundColor({ color: "#1aff1a" });
  } else {
    chrome.action.setBadgeText({ text: "OFF" });
    chrome.action.setBadgeBackgroundColor({ color: "#ff1a1a" });
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "toggleProxy") {
    chrome.storage.local.get(["proxyEnabled", "servers", "selectedServer"], (data) => {
      const { proxyEnabled, servers, selectedServer } = data;
      const newState = !proxyEnabled;
      const server = servers && servers.length > 0 ? servers[selectedServer] : null;

      if (newState && !server) {
        console.log("No server configured to enable proxy.");
        sendResponse({ proxyEnabled: false, error: "No server configured." });
        return;
      }
      
      setProxy(newState, server);
      updateBadge(newState);
      chrome.storage.local.set({ proxyEnabled: newState }, () => {
        sendResponse({ proxyEnabled: newState });
      });
    });
    return true; // keep message channel open
  }
});