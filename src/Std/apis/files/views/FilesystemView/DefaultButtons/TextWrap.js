{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isFile;
  },
  icon: "text-wrap",
  click: ({ fsview, event, area }) => {
    const editorStyle = fsview.$refs.editor_textarea.style;
    const currentFont = editorStyle.whiteSpace || "nowrap";
    if(currentFont === "nowrap") {
      editorStyle.whiteSpace = "normal";
    } else {
      editorStyle.whiteSpace = "nowrap";
    }
  },
}