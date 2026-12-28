module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] JavaScript entry file is being compiled: ${$moduler.rootdirOf(file)}`);
  const path = require("path");
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  const inputRootpath = $moduler.rootdirOf(file);
  const outputRootpath = inputRootpath.replace(/^@\/src\/www\//g, "@/dist/www/");
  const outputFile = $moduler.normalizationOf(outputRootpath);
  const outputFilename = path.basename(outputFile);
  const outputDir = path.dirname(outputFile);
  Compilation: {
    compilation = await CompilerV7.compile(file);
    outputation = await compilation.out.toDirectory(outputDir, outputFilename.replace(/\.entry\.js$/g, ".distr.js"));
  }
  Std.classes.AnsiProfiles.as("silent").print(`[*] JavaScript entry file was successfully compiled at «${outputRootpath}»`);
};