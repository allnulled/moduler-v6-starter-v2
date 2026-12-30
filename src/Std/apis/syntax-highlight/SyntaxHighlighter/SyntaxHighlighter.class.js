class SyntaxHighlighter {

  static framework = null;
  static theme = null;
  static async load() {
    if(this.framework) return false;
    const [framework, theme] = await Promise.all([
      import($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/index.js")),
      import($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/themes/default.js")),
    ]);
    await new Promise(async (resolve, reject) => {
      try {
        await $moduler.constructor.includeStyle($moduler.normalizationOf("@/dist/www/external/SpeedHighlight/themes/default.css"));
        await $moduler.constructor.includeStyle($moduler.normalizationOf("@/dist/www/external/SpeedHighlight-corrections/custom.css"));
        resolve();
      } catch (error) {
        reject(error);
      }
    });
    this.framework = framework;
    this.theme = theme;
    return true;
  }

  static defaultOptions = {
    block: true,
    showLineNumbers: true,
  };

  static highlightByText(code, language, options = this.theme || this.defaultOptions) {
    $moduler.assert(this.framework, "Required to wait for «Std.classes.SyntaxHighlighter.load()» before calling to «SyntaxHighlighter.highlight*»");
    $moduler.assert(typeof code === "string", "Required parameter «code» to be string on «SyntaxHighlighter.highlight»");
    $moduler.assert(typeof language === "string", "Required parameter «language» to be string on «SyntaxHighlighter.highlight»");
    $moduler.assert(typeof options === "object", "Required parameter «options» to be object on «SyntaxHighlighter.highlight»");
    return this.framework.highlightHTML(code, language, options);
  }

  static async showHighlightedCodeOf(code, lang = "js", element = false, overriders = {}) {
    let superdialog = false;
    if(element) {
      superdialog = Std.classes.Dialogs.findByElement(element);
    }
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(code, "js", {
      block: true,
      showLineNumbers: true,
    });
    const dialogParams = {
      title: `Visualizado de código ${lang}`,
      template: `<div class=""><pre class="shj-lang-${lang}">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "big",
      ...overriders,
    };
    return await superdialog ? superdialog.openSubdialog(dialogParams) : Std.classes.Dialogs.open(dialogParams);
  }

}