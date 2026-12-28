module.exports = function (file, options) {
  const { injections } = options;
  const { DevBinaryV7, CompilerV7, Std } = injections;
  const pathOf = {
    target: $moduler.rootdir,
    // Operaciones más troncales o globales:
    compileStd: $moduler.normalizationOf("@/dev/reactors/compileStd.js"),
    testStd: $moduler.normalizationOf("@/dev/reactors/testStd.js"),
    compileCompilerV7: $moduler.normalizationOf("@/dev/reactors/compileCompilerV7.js"),
    compileDevBinaryV7: $moduler.normalizationOf("@/dev/reactors/compileDevBinaryV7.js"),
    compileSettings: $moduler.normalizationOf("@/dev/reactors/compileSettings.js"),
    compileGithubPagesDocs: $moduler.normalizationOf("@/dev/reactors/compileGithubPagesDocs.js"),
    refreshBrowserByDevBinaryV7: $moduler.normalizationOf("@/dev/reactors/refreshBrowserByDevBinaryV7.js"),
    compileJsEntry: $moduler.normalizationOf("@/dev/reactors/compileJsEntry.js"),
    compilePegjsEntry: $moduler.normalizationOf("@/dev/reactors/compilePegjsEntry.js"),
    consoleFile: $moduler.normalizationOf("@/dev/console.js"),
    propagateOnTouchDirectory: $moduler.normalizationOf("@/dev/reactors/propagateOnTouchDirectory.js"),
    // Operaciones más concretas:
    compileCalendarAPI: $moduler.normalizationOf("@/dev/reactors/compileCalendarAPI.js"),
    distributeAppOfCalisthenically: $moduler.normalizationOf("@/src/www/apps/calisthenically/builder.js"),
    distributeAppOfFileSystemUI: $moduler.normalizationOf("@/src/www/apps/filesystem-ui/builder.js"),
    distributeFastTaskParser: $moduler.normalizationOf("@/dev/reactors/distributeFastTaskParser.js"),
  };
  const getContext = function(file, localInjections = {}) {
    return {
      ...localInjections,
      rootFile: $moduler.rootdirOf(file),
      __filename: file,
      __dirname: require("path").dirname(file),
      require: require,
      injections,
    };
  };
  return [{
    from: "@/dev/console.js",
    do: async (file) => {
      try {
        await DevBinaryV7.requireFreshFromSource(file, getContext(file));
      } catch (error) {
        console.log(error);
      }
    }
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
    from: "@/src/www/apps/calisthenically/**/*.{html,css,js}",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.distributeAppOfCalisthenically)(file, getContext(file))
  }, {
    from: "@/src/www/apps/filesystem-ui/**/*.{html,css,js}",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.distributeAppOfFileSystemUI)(file, getContext(file))
  }, {
    from: "@/**/*.run.js",
    do: async (file) => {
      try {
        delete $moduler.modules[file];
        const result = await $moduler.import(file);
        if(typeof result === "function") await result(file, getContext(file));
      } catch (error) {
        console.log(error);
      }
    },
  }, {
    from: "@/dist/**/*.js",
    do: async (file, options, context) => {
      await DevBinaryV7.requireFresh(pathOf.compileGithubPagesDocs)(file, getContext(file));
      await DevBinaryV7.requireFresh(pathOf.refreshBrowserByDevBinaryV7)(file, getContext(file, { context }));
    }
  }, {
    from: "@/docs/*",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.refreshBrowserByDevBinaryV7)(file, getContext(file, { context })),
  }, {
    from: "@/src/**/*.entry.pegjs",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.compilePegjsEntry)(file, getContext(file)),
  }, {
    from: "@/src/**/*.*",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.propagateOnTouchDirectory)(file, getContext(file)),
  }, {
    from: "@/src/www/modules/Std/apis/calendar/CalendarAPI/**/*.{html,css,js,pegjs}",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.compileCalendarAPI)(file, getContext(file)),
  }, {
    from: "@/src/Std/apis/calendar/FastTaskParser/FastTaskParser.pegjs.dist.js",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.distributeFastTaskParser)(file, getContext(file)),
  }, {
    from: "@/src/www/**/*.entry.js",
    do: (file, options, context) => DevBinaryV7.requireFresh(pathOf.compileJsEntry)(file, getContext(file)),
  }];
};