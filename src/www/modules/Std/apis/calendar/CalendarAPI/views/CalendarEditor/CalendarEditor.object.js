Std.classes.ViewsRegistry.set("CalendarEditor", {
  name: "CalendarEditor",
  template: $compiler.inject.string("./CalendarEditor.view.html"),
  props: {
    explorer: {
      type: Std.externals.Vue2,
      required: true,
    }
  },
  data() {
    return {};
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.created" });
    this.$locals = {
      // Principales:
      pages: null,
      pageSelector: null,
      pageContent: null,
      // Secundarios:
    };
  },
  async mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.mounted" });
    this.syncView();
    window.lce = this;
  },
  computed: {},
  methods: {
    updateData() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.updateData" });
      this.updatePagesFromSource();
      this.updatePage();
    },
    updatePage() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.updatePage" });
      this.$locals.pageSelector = this.explorer.$locals.cached.moment.day;
      if (this.$locals.pageSelector in this.$locals.pages) {
        this.$locals.pageContent = this.$locals.pages[this.$locals.pageSelector].content;
      } else {
        this.$locals.pageContent = "";
      }
    },
    syncView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.syncView" });
      this.updateData();
      this.syncTextarea();
    },
    syncTextarea() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.syncTextarea" });
      this.$refs.editorTextarea.value = this.$locals.pageContent.trim();
    },
    goToPreviousDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.goToPreviousDay" });
      return this.explorer.goto("edit/" + this.explorer.$locals.selected.moment.newClone.decrease({ day: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT));
    },
    goToNextDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.goToNextDay" });
      return this.explorer.goto("edit/" + this.explorer.$locals.selected.moment.newClone.increase({ day: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT));
    },
    setSyntaxError(error) {
      console.log(error);
      if(error === false) {
        this.$refs.editorTextarea.classList.remove("with_errors");
      } else {
        this.$refs.editorTextarea.classList.add("with_errors");
        Std.objects.GlobalToastPort.log(error);
      }
      return error;
    },
    async savePageAndGoToView() {
      const result = await this.savePage();
      if(result instanceof Error) return result;
      return this.explorer.goto(this.explorer.$locals.selected.route.path.replace("edit", "view"));
    },
    savePage(withoutCache = true) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.savePage" });
      const sourceInput = this.explorer.$locals.cached.script.source;
      const pages = this.$locals.pages;
      const dayString = this.explorer.$locals.cached.moment.day;
      pages[dayString] = Object.assign(pages[dayString] || {}, {
        header: `Day("${dayString}");`,
        content: this.$refs.editorTextarea.value.trim(),
      });
      const newSourceInput = Object.keys(pages).sort((a, b) => a === "preload" ? -1 : b === "preload" ? 1 : a > b ? 1 : 0).reduce((out, it) => {
        const page = pages[it];
        out += "\n";
        out += page.header;
        out += page.content.trim();
        return out;
      }, "");
      Proceso_de_cacheo_para_ir_mas_rapido:
      if (!withoutCache) {
        break Proceso_de_cacheo_para_ir_mas_rapido;
        const pageId = this.$locals.pageSelector;
        const pageSource = this.$refs.editorTextarea.value;
        const pageData = pages[pageId];
        const pageIndex = pageData ? pageData.headerPos : -1;
        console.log({
          pageId,
          pageSource,
          pageData,
          pageIndex,
        });
      }
      try {
        new Function(newSourceInput);
        this.setSyntaxError(false);
      } catch (error) {
        return this.setSyntaxError(error);
      }
      return this.explorer.saveFile(newSourceInput);
    },
    viewHighlightedCode() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.viewHighlightedCode" });
      return Std.classes.SyntaxHighlighter.showHighlightedCodeOf(this.$refs.editorTextarea.value, "js", this.$el);
    },
    tryEval(input) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.tryEval" });
      try {
        const Day = (...it) => it;
        return eval(`${input}`);
      } catch (error) { }
    },
    updatePagesFromSource() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarEditor.methods.updatePagesFromSource" });
      const sourceInput = this.explorer.$locals.cached.script.source;
      const splitters = [...sourceInput.matchAll(/(^|(?!\n))Day\([^\)]+\);?\n?/g)].reduce((out, it) => {
        const textMatch = it[0];
        const dayArgs = this.tryEval(textMatch);
        if ((!dayArgs) || (!dayArgs.length)) return out;
        const day = StdDate.safelyFrom(dayArgs[0], null);
        if (!day) return out;
        const title = dayArgs[1] || null;
        if (day) out.push({
          text: textMatch,
          pos: it.index,
          id: day.format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT),
          title: title,
        });
        return out;
      }, []);
      const pages = splitters.reduce((out, it, index) => {
        const previousPage = out.at(-1);
        const currentStart = previousPage.headerPos + (previousPage.header?.length || 0);
        const currentContent = sourceInput.substring(currentStart, it.pos);
        previousPage.content = currentContent;
        out.push({
          day: it.id,
          title: it.title,
          header: it.text,
          headerPos: it.pos,
          content: null,
        });
        if (index === splitters.length - 1) {
          out.at(-1).content = sourceInput.substring(it.pos + it.text.length);
        }
        return out;
      }, [{
        day: null,
        title: "preload",
        header: "",
        headerPos: 0,
        content: "",
      }]);
      // return pages;
      return this.$locals.pages = pages.reduce((out, page) => {
        out[page.day || page.title] = page;
        return out;
      }, {});
    },
    showInfo() {
      return Std.classes.Dialogs.findByElement(this.$el).openSubdialog({
        uniqueActionId: "Chuleta de los scripts de calendario",
        title: "Chuleta de los scripts de calendario",
        template: `<div class="pad_2">
          <h4>Funciones</h4>
          <ol>
            <li><code>At(Hora|Tiempo restante, ...any)</code></li>
            <li><code>Day(Fecha, string?)</code></li>
          </ol>
          <h4>Tipos</h4>
          <ol>
            <li>Fecha: dd/MM/YYYY, YYYY/MM/dd, today</li>
            <li>Hora: 08:00am, 08:00pm, 08:00, 20:00</li>
            <li>Fecha y hora: dd/MM/YYYY 00:00am</li>
            <li>Porcentaje: 99.99%, 0%</li>
            <li>Fracción: 1/1</li>
            <li>Puntos: 100p</li>
            <li>Duración: 1y 1mon 1d 1h 1min 1s 1ms</li>
            <li>Tiempo restante: +1y 1mon 1d 1h 1min 1s 1ms, -1y 1mon 1d 1h 1min 1s 1ms</li>
            <li>Concepto: las variables no ocupadas, que tienen todas las propiedades recursivas con función final posible siempre</li>
          </ol>
          <h4>Ejemplos</h4>
          <ol>
            <pre>At(7,desayunar)
At(8,tren({ a: trabajo }))
At(9,trabajo,"8h")
At(18,tren({ a: casa }))
At(19,gimnasio)
At(20,ducharse)
At(21,cenar)</pre>
          </ol>
        </div>`,
        size: "medium",
      });
    }
  },
  static: {},
})