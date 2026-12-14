{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile && fsview.$locals.location.endsWith(".js");
  },
  icon: "play",
  click: ({ fsview }) => {
    const source = fsview.$refs.editor_textarea.value;
    let wrapper = "";
    wrapper += `const module = {exports:undefined};\n`;
    wrapper += `const __filename = ${JSON.stringify(fsview.$locals.location)};\n`;
    wrapper += `const __dirname = ${JSON.stringify($moduler._joinPaths([fsview.$locals.location, ".."]))};\n`;
    wrapper += `${source}`;
    window.eval(wrapper);
  },
}