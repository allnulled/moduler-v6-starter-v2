{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".html");
  },
  icon: "telescope",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(fsview.$refs.editor_textarea.value, "html", {
      block: true,
      showLineNumbers: true,
    });
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: "Visualizado de código html",
      template: `<div><pre class="shj-lang-html">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "maximized",
    });
  },
}