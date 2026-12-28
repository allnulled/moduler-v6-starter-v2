{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".js");
  },
  icon: "telescope",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.SyntaxHighlighter.load();
    Std.classes.SyntaxHighlighter.showHighlightedCodeOf(fsview.$refs.editor_textarea.value, "js", event.target);
  },
}