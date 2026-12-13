{
  condition: function (fsview) {
    return true; // fsview.$locals.location !== null;
  },
  icon: "corner-left-up",
  click: () => this.goUp(),
}