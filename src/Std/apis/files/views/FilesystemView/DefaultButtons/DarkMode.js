{
  condition: function (fsview, { syncEventContext }) {
    return true;
  },
  icon: "lightbulb",
  class: "dark_mode_toggle_button",
  click: ({ fsview, event, area }) => {
    Std.objects.GlobalApplication.toggleDarkMode();
  },
}