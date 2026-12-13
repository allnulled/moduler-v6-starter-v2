{
  condition: function (fsview) {
    return true; // fsview.$locals.location !== null;
    return fsview.$locals.locationInfo.isFile;
  },
  icon: "corner-left-up",
  click: () => this.goUp(),
}