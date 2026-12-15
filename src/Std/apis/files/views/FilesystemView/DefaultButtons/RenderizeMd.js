{
  condition: function (fsview) {
    const { location: file, locationInfo, selected } = fsview.$locals;
    return (locationInfo.isFile && file.endsWith(".md")) || (locationInfo.isDirectory) && (selected.length === 1) && selected[0].path.endsWith(".md");
  },
  icon: "rainbow",
  class: "",
  click: async ({ fsview, event }) => {
    await Std.classes.ModuleLoader.load("Marked");
    const { locationInfo } = fsview.$locals;
    const source = locationInfo.isDirectory ? await fsview.$locals.fs.readFile(fsview.$locals.selected[0].path) : fsview.$refs.editor_textarea.value;
    const htmlOutput = await marked.parse(source);
    Std.classes.Dialogs.findByElement(event.target).openSubdialog({
      title: "Visualizado de código markdown",
      template: `<div class="pad_horizontal_4">${htmlOutput}</div>`,
      cssClasses: "visualizer_dialog",
      data: {},
      size: "maximized",
    });
  },
}