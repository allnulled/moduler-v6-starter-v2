{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".js");
  },
  icon: "telescope",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(fsview.$refs.editor_textarea.value, "js", {
      block: true,
      showLineNumbers: true,
    });
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: "Visualizado de código js",
      template: `<div><pre class="shj-lang-js">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "maximized",
    });
  },
}