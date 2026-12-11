{
  condition: function (fsview) {
    return fsview.$locals.location !== null;
  },
  icon: "corner-left-up",
  click: () => this.goUp(),
}