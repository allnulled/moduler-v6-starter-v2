module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] PEGjs file is being compiled...`);
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  const outputFile = file.replace(/\.entry\.pegjs$/g, ".pegjs.dist.js");
  $moduler.assert(outputFile !== file, "Only files ending with «*.entry.pegjs» will be compiled");
  const outputRootpath = $moduler.rootdirOf(outputFile);
  const content = await Std.classes.NodejsFilesystem.globalInstance.readFile(file);
  const parserSource = Std.parsers.peggy.generate(content, { output: "source", format: "umd" });
  await Std.classes.NodejsFilesystem.globalInstance.writeFile(outputFile, parserSource, "utf8");
  Std.classes.AnsiProfiles.as("silent").print(`[*] PEGjs file was successfully compiled at «${outputRootpath}»`);
};