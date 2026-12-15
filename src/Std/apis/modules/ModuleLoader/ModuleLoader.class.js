class ModuleLoader {
  static state = { cache: {} };
  static loaders = {
    CompilerV7: () => $moduler.import("@/dist/www/modules/CompilerV7/CompilerV7.dist.js"),
    DevBinaryV7: () => $moduler.import("@/dist/www/modules/DevBinaryV7/DevBinaryV7.dist.js"),
    Refrescador: () => $moduler.import("@/dist/www/modules/Refrescador/Refrescador.dist.js"),
    SpeedHighlight: () => this.state.cache.SpeedHighlight = this.state.cache.SpeedHighlight || Promise.fromObject({
      framework: import($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/index.js")),
      theme: import($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/themes/default.js")),
      styles: new Promise(async ok => {
        await $moduler.constructor.includeStyle($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/themes/default.css"));
        await $moduler.constructor.includeStyle($moduler.normalizationOf("@/dist/www/external/SpeedHighlight-corrections/custom.css"));
        ok();
      }),
    }),
    Marked: () => typeof marked !== "undefined" ? marked : import($moduler.normalizationOf("@/dist/www/external/Marked/marked.js")),
  };
  static load(id) {
    $moduler.assert(id in this.loaders, `Module «${id}» has not a loader candidate on «ModuleLoader.load»`);
    const loader = this.loaders[id];
    return loader();
  }
}