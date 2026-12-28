class JsTransformer {

  static async loadLibraries () {
    await Std.classes.ModuleLoader.load("AcornTools");
  }

  static transform(source, transformer, toAst = false) {
    const ast = Babel.packages.parser.parse(source, {sourceType:"unambiguous"});
    const result = transformer(ast);
    const transformedAst = result || ast;
    if(toAst) return transformedAst;
    return this.sourcify(transformedAst);
  }

  static sourcify(ast) {
    const generator = Babel.packages.generator.default || Babel.packages.generator;
    return generator(ast, {comments:true}).code;
  }

}