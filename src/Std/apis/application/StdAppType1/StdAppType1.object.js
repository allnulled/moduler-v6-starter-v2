Std.classes.ViewsRegistry.set("StdAppType1", {
  name: "StdAppType1",
  template: $compiler.inject.string("@/src/Std/apis/application/StdAppType1/StdAppType1.view.html"),
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.StdAppType1.created"});
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.StdAppType1.mounted"});
    Std.classes.ApplicationStarter.events.onStarted.evaluateEventSync({ application: this });
    this.synchronizeBackground();
    console.log("[*] Main application was started successfully.");
  },
  data: function() {
    return {};
  },
  methods: {
    setPanels(panels) {
      Object.defineProperty(this, "panels", {
        writable: true,
        value: panels,
      });
    },
    getEnvironmentalClasses() {
      return {
        is_mobile_by_initial_width: Std.classes.Environmenter.browser.isMobileByInitialWidth,
      };
    },
    async synchronizeBackground() {
      const backgroundUrl = await Std.objects.Idbfs.importCallback.try("sys/background.js");
      if(backgroundUrl instanceof Error) {
        return console.log("[*] Remember you can customize the background at «sys/background.js» using «return» or «module.exports»");
      }
      await Std.objects.GlobalBackground.setBackgroundImage(backgroundUrl);
    }
  },
})