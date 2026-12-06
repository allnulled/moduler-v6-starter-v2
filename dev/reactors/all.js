module.exports = function (file, options) {
  const { injections } = options;
  const { DevBinaryV7, CompilerV7, Std } = injections;
  const pathOf = {
    target: $moduler.rootdir,
    compileStd: $moduler.normalizationOf("@/dev/reactors/compileStd.js"),
    testStd: $moduler.normalizationOf("@/dev/reactors/testStd.js"),
    compileCompilerV7: $moduler.normalizationOf("@/dev/reactors/compileCompilerV7.js"),
    compileDevBinaryV7: $moduler.normalizationOf("@/dev/reactors/compileDevBinaryV7.js"),
    compileSettings: $moduler.normalizationOf("@/dev/reactors/compileSettings.js"),
    compileGithubPagesDocs: $moduler.normalizationOf("@/dev/reactors/compileGithubPagesDocs.js"),
    consoleFile: $moduler.normalizationOf("@/dev/console.js"),
  };
  const getContext = function(file) {
    return {
      rootFile: $moduler.rootdirOf(file),
      __filename: file,
      __dirname: require("path").dirname(file),
      require: require,
      injections,
    };
  };
  return [{
    from: "@/dev/console.js",
    do: (file) => DevBinaryV7.requireFreshFromSource(file)(file, getContext(file)),
  }, {
    from: "@/dev/settings.js",
    do: (file) => DevBinaryV7.requireFresh(pathOf.compileSettings)(file, getContext(file)),
  }, {
    from: "@/src/Std/**/*.{js,css,html}",
    do: (file) => DevBinaryV7.requireFresh(pathOf.compileStd)(file, getContext(file)),
  }, {
    from: "@/test/unit/std/feature/**/*.js",
    do: (file) => DevBinaryV7.requireFresh(pathOf.testStd)(file, getContext(file)),
  }, {
    from: "@/src/www/modules/CompilerV7/**/*.js",
    do: (file) => DevBinaryV7.requireFresh(pathOf.compileCompilerV7)(file, getContext(file)),
  }, {
    from: "@/src/www/modules/DevBinaryV7/**/*.js",
    do: (file) => DevBinaryV7.requireFresh(pathOf.compileDevBinaryV7)(file, getContext(file)),
  }, {
    from: "@/**/*.run.js",
    do: (file) => DevBinaryV7.requireFreshFromSource(file)(file, getContext(file)),
  }, {
    from: "@/dist/**/*.js",
    do: (file) => DevBinaryV7.requireFresh(pathOf.compileGithubPagesDocs)(file, getContext(file)),
  }];
};