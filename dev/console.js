console.clear();

const DevBinaryV7 = await Std.classes.ModuleLoader.load("DevBinaryV7");
console.log(DevBinaryV7);

const file = $moduler.normalizationOf("@/src/Std/apis/calendar/FastTaskParser/ejemplos.fts");
const path = require("path");
const onTouchFile = path.resolve(path.dirname(file), "onTouchDirectory.js");
const hasOnTouch = Std.classes.NodejsFilesystem.globalInstance.hasFile(onTouchFile);
if(!hasOnTouch) return -1;
const exportation = await DevBinaryV7.requireFresh(onTouchFile);
const module = await exportation;
if(typeof module === "function") {
  module();
}