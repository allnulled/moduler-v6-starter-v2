{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && (fsview.$locals.selected.length === 1);
  },
  icon: "text-cursor",
  click: async ({ fsview }) => {
    const selection = [].concat(fsview.$locals.selected);
    const fileObject = selection[0];
    const fileOrigin = fileObject.path;
    const fileParts = fileOrigin.split("/");
    const fsdialog = fsview.$locals.dynamicView.$attrs.dialog;
    const methodName = fileObject.type === "file" ? "moveFile" : "moveDirectory";
    const idiomaType = fileObject.type === 'file' ? 'fichero' : 'directorio';
    const subdialog = await fsdialog.openSubdialog({
      title: `Renombrar ${ idiomaType }`,
      template: `<div class="pad_4">
        <div>Nuevo nombre para el ${ idiomaType }: </div>
        <input v-model="currentName" v-focus ref="control" v-on:keypress.enter="() => $std.views.DialogView.static.findDialogFrom($el).accept(currentName)" />
        <div class="pad_top_4">Recuerda que hablamos de:</div>
        <input class="border_none" disabled="true" :value="currentFile" />
      </div>`,
      data: { selection, currentName: fileParts.at(-1), cancel:0, currentFile: fileOrigin },
      mounted() {
        const c = this.$refs.control;
        c.selectionStart = 0;
        c.selectionEnd = -1;
      },
      size: "medium-small",
      layout: "scrollable",
      buttons: "Renombrar=currentName|Cancelar=cancel",
    });
    const newName = await subdialog.promise;
    if(!newName) return;
    Renombrar_fichero: {
      const fileDir = fileParts.splice(0, fileParts.length-1).join("");
      const fileDestination = fileDir ? $moduler._joinPaths([fileDir, newName]) : newName;
      await fsview.$locals.fs[methodName](fileOrigin, fileDestination);
      await fsview.resetLocation();
    }
  },
}