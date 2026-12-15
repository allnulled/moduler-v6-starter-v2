{
  condition: function (fsview, { syncEventContext }) {
    return fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
  },
  class: "background_red_flat_1",
  icon: "trash",
  click: async ({ fsview, event, area }) => {
    const selection = [].concat(fsview.$locals.selected);
    const fsdialog = fsview.$locals.dynamicView.$attrs.dialog;
    const subdialog = await fsdialog.openSubdialog({
      title: "Eliminar ficheros y directorios",
      template: `<div class="pad_4">
        <div>¿Estás seguro de eliminar los siguientes {{ selection.length }} ficheros o directorios?</div>
        <ol>
          <li v-for="file, fileIndex in selection" v-bind:key="'nodo_' + fileIndex">
            {{ file.type === 'file' ? '📄' : '📂' }} {{ file.path }}
          </li>
        </ol>
      </div>`,
      data: { selection, accept:1, cancel:0 },
      size: "medium-small",
      layout: "centered",
      buttons: [{
        click: function(event, dialog) {
          dialog.accept(1);
        },
        text: "Sí, eliminar",
        classes: "background_red_flat_1",
      }, {
        click: function(event, dialog) {
          dialog.close();
        },
        text: "Cancelar",
      }],
    });
    const confirmation = await subdialog.promise;
    if(confirmation === 1) {
      const deletePromises = [];
      Eliminar_seleccion: {
        for(let index=0; index<selection.length; index++) {
          const { path: filepath, type: filetype } = selection[index];
          const action = filetype === "file" ? "deleteFile" : "deleteDirectory";
          const promise = fsview.$locals.fs[action](filepath);
          deletePromises.push(promise);
        }
        await Promise.all(deletePromises);
      }
    }
    fsview.clearSelectedRows();
    fsview.resetLocation()
  },
}