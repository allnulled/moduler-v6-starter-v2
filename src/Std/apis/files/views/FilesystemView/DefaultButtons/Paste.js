{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isDirectory && !fsview.$locals.selected.length && fsview.$locals.copied.files.length;
  },
  icon: "clipboard-paste",
  click: async ({ fsview, event, area }) => {
    const isCut = fsview.$locals.copied.isCut;
    Copiar_o_mover_seleccion: {
      const allFiles = fsview.$locals.copied.files;
      const actionString = isCut ? "move" : "copy";
      Iterating_files:
      for(let index=0; index<allFiles.length; index++) {
        const fileObject = allFiles[index];
        const file = fileObject.path;
        const fileRow = await fsview.$locals.fs.crud.get("files", file);
        if(!fileRow) {
          console.log(`[*] File could not be pasted because it was not found: ${file}`);
          continue Iterating_files;
        }
        if(fileRow.path === file) {
          console.log(`[*] Same file will not do «${actionString}» and «paste»: ${file}`);
          continue Iterating_files;
        }
        const fileType = fileRow.type;
        const objectString = fileType === "file" ? "File" : "Directory";
        const methodName = `${actionString}${objectString}`;
        const filename = file.split("/").at(-1);
        const outputCopy = fsview.$locals.location ? $moduler._joinPaths([fsview.$locals.location, filename]) : filename;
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