Std.classes.ViewsRegistry.set("StdAppType1", {
  name: "StdAppType1",
  template: $compiler.inject.string("@/src/Std/apis/application/StdAppType1/StdAppType1.view.html"),
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.StdAppType1.created"});
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.StdAppType1.mounted"});
    Std.classes.ApplicationStarter.events.onStarted.evaluateEventSync({ application: this });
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
    }
  },
})