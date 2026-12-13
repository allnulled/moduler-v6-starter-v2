{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory && fsview.$locals.selected.length;
  },
  icon: "scissors",
  click: ({ fsview, event, area }) => {
    fsview.$locals.copied.files = [].concat(fsview.$locals.selected);
    fsview.$locals.copied.isCut = true;
    fsview.clearSelectedRows();
    fsview.refreshView();
  },
}