class JsTransformer {
  /*$compiler.inject.source("./static.loadLibraries.js")*/
  static ScriptMemoryController = $compiler.inject.source("./ScriptMemory/ScriptMemoryController.class.js");
  static utils = {
    confirmIsLoaded: $compiler.inject.source("./static.utils.confirmIsLoaded.js"),
    findCalls: $compiler.inject.source("./static.utils.findCalls.js"),
  };
  /*$compiler.inject.source("./static.transform.js")*/
  /*$compiler.inject.source("./static.sourcify.js")*/
}