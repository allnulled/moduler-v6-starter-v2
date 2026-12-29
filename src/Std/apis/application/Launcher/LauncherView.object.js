Std.classes.ViewsRegistry.set("LauncherView", {
  name: "LauncherView",
  template: $compiler.inject.string("@/src/Std/apis/application/Launcher/LauncherView.view.html"),
  props: {
    
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.LauncherView.created"});
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.LauncherView.mounted"});
  },
  data: function() {
    return {};
  },
  methods: {
    startLaunchable(name) {
      Minimizar_el_actual: {
        Std.classes.Dialogs.findByElement(this.$el).minimize();
      }
      return Std.classes.Launcher.launch(name, {})
    }
  },
})