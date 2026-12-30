Std.classes.ViewsRegistry.set("CalendarExplorer1", {
  name: "CalendarExplorer1",
  template: $compiler.inject.string("./CalendarExplorer1.view.html"),
  props: {
    targetFile: {
      type: String,
      default: () => "apps/calendario/script.js"
    },
    openedBy: {
      type: String,
      default: () => "view/today",
    },
    initialMoment: {
      type: [String, Date],
      default: () => StdDate.now,
    }
  },
  data() {
    return {};
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.created" });
    this.$locals = {
      uid: 0,
      get isLoaded() {
        return this.hasLoadedLibraries && hasLoadedMoment;
      },
      hasLoadedLibraries: false,
      hasLoadedMoment: false,
      selectable: {
        panels: ["edit", "view"]
      },
      statistics: {
        refreshes: 0,
      },
      cache: {},
    };
    Object.assign(this.$locals, {
      selected: {
        panel: null,
        moment: null,
        route: {
          path: this.openedBy,
          params: {},
          settings: {},
        },
        script: {
          file: null,
        }
      },
      cached: {
        allRefs: {},
        route: {
          pathParts: [],
          breadcrumbParts: [],
          selectedMainPanel: null,
          selectedDay: null,
        },
        moment: {
          day: null,
          hour: null,
        },
        script: {
          source: null,
          uniqueController: null,
        }
      },
    });
  },
  async mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.mounted" });
    await this.loadLibraries();
    // @NOTA: este syncView DEBE IR con el TRUE, y DEBE NO IR sin el TRUE >> Esto significa que estás controlando el flujo de carga.
    await this.syncView(true);
    window.lastCalendario = this;
    window.lc = this;
  },
  updated() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.updated" });
    this.syncView();
  },
  computed: {
    editor() {
      return this.$refs.editor;
    },
    viewer() {
      return this.$refs.viewer;
    },
  },
  methods: {
    goto(path, params = undefined) {
      this.$locals.selected.route.path = path;
      if(typeof params !== "undefined") {
        this.$locals.selected.route.params = params;
      }
      this.syncView();
    },
    loadLibraries() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.loadLibraries" });
      const ModuleLoader = Std.classes.ModuleLoader;
      return Promise.all([
        ModuleLoader.load("Marked"),
        ModuleLoader.load("SyntaxHighlight"),
        ModuleLoader.load("StdCalendarAPI"),
      ]).then(out => {
        this.$locals.hasLoadedLibraries = true;
        return out;
      });
    },
    updateData() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.updateData" });
      this.updateRefs();
      this.updatePanel();
      this.updateMoment();
      return Promise.all([
        this.updateScript(),
      ]);
    },
    async updateScript() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.updateScript" });
      Object.assign(this.$locals.selected.script, {
        file: this.targetFile,
      });
      const currentSource = await Std.classes.IdbFilesystem.globalInstance.try.readFile("apps/calendario/script.js");
      Object.assign(this.$locals.cached.script, {
        source: currentSource instanceof Error ? "" : currentSource,
      });
    },
    updateMoment() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.updateMoment" });
      const pathParts = this.$locals.cached.route.pathParts;
      const hasMomentInPath = StdDate.from(pathParts[1]);
      const momentInput = hasMomentInPath ? pathParts[1] : (this.$locals.selected.moment || this.initialMoment);
      const moment = StdDate.from(momentInput);
      this.$locals.selected.moment = moment;
      this.$locals.cached.moment.day = moment.format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT);
      this.$locals.cached.moment.hour = moment.format("hh:00");
      this.$locals.hasLoadedMoment = true;
    },
    updatePanel() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.updatePanel" });
      const routePath = this.$locals.selected.route.path;
      New_route_instance: {
        this.$locals.cached.route = {};
      }
      Route_parts: {
        const routeData = {
          pathParts: routePath.split("/").filter(it => it !== ""),
        };
        const args = routeData.pathParts;
        const mainPanel = args[0];
        Define_route_command_state: {
          $moduler.assert(["edit","view"].includes(mainPanel), `Route «${routePath}» at index «0» must be a valid main panel on «CalendarExplorer.methods.updatePanel»`);
          Object.assign(routeData, {
            selectedMainPanel: mainPanel,
          });
        }
        Object.assign(this.$locals.cached.route, routeData);
      }
      Breadcrumb_parts: {
        const pathParts = [].concat(this.$locals.cached.route.pathParts);
        const breadcrumbData = {
          breadcrumbParts: pathParts.map((partText, index) => {
            const ownSubparts = pathParts.concat([]).splice(0, index+1);
            const ownPath = ownSubparts.join("/");
            const ownProps = partText in this.$options.static.iconsMap ? { icon: this.$options.static.iconsMap[partText] } : {};
            const ownClick = ((targetPath) => {
              if(targetPath === "edit") {
                return () => this.goto(routePath.replace("edit", "view"));
              }
              if(targetPath === "view") {
                return () => this.goto(routePath.replace("view", "edit"));
              }
              return () => this.goto(targetPath);
            })(ownPath);
            const buttonText = (() => {
              if(index === 1) {
                if(pathParts.length > 1) {
                  if(["view","edit"].includes(pathParts[0])) {
                    const targetDate = StdDate.safelyFrom(pathParts[1]);
                    if(!(targetDate instanceof Error)) {
                      return Std.functions.capitalizeString(targetDate.toNatural());
                    }
                  }
                }
              }
              return partText;
            })();
            const breadcrumbItem = {
              text: buttonText,
              click: ownClick,
              ...ownProps,
              ownPath,
            };
            return breadcrumbItem;
          }),
        };
        Object.assign(this.$locals.cached.route, breadcrumbData);
      }
    },
    updateRefs() {
      this.$locals.cached.allRefs = {
        editPanel: this.$refs.editPanel,
        viewPanel: this.$refs.viewPanel,
        breadcrumb: this.$refs.breadcrumb,
        locator: this.$refs.locator,
      };
      Object.assign(this.$locals.cached.allRefs, {
        editor: this.$refs.editor,
        viewer: this.$refs.viewer,
      });
    },
    syncTab() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncTab" });
      const { editPanel, viewPanel } = this.$refs;
      if(!editPanel) return -2;
      if(!viewPanel) return -3;
      const selectedTab = this.$locals.cached.route.pathParts[0];
      const action1 = selectedTab === "edit" ? "add" : "remove";
      const action2 = selectedTab === "view" ? "add" : "remove";
      editPanel.classList[action2]("display_none");
      viewPanel.classList[action1]("display_none");
    },
    syncBreadcrumb() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncBreadcrumb" });
      const { breadcrumb } = this.$refs;
      if(!breadcrumb) return -2;
      breadcrumb.setParts(this.$locals.cached.route.breadcrumbParts);
    },
    syncLocator() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncLocator" });
      const { locator } = this.$refs;
      if(!locator) return -2;
      locator.value = this.$locals.selected.route.path;
    },
    syncEditor() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncEditor" });
      const { editor } = this.$refs;
      if(!editor) return -2;
      editor.syncView();
    },
    syncViewer() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncViewer" });
      const { viewer } = this.$refs;
      if(!viewer) return -2;
      viewer.syncView();
    },
    async syncView(force = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncView" });
      await this.updateData();
      this.syncTab();
      this.syncBreadcrumb();
      this.syncEditor();
      this.syncViewer();
      this.syncLocator();
      if(force) {
        this.$forceUpdate(true);
      }
    },
    async saveFile(newSource) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.saveFile" });
      const result = await Std.classes.IdbFilesystem.globalInstance.try.overrideFile(this.targetFile, newSource);
      if(result instanceof Error) {
        Std.objects.GlobalToastPort.log({
          title: result.name,
          message: result.message + " | " + result.stack,
        });
      } else {
        Std.objects.GlobalToastPort.log("Agenda guardada");
      }
    },
  },
  static: {
    symbols: {
      STANDARD_DATE_FORMAT: "YYYY-MM-dd",
      HUMAN_DATE_FORMAT: "dd-MM-YYYY",
    },
    iconsMap: {
      "edit": "pencil",
      "view": "eye",
    },
  },
})