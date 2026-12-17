module.exports = function(file, options) {
  (async function() {
    const DevBinaryV7 = await Std.classes.ModuleLoader.load("DevBinaryV7");
    const path = require("path");
    const onTouchFile = path.resolve(path.dirname(file), "onTouchDirectory.js");
    const hasOnTouch = await Std.classes.NodejsFilesystem.globalInstance.hasFile(onTouchFile);
    if(!hasOnTouch) return -1;
    Std.classes.AnsiProfiles.as("silent").print(`[*] Propagating «onTouchDirectory.js» of:`);
    const exportation = await DevBinaryV7.requireFresh(onTouchFile);
    const module = await exportation;
    Se_deja_ejecutar_en_paralelo: 
    if(typeof module === "function") {
      module(file, options);
    }
  })();
};