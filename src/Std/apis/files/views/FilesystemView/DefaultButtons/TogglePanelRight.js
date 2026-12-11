{
  condition: function (fsview) {
    return true;
  },
  icon: "square-chevron-right", // otros posibles: "panel-right",
  class: "selected",
  click: ({ event }) => {
    event.currentTarget.classList[this.toggleSidePanel("right") ? "remove" : "add"]("selected");
  },
}