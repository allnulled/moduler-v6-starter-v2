{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isFile;
  },
  icon: "a-large-small",
  click: ({ fsview, event, area }) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const isMinus = event.clientX >= rect.left + rect.width / 2;
    const editorStyle = fsview.$refs.editor_textarea.style;
    const currentSize = editorStyle.fontSize || "10px";
    console.log(currentSize);
    const isParseable = (/^[0-9]+px$/g).test(currentSize);
    if(!isParseable) {
      editorStyle.fontSize = "10px";
    } else {
      const size = parseInt(currentSize.replace("px", ""));
      editorStyle.fontSize = `${size+(isMinus ? -1 : 1)}px`;
    }
  },
}