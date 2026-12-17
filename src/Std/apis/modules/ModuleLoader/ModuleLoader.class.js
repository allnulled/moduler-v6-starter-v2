class ModuleLoader {
  static state = { cache: {} };
  static loaders = {
    CompilerV7: () => $moduler.import("@/dist/www/external/CompilerV7/compiler-v7.dist.js"),
    DevBinaryV7: () => $moduler.import("@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.js"),
    Refrescador: () => $moduler.import("@/dist/www/external/Refrescador/refrescador.dist.js"),
    Marked: () => typeof marked !== "undefined" ? marked : import($moduler.normalizationOf("@/dist/www/external/Marked/marked.js")),
    SyntaxHighlight: () => $moduler.import("@/dist/www/external/Std/SyntaxHighlight/SyntaxHighlight.entry.js"),
    FastTaskParser: async () => await $moduler.import("@/dist/www/external/FastTaskParser/FastTaskParser.pegjs.dist.js"),
    StdCalendarAPI: async () => await $moduler.import("@/dist/www/external/Std/Calendar/CalendarAPI.entry.js"),
  };
  static load(id) {
    $moduler.assert(id in this.loaders, `Module «${id}» has not a loader candidate on «ModuleLoader.load»`);
    const loader = this.loaders[id];
    return loader.call(this);
  }
}