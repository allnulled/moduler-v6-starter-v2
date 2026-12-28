const esbuild = require("esbuild");
const fs = require("fs");
const bundle = async function() {
  const result = await esbuild.build({
    entryPoints: ["AcornTools.bundlable.js"],
    bundle: true,
    write: false,
    format: "iife",
    minify: false,
    globalName: "AcornTools",
  });
  const source = result.outputFiles[0].text;
  await fs.promises.writeFile("AcornTools.bundled.js", source.replace("var AcornTools = ", ""));
};
bundle();