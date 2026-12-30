class Markdowner {
  static extractPlainText_before(mdCodeOrAst) {
    $moduler.assert(Std.externals.marked, "Required to wait for «Std.classes.ModuleLoader.load('marked')» before on «Markdowner.extractPlainText»");
    console.log(mdCodeOrAst);
    const tokens = typeof mdCodeOrAst === "string" ? Std.externals.marked.lexer(mdCodeOrAst) : mdCodeOrAst;
    let output = "";
    for (const token of tokens) {
      if (token.type === "text" || token.type === "code") {
        output += token.text + " ";
      } else if (token.type === "codespan") {
        output += token.text + " ";
      } else if (token.type === "image") {
        output += token.text + " ";
      } else if (token.tokens) {
        output += this.extractPlainText(token.tokens);
      }
    }
    return output;
  }
  static extractPlainText_before2(mdCodeOrAst) {
    $moduler.assert(Std.externals.marked, "Required to wait for «Std.classes.ModuleLoader.load('marked')» before on «Markdowner.extractPlainText»");
    const tokens = typeof mdCodeOrAst === "string" ? Std.externals.marked.lexer(mdCodeOrAst) : mdCodeOrAst;
    const paragraph = tokens.find(token => token.type === "paragraph");
    if (!paragraph) return "";
    return paragraph.tokens.map(token => token.text || "").join("");
  }
  static extractPlainText(mdCodeOrAst) {
    $moduler.assert(Std.externals.marked, "Required to wait for «Std.classes.ModuleLoader.load('marked')» before on «Markdowner.extractPlainText»");
    const tokens = typeof mdCodeOrAst === "string" ? Std.externals.marked.lexer(mdCodeOrAst) : mdCodeOrAst;
    let output = "";
    for (const token of tokens) {
      if (token.type === "text" || token.type === "code" || token.type === "codespan") {
        output += token.text + " ";
      } else if (token.type === "image") {
        output += token.text + " ";
      } else if (token.tokens) {
        output += this.extractPlainText(token.tokens);
      } else if (token.items) {
        output += this.extractPlainText(token.items);
      }
    }
    return output;
  }
  static extractPlainText(mdCodeOrAst) {
    $moduler.assert(Std.externals.marked, "Required to wait for «Std.classes.ModuleLoader.load('marked')» before on «Markdowner.extractPlainText»");
    const tokens = typeof mdCodeOrAst === "string" ? Std.externals.marked.lexer(mdCodeOrAst) : mdCodeOrAst;
    let output = "";
    for (const token of tokens) {
      if (token.tokens) {
        output += this.extractPlainText(token.tokens);
      } else if (token.items) {
        output += this.extractPlainText(token.items);
      } else if (token.type === "text" || token.type === "code" || token.type === "codespan") {
        output += token.text + " ";
      } else if (token.type === "image") {
        output += token.text + " ";
      }
    }
    return output;
  }
}