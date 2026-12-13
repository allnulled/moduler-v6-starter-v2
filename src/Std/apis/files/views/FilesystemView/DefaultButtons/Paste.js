{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isDirectory && fsview.$locals.copied.files.length;
  },
  icon: "clipboard-paste",
  class: "background_blue_flat_1",
  click: async ({ fsview, event, area }) => {
    const currentDir = fsview.$locals.location;
    const isCut = fsview.$locals.copied.isCut;
    Copiar_o_mover_seleccion: {
      const copiedFiles = fsview.$locals.copied.files;
      const actionString = isCut ? "move" : "copy";
      Iterating_files:
      for(let index=0; index<copiedFiles.length; index++) {
        const fileRow = copiedFiles[index];
        const file = fileRow.path;
        if(!fileRow) {
          console.log(`[*] Missing file or directory will not do «${actionString}» and «paste»: ${file}`);
          continue Iterating_files;
        }
        if(currentDir === file) {
          console.log(`[*] Same directory will not do «${actionString}» and «paste»: ${file}`);
          continue Iterating_files;
        }
        const fileType = fileRow.type;
        const objectString = fileType === "file" ? "File" : "Directory";
        const methodName = `${actionString}${objectString}`;
        const filename = file.split("/").at(-1);
        const outputCopy = currentDir ? $moduler._joinPaths([currentDir, filename]) : filename;
        if(file === outputCopy) {
          console.log(`[*] Same file will not do «${actionString}» and «paste»: ${file}`);
          continue Iterating_files;
        }
        await fsview.$locals.fs[methodName](file, outputCopy);
      }
    }
    fsview.$locals.copied.files = [];
    fsview.$locals.copied.isCut = false;
    // fsview.clearSelectedRows();
    // area.refreshView();
    fsview.resetLocation();
  },
}