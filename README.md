# SOCKS5 Proxy Toggle

This is a simple Chrome extension that allows you to easily toggle a SOCKS5 proxy. It is particularly useful for developers who need to quickly switch between a direct connection and a proxy connection, for example, when using an SSH tunnel.

![](images/screen.png)

## Features

-   **Enable/Disable Proxy:** Quickly enable or disable the SOCKS5 proxy with a single click.
-   **Multiple Server Profiles:** Add, remove, and select from multiple proxy server configurations.
-   **Status Indicator:** The extension icon displays a badge to indicate whether the proxy is ON or OFF.
-   **Default Server:** Comes with a pre-configured default server at `127.0.0.1:5555`.

## How to Use

1.  **Configure your SOCKS5 proxy:** The extension is designed to work with a SOCKS5 proxy, for example, one created with an SSH tunnel. You can use the following command to create an SSH tunnel that listens on port 5555:

    ```sh
    ssh -D 5555 -C -N user@server
    ``` 

    You can also log the SSH connection for debugging purposes:

    ```sh
    ssh -D 5555 -C -N user@server \
      -o LogLevel=VERBOSE -E ~/ssh_socks.log
    # Tail it:
    tail -f ~/ssh_socks.log
    ```

2.  **Manage Servers:**
    -   Open the extension popup to see the list of servers.
    -   Use the "Add New Server" form to add a new proxy server profile.
    -   Select the server you want to use from the list.
    -   Click the "Remove" button to delete a server profile.

3.  **Toggle the Proxy:**
    -   Click the "Enable Proxy" button to enable the selected proxy server.
    -   When the proxy is enabled, the extension icon will show an "ON" badge, and the popup will close automatically.
    -   To disable the proxy, open the popup again and click the "Disable Proxy" button. The badge will change to "OFF".

## How to Install

1.  Clone this repository or download the source code.
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Enable "Developer mode" in the top right corner.
4.  Click on the "Load unpacked" button.
5.  Select the directory where you cloned or downloaded the source code.