{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isDirectory && !fsview.$locals.selected.length && fsview.$locals.copied.files.length;
  },
  icon: "clipboard-paste",
  click: async ({ fsview, event, area }) => {
    console.log(fsview.$locals.location);
    console.log(fsview.$locals.copied.files);
    const isCut = fsview.$locals.copied.isCut;
    Copiar_o_mover_seleccion: {
      const allFiles = fsview.$locals.copied.files;
      const actionString = isCut ? "move" : "copy";
      for(let index=0; index<allFiles.length; index++) {
        const file = allFiles[index];
        const fileRow = await fsview.$locals.fs.crud.get("files", file);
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