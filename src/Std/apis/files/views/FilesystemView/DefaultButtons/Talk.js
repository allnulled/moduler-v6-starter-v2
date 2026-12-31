{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.match(/\.(md|txt)/g);
  },
  icon: "speech",
  click: async ({ fsview, event, area }) => {
    await Std.classes.ModuleLoader.load("Marked");
    let content = fsview.$refs.editor_textarea.value;
    if(fsview.$locals.location.endsWith(".md")) {
      return Std.classes.Speecher.showMarkdown(content);
    }
    return Std.classes.Speecher.show(content, false, Std.classes.Dialogs.findByElement(fsview.$el));
  },
}