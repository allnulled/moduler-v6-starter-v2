{
  condition: function (fsview, context) {
    return true;
  },
  icon: "toolbox",
  class: "toolbox_button",
  click: ({ event }) => {
    this.toggleCommonTools(undefined, event.currentTarget);
  },
}