module.exports = async function(file, options) {
  const fsp = require("fs").promises;
  const { AnsiProfiles, NodejsFilesystem } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  silent.print("[*] Copying «@/dist/www» to «@/docs»...");
  const distPath = $moduler.normalizationOf("@/dist/www");
  const outputPath = $moduler.normalizationOf("@/docs/dist/www");
  await fsp.cp(distPath, outputPath, { recursive: true });
  const nfs = await NodejsFilesystem.mount();
  nfs.try.writeDirectory("@/docs");
  nfs.try.writeDirectory("@/docs/dist");
  nfs.try.writeDirectory("@/docs/dist/www");
  silent.print("[*] Successfully compiled Github Pages at «@/docs»");
};