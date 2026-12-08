module.exports = async function(file, options) {
  const { AnsiProfiles, NodejsFilesystem } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  silent.print(`[*] Calisthenically is being compiled...`);
  const nfs = await NodejsFilesystem.mount();
  await nfs.try.copyDirectory("@/src/www/apps/calisthenically", "@/dist/www/apps/calisthenically");
  silent.print(`[*] Calisthenically was compiled OK.`);
};