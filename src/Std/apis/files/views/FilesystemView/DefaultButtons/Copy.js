{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
  },
  icon: "copy",
  click: ({ fsview, event, area }) => {
    fsview.$locals.copied.files = [].concat(fsview.$locals.selected);
    fsview.$locals.copied.isCut = false;
    Std.objects.GlobalToastPort.log((fsview.$locals.copied.files.length === 1 ? "Copiado 1 fichero" : `Copiados ${fsview.$locals.copied.files.length} ficheros`));
    fsview.clearSelectedRows();
    // @Cuidado: innecesario refrescar todo el fsview
    fsview.refreshView();
  },
}