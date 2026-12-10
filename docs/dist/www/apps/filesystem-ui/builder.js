module.exports = async function(file, options) {
  const { AnsiProfiles, NodejsFilesystem } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  silent.print(`[*] FileSystemUI Application is being compiled...`);
  const nfs = await NodejsFilesystem.mount();
  Copy_files: {
    await nfs.try.copyDirectory("@/src/www/apps/filesystem-ui", "@/dist/www/apps/filesystem-ui");
  }
  Paste_compilation: {
    const compilation = await Std.classes.CompilerV7.compile("@/src/www/apps/filesystem-ui/index.dist.js");
    await compilation.out.toDirectory("@/dist/www/apps/filesystem-ui", "index.dist");
  }
  silent.print(`[*] FileSystemUI Application was compiled OK.`);
};