{
  condition: function (fsview) {
    if(fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".js")) return true;
    if(fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length === 1 && fsview.$locals.selected[0].path.endsWith(".js")) return true;
    return false;
  },
  class: "background_green_flat_1",
  icon: "play",
  click: async ({ fsview }) => {
    const isActionByFile = fsview.$locals.locationInfo.isFile;
    const source = isActionByFile ? fsview.$refs.editor_textarea?.value : await fsview.$locals.fs.readFile(fsview.$locals.selected[0].path);
    let wrapper = "";
    wrapper += `const module = {exports:undefined};\n`;
    wrapper += `${source}`;
    window.eval(wrapper);
  },
}