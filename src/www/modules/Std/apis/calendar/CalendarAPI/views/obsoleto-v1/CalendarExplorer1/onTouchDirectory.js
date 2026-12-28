module.exports = async function(file, options) {
  En_todos_los_casos_porque_se_adjunta_a_Std_core: {
    const compileStd = await $moduler.import("@/dev/reactors/compileStd.js");
    await compileStd(file, options);
  }
}