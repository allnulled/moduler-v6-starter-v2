module.exports = Std.externals.AcornTools || $moduler.export("#AcornTools", function() {
  return Std.externals.AcornTools = $compiler.inject.source("./AcornTools.bundled.js")
});