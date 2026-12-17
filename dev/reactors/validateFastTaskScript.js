module.exports = async function(file, options) {
  const rootpath = $moduler.rootdirOf(file);
  Std.classes.AnsiProfiles.as("silent").print(`[*] Validating FastTaskScript of: «${rootpath}»`);
  const contents = await Std.classes.NodejsFilesystem.globalInstance.readFile(file);
  const ast = Std.parsers.fasttasklang.parse(contents);
  Std.objects.GlobalToastPort.log(`File «${file.split("/").at(-1)}» is valid FastTaskScript`);
};