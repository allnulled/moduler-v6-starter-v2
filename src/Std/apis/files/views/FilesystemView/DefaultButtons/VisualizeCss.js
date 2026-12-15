{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".css");
  },
  icon: "telescope",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(fsview.$refs.editor_textarea.value, "css", {
      block: true,
      showLineNumbers: true,
    });
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: "Visualizado de código css",
      template: `<div><pre class="shj-lang-css">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "maximized",
    });
  },
}