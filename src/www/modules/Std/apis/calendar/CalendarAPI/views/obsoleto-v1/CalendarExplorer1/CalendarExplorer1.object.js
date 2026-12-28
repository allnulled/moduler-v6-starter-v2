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
      selectedPanel: "edit",
      
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.created" });
    this.$locals = {
      uid: 0,
      isLoaded: false,
      selectable: {
        panels: ["edit", "view"],
      },
      selected: {
        route: {
          path: null,
          params: null,
        },
        panel: "edit",
        date: StdDate.now,
      },
      source: false,
      controller: false,
      router: Std.classes.Router.new.config({
        onRouted: ({ path, params }) => {
          Object.assign(this.$locals.selected, {
            route: { path, params },
          });
          Computed_properties: {
            const parts = path.split("/");
            Setting_panel: {
              if(parts.length) {
                const panelPart = parts[0];
                $moduler.assert(this.$locals.selectable.panels.includes(panelPart), `Required «path=arguments[0]» at url part «0» to be an available panel «${this.$locals.selectable.panels.join("» or «")}» on «CalendarExplorer1.prototype.$locals.router.goto»`)
                this.$locals.selected.panel = panelPart;
                break Setting_panel;
              }
              this.$locals.selected.panel = "edit";
            }
            Setting_date: {
              if(params?.date) {
                this.$locals.selected.date = StdDate.from(params.date);
              }
            }
            Setting_date_deductions: {
              if(this.$locals.selected.date) {
                this.$locals.cache.dateSelectedFormattedToDay = this.$locals.selected.date.format("dd/MM/YYYY");
                this.$locals.cache.dateSelectedFormattedToHour = this.$locals.selected.date.format("hh:mm");
              }
            }
          }
          return this.reload();
        }
      }),
    };
    Object.assign(this.$locals, {
      cache: {
        dateSelectedFormattedToDay: this.$locals.selected.date.format("dd/MM/YYYY"),
        dateSelectedFormattedToHour: this.$locals.selected.date.format("hh:mm"),
      },
    });
    Object.assign(this.$locals.cache, {
      dateSelectedFormatted: this.$locals.cache.dateSelectedFormattedToDay + " " + this.$locals.cache.dateSelectedFormattedToHour,
    });
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.mounted" });
    this.reload();
    window.lastCalendario = this;
  },
  methods: {
    // cachedRefOf: Std.objects.ViewTraits.CachedRefs.methods.cachedRefOf,
    // cachedRefsOf: Std.objects.ViewTraits.CachedRefs.methods.cachedRefsOf,
    uncachedRefOf: Std.objects.ViewTraits.CachedRefs.methods.uncachedRefOf,
    uncachedRefsOf: Std.objects.ViewTraits.CachedRefs.methods.uncachedRefsOf,
    goto(...args) {
      return this.$locals.router.goto(...args);
    },
    selectPanel(panel) {
      const selectablePanels = this.$locals.selectable.panels;
      $moduler.assert(selectablePanels.includes(panel), `Required «arguments[0]» to be a valid panel like «${selectablePanels.join("» or «")}» on «CalendarExplorer1.methods.selectPanel»`);
      const [viewButton, editButton, viewer, editor] = this.uncachedRefsOf(["view_button", "edit_button", "viewer", "editor"]);
      let action1, action2;
      if(panel === "edit") {
        action1 = "remove";
        action2 = "add";
      } else if(panel === "view") {
        action1 = "add";
        action2 = "remove";
      }
      viewButton.classList[action1]("selected");
      editButton.classList[action2]("selected");
      viewer.$el.parentElement.classList[action1]("selected");
      editor.$el.parentElement.classList[action2]("selected");
      this.$locals.selected.panel = panel;
    },
    async reload() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.reload" });
      this.$locals.isLoaded = false;
      await this.$forceUpdate(true);
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
      await Promise.all([
        Std.classes.ModuleLoader.load("AcornTools"),
        Std.classes.ModuleLoader.load("StdCalendarAPI"),
      ]);
      await Std.classes.IdbFilesystem.globalInstance.onGloballyMounted;
      await Std.classes.IdbFilesystem.globalInstance.ensureFile(this.targetFile, "");
      this.$locals.source = await Std.classes.IdbFilesystem.globalInstance.readFile(this.targetFile);
      if (this.$locals.controller) {
        await this.$locals.controller.setSource(this.$locals.source);
      } else {
        this.$locals.controller = Std.classes.CalendarAPI.from(this.$locals.source);
      }
      this.$locals.isLoaded = true;
      this.$forceUpdate(true);
    },
    async saveSource(source) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.saveSource" });
      await Std.classes.IdbFilesystem.globalInstance.writeFile(this.targetFile, source);
      return await this.reload();
    }
  }
})