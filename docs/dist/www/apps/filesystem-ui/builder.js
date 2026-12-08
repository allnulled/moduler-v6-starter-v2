module.exports = async function(file, options) {
  const { AnsiProfiles, NodejsFilesystem } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  silent.print(`[*] FileSystemUI Application is being compiled...`);
  const nfs = await NodejsFilesystem.mount();
  await nfs.try.copyDirectory("@/src/www/apps/filesystem-ui", "@/dist/www/apps/filesystem-ui");
  silent.print(`[*] FileSystemUI Application was compiled OK.`);
};