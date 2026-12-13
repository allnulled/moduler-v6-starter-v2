{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
  },
  icon: "copy",
  click: ({ fsview, event, area }) => {
    fsview.$locals.copied.files = [].concat(fsview.$locals.selected);
    fsview.$locals.copied.isCut = false;
    fsview.clearSelectedRows();
    fsview.refreshView();
  },
}