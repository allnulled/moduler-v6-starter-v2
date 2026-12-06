module.exports = async function main() {
  const { Ansi, AnsiProfiles } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  // console.clear();
  silent.print("[*] StarterV2 is starting static server...");
  const express = require("express");
  const Application = express();
  const AppDecorators = [];
  Decorate_application: {
    AppDecorators.push({
      name: "Static Github Pages docs emulator",
      onLoad() {
        Application.use("/docs", express.static($moduler.normalizationOf("@/docs")));
      },
      onListening() {
        console.log(` - Static: ${Ansi.style("cyan").text(`http://127.0.0.1:${settings.port}/docs`)}`);
      }
    });
  }
  Mount_application: {
    AppDecorators.forEach(it => it.onLoad());
  }
  const settings = await $moduler.import("@/dev/settings.js");
  Start_server: {
    Application.listen(settings.port, () => AppDecorators.forEach(it => it.onListening()));
  }
};