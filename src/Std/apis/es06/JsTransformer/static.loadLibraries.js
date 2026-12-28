static loadLibraries() {
  if (Std.externals.AcornTools) return true;
  return Std.classes.ModuleLoader.load("AcornTools");
}