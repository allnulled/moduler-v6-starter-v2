Std.classes.ViewsRegistry.set("FixedPanels", {
  name: "FixedPanels",
  template: $compiler.inject.string("@/src/Std/apis/application/FixedPanels/FixedPanels.view.html"),
  props: {
    application: {
      type: Std.externals.Vue2,
      required: true,
    },
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.FixedPanels.created"});
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.FixedPanels.mounted"});
    this.application.setPanels(this);
    this.application.panels.top.center.addButton({
      click: () => Std.objects.GlobalApplication.toggleDarkMode(),
      icon: "lightbulb",
      class: "dark_mode_toggle_button",
    });
    this.application.panels.top.center.addButton({
      click: () => Std.classes.Launcher.launch("Lanzadera de aplicativos"),
      icon: "ellipsis-vertical"
    });
    this.application.panels.top.center.addButton({
      click: () => Std.objects.GlobalBackground.refreshBackgroundImage(),
      icon: "balloon"
    });
    this.application.panels.bottom.center.addButton({
      click: () => Std.classes.Dialogs.focusPrevious(),
      icon: "chevron-left"
    });
    this.application.panels.bottom.center.addButton({
      click: () => Std.classes.Launcher.launch("Visualizador de hilos"),
      icon: "spool"
    });
    this.application.panels.bottom.center.addButton({
      click: () => Std.classes.Dialogs.focusNext(),
      icon: "chevron-right"
    });
  },
  computed: {
    left: {get() { return this.$refs.left }},
    right: {get() { return this.$refs.right }},
    top: {get() { return this.$refs.top }},
    bottom: {get() { return this.$refs.bottom }},
  },
  data: function() {
    return {};
  },
  methods: {},
})