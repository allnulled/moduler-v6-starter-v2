Std.classes.ViewsRegistry.set("CalendarExplorer1", {
  name: "CalendarExplorer1",
  template: $compiler.inject.string("./CalendarExplorer1.view.html"),
  props: {
    targetFile: {
      type: String,
      default: () => "apps/calendario/script.js"
    }
  },
  data() {
    return {
      
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.created" });
    const that = this;
    this.$locals = {
      uid: 0,
      isLoaded: false,
      selectable: {
        panels: ["edit", "view"]
      },
      statistics: {
        refreshes: 0,
      },
      router: Std.classes.Router.new.config({ onRouted: this.$options.static.onRoutedBy(this), }),
    };
    Object.assign(this.$locals, {
      selected: {
        get route() {
          return that.$locals.router._routable.state;
        },
        set route(value) {
          $moduler.assert(typeof value === "object", "Operation «set»");
          $moduler.assert(typeof value === "object", "Operation «set» on property «$locals.selected.route» must receive object on «CalendarExplorer1.prototype.$locals.route»");
          $moduler.assert(typeof value.path === "string", "Operation «set» on property «$locals.selected.route.path» must receive string on «CalendarExplorer1.prototype.$locals.route»");
          $moduler.assert(typeof value.params === "object", "Operation «set» on property «$locals.selected.route.params» must receive object on «CalendarExplorer1.prototype.$locals.route»");
          $moduler.assert(typeof value.settings === "object", "Operation «set» on property «$locals.selected.route.settings» must receive object on «CalendarExplorer1.prototype.$locals.route»");
          return that.$locals.router._routable.state = value;
        },
        get pathParts() {
          return that.$locals.router.pathParts;
        }
      },
    });
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.mounted" });
    this.goto("edit/today");
    window.lastCalendario = this;
  },
  updated() {
    console.log("[*] Calendar UI was updated for time: " + (++this.$locals.statistics.refreshes));
    this.syncMainTab();
    this.syncBreadcrumb();
  },
  methods: {
    goto(...args) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.goto" });
      return this.$locals.router.goto(...args);
    },
    async refreshView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.refreshView" });
      await this.onLoad();
    },
    getBreadcrumbParameters() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.getBreadcrumbParameters" });
      const pathParts = this.$locals.selected.pathParts;
      return pathParts.map((part, index) => {
        return {
          text: part,
          click: () => {
            return this.goto(pathParts.splice(0,index+1).join("/"));
          }
        }
      });
    },
    async onLoad() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.onLoad" });
      this.$refs.breadcrumb.setParts(this.getBreadcrumbParameters());
      this.$locals.isLoaded = true;
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
      await this.$forceUpdate();
    },
    syncLevel0() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncLevel0" });
      this.syncMainTab();
      this.syncBreadcrumb();
    },
    syncMainTab(panel = this.$locals.selected.pathParts[0]) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncMainTab" });
      $moduler.assert(this.$locals.selectable.panels.includes(panel), "Required «arguments[0]» to be a valid panel");
      const action1 = panel === "edit" ? "remove" : "add";
      const action2 = panel === "view" ? "remove" : "add";
      this.$refs.edit_panel.classList[action1]("display_none");
      this.$refs.view_panel.classList[action2]("display_none");
      this.$refs.edit_button.classList[action2]("activated");
      this.$refs.view_button.classList[action1]("activated");
    },
    syncBreadcrumb() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncBreadcrumb" });
      this.$refs.breadcrumb.setParts(this.getBreadcrumbParameters());
    }
  },
  static: {
    onRoutedBy: that => async function({ path, params, previousState }) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.static.onRoutedBy" });
      console.log("[*] Calendar UI was routed to:", path, params);
      await that.refreshView();
    }
  }
})