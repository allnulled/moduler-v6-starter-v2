{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".md");
  },
  icon: "telescope",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.SyntaxHighlighter.load();
    const highlightedCode = await Std.classes.SyntaxHighlighter.highlightByText(fsview.$refs.editor_textarea.value, "md", {
      block: true,
      showLineNumbers: true,
    });
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: "Visualizado de código markdown",
      template: `<div><pre class="shj-lang-md">${ highlightedCode }</pre></div>`,
      cssClasses: "visualizer_dialog",
      data: { highlightedCode },
      size: "maximized",
    });
  },
}