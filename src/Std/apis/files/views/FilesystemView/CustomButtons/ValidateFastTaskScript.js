{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".fts");
  },
  icon: "file-check",
  class: "",
  click: async ({ fsview, event }) => {
    const filename = fsview.$locals.location.split("/").at(-1);
    const content = fsview.$refs.editor_textarea.value;
    const FastTaskParser = await Std.classes.ModuleLoader.load("FastTaskParser");
    let ast, astError;
    try {
      ast = FastTaskParser.parse(content);
    } catch (error) {
      astError = error;
    }
    if(astError) {
      Std.objects.GlobalToastPort.log({
        title: "Syntax error in *.fts",
        message: `SyntaxError: ${astError.message}`,
        footer: `Located at: ${astError.location.start.offset}|${astError.location.start.line}:${astError.location.start.column}`,
        timeout: 5000,
      });
      return;
    }
    const astJson = JSON.stringify(ast, null, 2);
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(astJson, "json", {
      block: true,
      showLineNumbers: true,
    });
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: `AST de *.fts: ${filename}`,
      template: `<div><pre class="shj-lang-json">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "maximized",
    });
  },
}