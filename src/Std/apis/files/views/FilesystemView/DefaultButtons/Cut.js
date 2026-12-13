{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
  },
  icon: "scissors",
  click: ({ fsview, event, area }) => {
    fsview.$locals.copied.files = [].concat(fsview.$locals.selected);
    fsview.$locals.copied.isCut = true;
    Std.objects.GlobalToastPort.log((fsview.$locals.copied.files.length === 1 ? "Cortado 1 fichero" : `Cortados ${fsview.$locals.copied.files.length} ficheros`));
    fsview.clearSelectedRows();
    // @Cuidado: innecesario refrescar todo el fsview
    fsview.refreshView();
  },
}