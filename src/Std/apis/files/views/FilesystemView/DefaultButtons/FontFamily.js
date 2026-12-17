{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isFile;
  },
  icon: "type",
  click: ({ fsview, event, area }) => {
    const editorStyle = fsview.$refs.editor_textarea.style;
    const currentFont = editorStyle.fontFamily || "monospace";
    if(currentFont === "monospace") {
      editorStyle.fontFamily = "Arial";
    } else {
      editorStyle.fontFamily = "monospace";
    }
  },
}