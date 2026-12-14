class SyntaxHighlighter {

  static framework = null;
  static theme = null;
  static async load() {
    if(this.framework) return false;
    const SpeedHighlight = await Std.classes.ModuleLoader.load("SpeedHighlight");
    this.framework = SpeedHighlight.framework;
    this.theme = SpeedHighlight.theme;
    return true;
  }

  static defaultOptions = {
    block: true,
    showLineNumbers: true,
  };

  static highlightByText(code, language, options = this.theme || this.defaultOptions) {
    $moduler.assert(this.framework, "Required to wait for «Std.classes.SyntaxHighlighter.load()» before calling to «SyntaxHighlighter.highlight»");
    $moduler.assert(typeof code === "string", "Required parameter «code» to be string on «SyntaxHighlighter.highlight»");
    $moduler.assert(typeof language === "string", "Required parameter «language» to be string on «SyntaxHighlighter.highlight»");
    $moduler.assert(typeof options === "object", "Required parameter «options» to be object on «SyntaxHighlighter.highlight»");
    return this.framework.highlightHTML(code, language, options);
  }

}