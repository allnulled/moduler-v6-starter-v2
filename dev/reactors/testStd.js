module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] Std is running test...`);
  return await require($moduler.normalizationOf("@/test/unit/std/run.js"))(options);
};