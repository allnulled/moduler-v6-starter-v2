class ModuleLoader {
  static state = { cache: {} };
  static loaders = {
    CompilerV7: () => $moduler.import("@/dist/www/external/CompilerV7/compiler-v7.dist.js"),
    DevBinaryV7: () => $moduler.import("@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.js"),
    Refrescador: () => $moduler.import("@/dist/www/external/Refrescador/refrescador.dist.js"),
    Marked: async () => {
      if(typeof marked !== "undefined") return marked;
      await import($moduler.normalizationOf("@/dist/www/external/Marked/marked.js"));
      return Std.externals.marked = marked;
    },
    SyntaxHighlight: async () => Std.externals.SyntaxHighlight = await import($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/index.js")),
    FastTaskParser: async () => await $moduler.import("@/dist/www/external/FastTaskParser/FastTaskParser.pegjs.dist.js"),
    StdCalendarAPI: async () => await $moduler.import("@/dist/www/modules/Std/apis/calendar/CalendarAPI/CalendarAPI.distr.js"),
    AcornTools: async () => await $moduler.import("@/dist/www/modules/Std/apis/es06/AcornTools/AcornTools.distr.js"),
    Eruda: async (parameters = {}) => {
      const eruda = Std.externals.Eruda = await $moduler.import("@/dist/www/external/Eruda/eruda.js");
      await eruda.init({
        ...parameters,
      });
      return eruda;
    },
  };
  static load(id, parameters = {}) {
    $moduler.assert(id in this.loaders, `Module «${id}» has not a loader candidate on «ModuleLoader.load»`);
    const loader = this.loaders[id];
    return loader.call(this, parameters);
  }
}