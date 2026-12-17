module.exports = $moduler.import([
  "@/dist/www/external/CompilerV7/compiler-v7.dist.js",
], function() {
  return Std.all.DevBinaryV7 = Std.classes.DevBinaryV7 = class DevBinaryV7 {
  static utils = {
    findRootDirectoryFrom: async (file, target = "package.json") => {
  const fsp = require("fs").promises;
  const path = require("path");
  let dir = file;
  let dirBefore = null;
  let isSatisfied = false;
  do {
    dirBefore = dir;
    dir = path.dirname(dir);
    const fileTarget = `${dir}/${target}`;
    isSatisfied = await fsp.access(fileTarget).then(() => true).catch(() => false);
    if(isSatisfied) return dir;
  } while(dir !== dirBefore);
  return null;
},
  };
  static async loop (optionsBrute = {}) {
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
      staticDirectory: "@/dist/www",
      staticSlug: "/docs",
      socketsPath: "/socket/entry",
      // @OK:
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
    let ServerMetadata, Watcher;
    let Server, SocketServer, Application, Decorators, Settings;
    let Output;
    Setup_server: {
      ServerMetadata = await Std.classes.DevServer.start();
      ({ Server, SocketServer, Application, Decorators, Settings } = ServerMetadata);
    }
    Setup_watcher: {
      Watcher = require("chokidar").watch(options.target);
      Watcher.on("change", async (file) => {
        await Std.functions.triggerMethodIfExists(options, "onBeforeChange", { file, options, });
        await this.touch(file, options, {
          by: "DevBinary.loop",
          forLoop: Output,
          event: { file },
        });
        await Std.functions.triggerMethodIfExists(options, "onAfterChange", { file, options, });
      });
    }
    Output = { Watcher, ...ServerMetadata };
    return Output;
  }
}
  static async touch (file, options, context = {}) {
  let out = [];
  const picomatch = require("picomatch");
  const rootFile = $moduler.rootdirOf(file);
  let reactors;
  if(typeof options.reactors === "string") {
    reactors = Std.functions.requireNewly($moduler.normalizationOf(options.reactors));
    if(typeof reactors === "function") {
      reactors = await reactors(file, options, { action: "touch" });
    }
  } else {
    reactors = options.reactors;
  }
  // console.log("[*] Current reactors:", reactors);
  Validate_reactors: {
    $moduler.assert(Array.isArray(reactors), "Parameter «options.reactors» must be string or array on «DevBinaryV7.touch»");
    for(let index=0; index<reactors.length.length; index++) {
      const reactor = reactors.length[index];
      $moduler.assert(typeof reactor === "object", `Parameter «options.reactors» at index «${index}» must be object on «DevBinaryV7.touch»`);
      $moduler.assert(typeof reactor.from === "string", `Property «from» at parameter «options.reactors» at index «${index}» must be string on «DevBinaryV7.touch»`);
      $moduler.assert(typeof reactor.do === "function", `Property «do» at parameter «options.reactors» at index «${index}» must be function on «DevBinaryV7.touch»`);
    }
  }
  Std.classes.AnsiProfiles.as("silent:1").print(`[*] DevBinaryV7 touches «${rootFile}»`);
  Iterating_reactors:
  for(let index=0; index<reactors.length; index++) {
    const reactor = reactors[index];
    if(!picomatch.isMatch(rootFile, ...(reactor.from ? [reactor.from] : []))) {
      continue Iterating_reactors;
    }
    let result = reactor.do(file, options, context);
    if(reactor.isAsync) {
      result = await result;
    }
    out = out.concat([ result ]);
  }
  return out;
}
  static injectStd () {
  if(typeof Std !== "undefined") return Std;
  return $moduler.import("@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.last-backup.js");
}
  static requireFresh (file) {
  delete require.cache[require("path").resolve(file)];
  return require(file);
}
  static requireFreshFromSource (file, injections = {}) {
  return new (async function() {}.constructor)(...Object.keys(injections), require("fs").readFileSync(file).toString())(...Object.values(injections));
}
  static callFreshFromSource (file, injections = {}) {
  const callback = new (async function() {}.constructor)(...Object.keys(injections), require("fs").readFileSync(file).toString());
  return callback(...Object.values(injections));
}
};
});