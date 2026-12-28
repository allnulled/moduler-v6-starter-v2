const esbuild = require("esbuild");
const fs = require("fs");
const bundle = async function() {
  const result = await esbuild.build({
    entryPoints: ["BabelTools.bundlable.js"],
    bundle: true,
    write: false,
    format: "iife",
    minify: false, // true
  });
  const source = result.outputFiles[0].text;
  await fs.promises.writeFile("BabelTools.bundled.js", `module.exports = $moduler.export("#BabelTools", function() {
  return ${source}
});`);
};
bundle();