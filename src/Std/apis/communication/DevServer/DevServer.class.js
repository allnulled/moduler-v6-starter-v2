class DevServer {
  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.InstantiableInterface,
    ], this);
  }
  static start(settingsOverrider = {}) {
    return new Promise(async resolve => {
      const { Ansi, AnsiProfiles } = Std.all;
      const [silent] = AnsiProfiles.asList(["silent"]);
      // console.clear();
      silent.print("[*] New DevServer is being started...");
      const devSettings = await $moduler.import("@/dev/settings.js");
      const Settings = Object.assign({}, devSettings, settingsOverrider);
      const express = require("express");
      const http = require("http");
      const socketio = require("socket.io");
      const Application = express();
      const Server = http.createServer(Application);
      const SocketServer = new socketio.Server(Server, {
        path: "/socket/entry",
        cors: {
          origin: "*"
        }
      });
      const Decorators = [];
      const DevServer = this.new.config({
        Server,
        SocketServer,
        Application,
        Decorators,
        Settings,
      });
      Static_server: {
        Decorators.push({
          name: "Static Github Pages docs emulator",
          onLoad() {
            Application.use("/docs", express.static($moduler.normalizationOf("@/docs")));
          },
          onListening() {
            console.log(` - Static site: ${Ansi.style("cyan").text(`http://127.0.0.1:${Settings.port}/docs/index.html`)}`);
          }
        });
      }
      Socket_server: {
        Decorators.push({
          name: "Socket.io server for interactive events",
          onLoad() {
            SocketServer.on("connection", (SocketClient) => {
              Ansi.style("silent").print(`[*] New socket client connected: (${SocketClient.id})`);
              SocketClient.on("message", (message) => {
                Ansi.style("silent").print(`[*] Message sent from socket client: (${SocketClient.id}) ${message}`);
                SocketServer.emit("message", message);
              });
              SocketClient.on("disconnect", () => {
                Ansi.style("silent").print(`[*] Old socket client disconnected: (${SocketClient.id})`);
              });
            });
          },
          onListening() {
            console.log(` - Socket.io:   ${Ansi.style("cyan").text(`http://127.0.0.1:${Settings.port}/socket/entry`)}`);
          }
        });
      }
      Mount_application: {
        Decorators.forEach(it => it.onLoad());
      }
      Start_server: {
        Server.listen(Settings.port, () => {
          silent.print("[*] New server is running at port: " + Settings.port);
          Decorators.forEach(it => it.onListening());
          resolve(DevServer);
        });
      };
    });


  }
}