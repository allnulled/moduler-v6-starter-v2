{
  condition: function (fsview) {
    return true;
  },
  icon: "square-chevron-left", // otros posibles: "panel-left",
  class: "selected",
  click: ({ event }) => {
    event.currentTarget.classList[this.toggleSidePanel("left") ? "remove" : "add"]("selected");
  },
}