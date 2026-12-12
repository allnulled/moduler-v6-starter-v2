{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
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
            {{ file }}
          </li>
        </ol>
      </div>`,
      data: { selection, accept:1, cancel:0 },
      size: "medium-small",
      layout: "centered",
      buttons: "Sí, eliminar=accept|Cancelar=cancel",
    });
    const confirmation = await subdialog.promise;
    if(confirmation === 1) {
      Eliminar_seleccion: {
        // @TODO:
      }
    }
    fsview.clearSelectedRows();
    fsview.resetLocation()
  },
}