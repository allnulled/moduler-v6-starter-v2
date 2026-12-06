static loop (optionsBrute = {}) {
  let options;
  const [info, silent] = Std.classes.AnsiProfiles.as(["info","silent"]);
  Define_options: {
    options = Object.assign({}, {
      target: null,
      reactors: [{
        from: "**/*",
        do: function(file) {
          console.log("[!] You should be setting manually the reactors for the DevBinaryV7.loop: [{from:string|[],do:function(file:string) => any");
        }
      }],
      // Server options:
      port: 4004,
      staticDirectory: "dist/www",
      staticUrlPrefix: "/",
      socketEvent: "filetouch",
      socketPayload: false,
      onStart: null,
      onBeforeChange: null,
      onAfterChange: null,
    }, optionsBrute);
  }
  Validate_options: {
    $moduler.assert(typeof options.target === "string", `Required «options.target» to be string on «DevBinaryV7.loop»`);
    $moduler.assert(typeof options.target === "string", `Required «options.target» to be string on «DevBinaryV7.loop»`);
  }
  Start_watcher: {
    info.print("[*] DevBinaryV7 looping on: " + options.target);
    const watcher = require("chokidar").watch(options.target);
    watcher.on("change", async (file) => {
      await Std.functions.triggerMethodIfExists(options, "onBeforeChange", { file, options, });
      await this.touch(file, options);
      await Std.functions.triggerMethodIfExists(options, "onAfterChange", { file, options, });
    });
    return { watcher };
  }
}