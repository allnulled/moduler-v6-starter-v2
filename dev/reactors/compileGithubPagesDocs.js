module.exports = async function(file, options) {
  const { AnsiProfiles, NodejsFilesystem } = Std.all;
  const [ silent ] = AnsiProfiles.asList(["silent"]);
  silent.print("[*] Copying «@/dist/www» to «@/docs»...");
  const distPath = $moduler.normalizationOf("@/dist/www");
  const outputPath = $moduler.normalizationOf("@/docs/dist/www");
  Que_te_pasa_a_ti: {
    (async() => {
      const nfs = await NodejsFilesystem.mount();
      await nfs.try.copyDirectory(distPath, outputPath);
      await nfs.try.writeDirectory("@/docs");
      await nfs.try.writeDirectory("@/docs/dist");
      await nfs.try.writeDirectory("@/docs/dist/www");
      silent.print("[*] Successfully compiled Github Pages at «@/docs»");
    })();
  }
};