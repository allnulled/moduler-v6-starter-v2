module.exports = async function(file, options) {
  if(file.endsWith(".css")) {
    const compileStd = await $moduler.import("@/dev/reactors/compileStd.js");
    await compileStd(file, options);

  }
}