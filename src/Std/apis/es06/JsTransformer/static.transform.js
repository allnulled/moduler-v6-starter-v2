static transform(source, transformer, toAst = false) {
  JsTransformer.confirmIsLoaded();
  const ast = Std.externals.AcornTools.parse(source, { sourceType: "unambiguous" });
  const result = transformer(ast, this);
  const transformedAst = result || ast;
  if (toAst) return transformedAst;
  return this.sourcify(transformedAst);
}