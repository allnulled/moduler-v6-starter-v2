static sourcify(ast) {
  JsTransformer.confirmIsLoaded();
  return Std.externals.AcornTools.generate(ast, { comments: true });
}