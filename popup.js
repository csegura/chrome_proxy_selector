document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleBtn");
  const serverList = document.getElementById("server-list");
  const addServerForm = document.getElementById("add-server-form");

  // Load initial state from storage
  chrome.storage.local.get(["proxyEnabled", "servers", "selectedServer"], (data) => {
    const { proxyEnabled, servers, selectedServer } = data;
    toggleBtn.textContent = proxyEnabled ? "Disable Proxy" : "Enable Proxy";
    renderServerList(servers || [], selectedServer);
  });

  // Toggle proxy on/off
  toggleBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "toggleProxy" }, (response) => {
      if (response.proxyEnabled) {
        window.close();
      } else {
        toggleBtn.textContent = "Enable Proxy";
      }
    });
  });

  // Add a new server
  addServerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("server-name").value;
    const host = document.getElementById("server-host").value;
    const port = parseInt(document.getElementById("server-port").value, 10);

    chrome.storage.local.get("servers", (data) => {
      const servers = data.servers || [];
      servers.push({ name, host, port, scheme: "socks5" });
      chrome.storage.local.set({ servers, selectedServer: servers.length - 1 }, () => {
        renderServerList(servers, servers.length - 1);
        addServerForm.reset();
      });
    });
  });

  // Render the list of servers
  function renderServerList(servers, selectedServer) {
    serverList.innerHTML = "";
    if (servers.length === 0) {
      serverList.innerHTML = "<p>No servers configured.</p>";
      return;
    }

    servers.forEach((server, index) => {
      const serverItem = document.createElement("div");
      serverItem.className = "server-item";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "server";
      radio.value = index;
      radio.checked = index === selectedServer;
      radio.addEventListener("change", () => {
        chrome.storage.local.set({ selectedServer: index });
      });

      const label = document.createElement("label");
      label.textContent = `${server.name} (${server.host}:${server.port})`;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        servers.splice(index, 1);
        const newSelectedServer = (selectedServer === index) ? 0 : (selectedServer > index ? selectedServer - 1 : selectedServer);
        chrome.storage.local.set({ servers, selectedServer: newSelectedServer }, () => {
          renderServerList(servers, newSelectedServer);
        });
      });

      serverItem.appendChild(radio);
      serverItem.appendChild(label);
      serverItem.appendChild(removeBtn);
      serverList.appendChild(serverItem);
    });
  }
});