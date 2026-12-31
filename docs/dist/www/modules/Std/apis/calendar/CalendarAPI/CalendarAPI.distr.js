module.exports = $moduler.export("#CalendarAPI", async function () {
  await Std.classes.JsTransformer.loadLibraries();
  return Std.classes.CalendarAPI = class CalendarAPI {
    // static FastTaskParser = Std.parsers.fasttasklang;
    static {
      $moduler.toolkit.makeClass([
        {
          static: {
            views: {
              CalendarExplorer: Std.all.CalendarExplorer1,
              CalendarEditor: Std.all.CalendarEditor = Std.classes.CalendarEditor = Std.classes.ViewsRegistry.set("CalendarEditor", {
  name: "CalendarEditor",
  template: "<div class=\"CalendarEditor View position_absolute inset_0 flex_row pad_2 pad_top_0\">\n"
  + "    <div class=\"flex_100 flex_column\">\n"
  + "        <textarea ref=\"editorTextarea\" class=\"flex_1 calendar_editor editor_textarea\" :value=\"$locals.pageContent\" spellcheck=\"false\" />\n"
  + "    </div>\n"
  + "    <div class=\"flex_none\">\n"
  + "        <div class=\"agenda_buttons_panel flex_column gap_2 pad_left_2\">\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"savePage\">\n"
  + "                <Icon of=\"save\" size=\"16px\" />\n"
  + "            </div>\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"goToPreviousDay\">\n"
  + "                <Icon of=\"arrow-left\" size=\"16px\" />\n"
  + "            </div>\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"goToNextDay\">\n"
  + "                <Icon of=\"arrow-right\" size=\"16px\" />\n"
  + "            </div>\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"savePageAndGoToView\">\n"
  + "                <Icon of=\"save-check\" size=\"16px\" />\n"
  + "            </div>\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"viewHighlightedCode\">\n"
  + "                <Icon of=\"rainbow\" size=\"16px\" />\n"
  + "            </div>\n"
  + "            <div class=\"agenda_button button normal\" v-on:click=\"showInfo\">\n"
  + "                <Icon of=\"info\" size=\"16px\" />\n"
  + "            </div>\n"
  + "        </div>\n"
  + "    </div>\n"
  + "</div>\n",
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
    Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.created", arguments || []);;
    this.$locals = {
      // Principales:
      pages: null,
      pageSelector: null,
      pageContent: null,
      // Secundarios:
    };
  },
  async mounted() {
    Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.mounted", arguments || []);;
    this.syncView();
    window.lce = this;
  },
  computed: {},
  methods: {
    updateData() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.updateData", arguments || []);;
      this.updatePagesFromSource();
      this.updatePage();
    },
    updatePage() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.updatePage", arguments || []);;
      this.$locals.pageSelector = this.explorer.$locals.cached.moment.day;
      if (this.$locals.pageSelector in this.$locals.pages) {
        this.$locals.pageContent = this.$locals.pages[this.$locals.pageSelector].content;
      } else {
        this.$locals.pageContent = "";
      }
    },
    syncView() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.syncView", arguments || []);;
      this.updateData();
      this.syncTextarea();
    },
    syncTextarea() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.syncTextarea", arguments || []);;
      this.$refs.editorTextarea.value = this.$locals.pageContent.trim();
    },
    goToPreviousDay() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.goToPreviousDay", arguments || []);;
      return this.explorer.goto("edit/" + this.explorer.$locals.selected.moment.newClone.decrease({ day: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT));
    },
    goToNextDay() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.goToNextDay", arguments || []);;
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
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.savePage", arguments || []);;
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
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.viewHighlightedCode", arguments || []);;
      return Std.classes.SyntaxHighlighter.showHighlightedCodeOf(this.$refs.editorTextarea.value, "js", this.$el);
    },
    tryEval(input) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.tryEval", arguments || []);;
      try {
        const Day = (...it) => it;
        return eval(`${input}`);
      } catch (error) { }
    },
    updatePagesFromSource() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarEditor.methods.updatePagesFromSource", arguments || []);;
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
            <li><code>At(Hora, ...any)</code></li>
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
}),
              CalendarViewer: Std.all.CalendarViewer = Std.classes.CalendarViewer = Std.classes.ViewsRegistry.set("CalendarViewer", {
  name: "CalendarViewer",
  template: "<div class=\"CalendarViewer View\">\n"
  + "    <div class=\"day_master\">\n"
  + "        <div class=\"calendar_grid\">\n"
  + "            <div class=\"calendar_header\">\n"
  + "                <div class=\"calendar_header_cell\" v-for=\"day in $locals.weekDays\" :key=\"day\">\n"
  + "                    {{ day }}\n"
  + "                </div>\n"
  + "            </div>\n"
  + "            <div class=\"calendar_body\" ref=\"calendarBody\">\n"
  + "                <div class=\"calendar_week\"\n"
  + "                    v-if=\"hasWeekDays(week)\"\n"
  + "                    v-for=\"(week, weekIndex) in $locals.weeks\" :key=\"weekIndex\"\n"
  + "                    v-bind:key=\"'date_' + explorer.$locals.cached.moment.day + '_week_' + weekIndex\">\n"
  + "                    <div class=\"calendar_day\"\n"
  + "                        v-for=\"(day, dayIndex) in week\" :key=\"dayIndex\"\n"
  + "                        :class=\"{\n"
  + "                            empty: !day,\n"
  + "                            not_empty: !!day,\n"
  + "                            today: day && day.isToday,\n"
  + "                            selected: day && day.isSelected\n"
  + "                        }\"\n"
  + "                        v-on:pointerdown=\"day && selectDay(day)\"\n"
  + "                        v-on:dblclick=\"() => goToDay(day)\"\n"
  + "                        :data-calendar-day=\"day ? day.number+'' : -1\">\n"
  + "                        <template v-if=\"day\">\n"
  + "                            <div class=\"day_number\">{{ day.number }}</div>\n"
  + "                            <div class=\"day_content\">\n"
  + "                                <!-- Contenido del día -->\n"
  + "                            </div>\n"
  + "                        </template>\n"
  + "                    </div>\n"
  + "                </div>\n"
  + "            </div>\n"
  + "        </div>\n"
  + "        <div class=\"calendar_side calendar_buttons\" ref=\"calendarSide\">\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"selectToday\">\n"
  + "                <Icon size=\"16px\" of=\"sun\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"viewNextMonth\">\n"
  + "                <Icon size=\"16px\" of=\"arrow-right\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"viewPreviousMonth\">\n"
  + "                <Icon size=\"16px\" of=\"arrow-left\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"editDay\">\n"
  + "                <Icon size=\"16px\" of=\"pencil\" />\n"
  + "            </div>\n"
  + "        </div>\n"
  + "    </div>\n"
  + "    <div class=\"day_details\">\n"
  + "        <div class=\"day_details_panel position_relative\">\n"
  + "            <div class=\"position_absolute inset_0 selected_day_output\">\n"
  + "                <DynamicView ref=\"dayViewer\" :view=\"$locals.dayViewer.view\" :args=\"$locals.dayViewer.args\" v-bind:key=\"$locals.uid\" />\n"
  + "            </div>\n"
  + "        </div>\n"
  + "    </div>\n"
  + "</div>\n",
  props: {
    explorer: {
      type: Std.externals.Vue2,
      required: true,
    },
  },
  created() {
    this.$locals = {
      uid: Std.classes.Randomizer.getRandomLetters(10),
      humanMonthsAbbreviated: {
        0: "Ene",
        1: "Feb",
        2: "Mar",
        3: "Abr",
        4: "May",
        5: "Jun",
        6: "Jul",
        7: "Ago",
        8: "Set",
        9: "Oct",
        10: "Nov",
        11: "Dic",
      },
      humanMonths: {
        0: "Enero",
        1: "Febrero",
        2: "Marzo",
        3: "Abril",
        4: "Mayo",
        5: "Junio",
        6: "Julio",
        7: "Agosto",
        8: "Setiembre",
        9: "Octubre",
        10: "Noviembre",
        11: "Diciembre",
      },
      weekDays: ["L", "M", "X", "J", "V", "S", "D"],
      weeks: null,
      volatile: {
        viewingMonth: null,
      },
      dayViewer: {
        view: Std.views.DayViewer,
        args: {
          explorer: this.explorer,
        },
      },
      hasBeenMounted: false,
    };
    this.updateData();
  },
  mounted() {
    this.$locals.hasBeenMounted = true;
    this.syncView(true);
    window.lcv = this;
  },
  computed: {
    dayCells() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.computed.dayCells", arguments || []);;
      if (!this.$refs.calendarBody) return -2;
      return [...this.$refs.calendarBody.querySelectorAll(".calendar_day")].filter(i => i.textContent.length);
    },
  },
  methods: {
    selectDay(day) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectDay", arguments || []);;
      return this.explorer.goto(`view/${StdDate.from(day.date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectDate(date) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectToday", arguments || []);;
      return this.explorer.goto(`view/${StdDate.from(date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectToday() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectToday", arguments || []);;
      return this.explorer.goto("view/today");
    },
    editDay() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.editDay", arguments || []);;
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    viewNextMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.viewNextMonth", arguments || []);;
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 1}).increase({ month: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    viewPreviousMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.viewPreviousMonth", arguments || []);;
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 0 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    updateData() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateData", arguments || []);;
      this.updateUid();
      this.updateWeeks();
      this.updateVolatileData();
      this.updateDayViewerArgs();
    },
    updateUid() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateUid", arguments || []);;
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
    },
    async updateDayViewerArgs() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateDayViewerArgs", arguments || []);;
      const currentDate = this.explorer.$locals.selected.moment;
      const currentDay = currentDate.format("YYYY/MM/dd");
      const allOutput = Std.classes.CalendarController.from(await this.explorer.$locals.cached.script.source).reader.data;
      const dayLog = allOutput.days[currentDay];
      this.$locals.dayViewer.args.dayLog = dayLog;
    },
    syncView(updatingData = false) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncView", arguments || []);;
      if(updatingData) {
        this.updateData();
      }
      this.syncCalendar();
      this.syncDayViewer();
      this.$forceUpdate(true);
    },
    syncDayViewer() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDayViewer", arguments || []);;
      const { view, args } = this.$locals.dayViewer;
      this.$refs.dayViewer.setView(view, args);
    },
    syncCalendar() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncCalendar", arguments || []);;
      this.syncMonth();
      this.syncDayDetails();
    },
    syncMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncMonth", arguments || []);;
      this.syncDays();
    },
    updateVolatileData() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateVolatileData", arguments || []);;
      this.$locals.volatile = {
        viewingMonth: null,
      };
    },
    updateWeeks() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateWeeks", arguments || []);;
      const currentDate = this.$locals.volatile.viewingMonth || this.explorer.$locals.selected.moment;
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const offset = (firstDay.getDay() + 6) % 7;
      const days = [];
      for (let index = 0; index < offset; index++) {
        days.push(null);
      }
      for (let day = 1; day <= lastDay.getDate(); day++) {
        const date = new Date(year, month, day);
        days.push({
          number: day,
          date: date,
          isToday: date.toDateString() === new Date().toDateString(),
          isSelected: date.toDateString() === this.explorer.$locals.selected.moment.toDateString(),
        });
      }
      while (days.length < 42) {
        days.push(null);
      }
      const weeks = [];
      for (let index = 0; index < 42; index += 7) {
        weeks.push(days.slice(index, index + 7));
      }
      this.$locals.weeks = weeks;
    },
    syncDays() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDays", arguments || []);;
      const allCells = this.dayCells;
      if (!Array.isArray(allCells)) return -2;
      const currentDay = this.explorer.$locals.selected.moment.format("dd").replace(/^0+/g, "");
      for (let index = 0; index < allCells.length; index++) {
        const cell = allCells[index];
        cell.classList.remove("selected");
        const cellDay = cell.getAttribute("data-calendar-day");
        if (cellDay === currentDay) {
          cell.classList.add("selected");
        }
      }
    },
    async syncDayDetails() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDayDetails", arguments || []);;
      // @TODO: leer con el reader en teoría.
      this.syncDayViewer();
    },
    hasWeekDays(week) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.hasWeekDays", arguments || []);;
      for (let index = 0; index < week.length; index++) {
        const day = week[index];
        if (day !== null) return true;
      }
      return false;
    },
    goToDay(day) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.goToDay", arguments || []);;
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.newClone.set({ day: day.date.getDate() }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    getHumanMonthRef(date) {
      return this.$locals.humanMonths[date.getMonth()];
    },
  },
  static: {
    formatters: {
      FROM_DAY_TO_JSON(day) {
        console.log(day);
        return JSON.stringify(day, null, 2);
      },
      FROM_DAY_TO_MD(day, currentDate) {
        if(typeof day !== "object") return "no registered events for " + currentDate.format("dd-MM-YYYY");
        let out = "";
        const hours = Object.keys(day);
        if(hours.length === 0) return "no registered events for " + currentDate.format("dd-MM-YYYY");
        Iterating_hours:
        for(let index=0; index<hours.length; index++) {
          const hourId = hours[index];
          const hourEvents = day[hourId];
          out += `- AT ${hourId}:`;
          let preRow = index => `   - ${index+1}. `;
          if(hourEvents.length === 1) preRow = () => " ";
          else out += "\n";
          Iterating_events:
          for(let index=0; index<hourEvents.length; index++) {
            const event = hourEvents[index];
            const simplification = this.simplifyEvent_marrone001(event.args);
            const textualization = typeof simplification === "string" ? simplification : JSON.stringify(simplification).split("\n").map(line => `   ${line}`).join("\n").trim();
            out += `${preRow(index)}${textualization}\n`;
          }
        }
        return out;
      },
      simplifyEvent_marrone001(args) {
        if(Array.isArray(args) && Array.isArray(args[0]) && (typeof args[0][0] === "object")) {
          const allArgs = [];
          Iterating_args:
          for(let indexArgs=0; indexArgs<args.length; indexArgs++) {
            const row = args[indexArgs];
            if(!Array.isArray(row)) {
              allArgs.push(row);
              continue Iterating_args;
            }
            const input = row[0];
            if(typeof input !== "object") {
              allArgs.push(input);
              continue Iterating_args;
            }
            const formatted = {...input};
            delete formatted.loc;
            delete formatted.type;
            delete formatted.day;
            delete formatted.hour;
            const lastId = input.id + (formatted.path.length ? "." + formatted.path.join(".") : "");
            delete formatted.path;
            const lastArgs = this.simplifyEvent_marrone001(formatted.args);
            if(lastArgs === null) allArgs.push(lastId);
            else allArgs.push({ [lastId]: lastArgs } );
          }
          return allArgs;
        }
        if(typeof args === "string") return args;
        if(typeof args === "undefined") return null;
        return args;
        return JSON.stringify(args);
      },
    },
    utils: {

    }
  }
})


,
              CalendarViewer: Std.all.CalendarViewer = Std.classes.CalendarViewer = Std.classes.ViewsRegistry.set("CalendarViewer", {
  name: "CalendarViewer",
  template: "<div class=\"CalendarViewer View\">\n"
  + "    <div class=\"day_master\">\n"
  + "        <div class=\"calendar_grid\">\n"
  + "            <div class=\"calendar_header\">\n"
  + "                <div class=\"calendar_header_cell\" v-for=\"day in $locals.weekDays\" :key=\"day\">\n"
  + "                    {{ day }}\n"
  + "                </div>\n"
  + "            </div>\n"
  + "            <div class=\"calendar_body\" ref=\"calendarBody\">\n"
  + "                <div class=\"calendar_week\"\n"
  + "                    v-if=\"hasWeekDays(week)\"\n"
  + "                    v-for=\"(week, weekIndex) in $locals.weeks\" :key=\"weekIndex\"\n"
  + "                    v-bind:key=\"'date_' + explorer.$locals.cached.moment.day + '_week_' + weekIndex\">\n"
  + "                    <div class=\"calendar_day\"\n"
  + "                        v-for=\"(day, dayIndex) in week\" :key=\"dayIndex\"\n"
  + "                        :class=\"{\n"
  + "                            empty: !day,\n"
  + "                            not_empty: !!day,\n"
  + "                            today: day && day.isToday,\n"
  + "                            selected: day && day.isSelected\n"
  + "                        }\"\n"
  + "                        v-on:pointerdown=\"day && selectDay(day)\"\n"
  + "                        v-on:dblclick=\"() => goToDay(day)\"\n"
  + "                        :data-calendar-day=\"day ? day.number+'' : -1\">\n"
  + "                        <template v-if=\"day\">\n"
  + "                            <div class=\"day_number\">{{ day.number }}</div>\n"
  + "                            <div class=\"day_content\">\n"
  + "                                <!-- Contenido del día -->\n"
  + "                            </div>\n"
  + "                        </template>\n"
  + "                    </div>\n"
  + "                </div>\n"
  + "            </div>\n"
  + "        </div>\n"
  + "        <div class=\"calendar_side calendar_buttons\" ref=\"calendarSide\">\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"selectToday\">\n"
  + "                <Icon size=\"16px\" of=\"sun\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"viewNextMonth\">\n"
  + "                <Icon size=\"16px\" of=\"arrow-right\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"viewPreviousMonth\">\n"
  + "                <Icon size=\"16px\" of=\"arrow-left\" />\n"
  + "            </div>\n"
  + "            <div class=\"button calendar_button\" v-on:click=\"editDay\">\n"
  + "                <Icon size=\"16px\" of=\"pencil\" />\n"
  + "            </div>\n"
  + "        </div>\n"
  + "    </div>\n"
  + "    <div class=\"day_details\">\n"
  + "        <div class=\"day_details_panel position_relative\">\n"
  + "            <div class=\"position_absolute inset_0 selected_day_output\">\n"
  + "                <DynamicView ref=\"dayViewer\" :view=\"$locals.dayViewer.view\" :args=\"$locals.dayViewer.args\" v-bind:key=\"$locals.uid\" />\n"
  + "            </div>\n"
  + "        </div>\n"
  + "    </div>\n"
  + "</div>\n",
  props: {
    explorer: {
      type: Std.externals.Vue2,
      required: true,
    },
  },
  created() {
    this.$locals = {
      uid: Std.classes.Randomizer.getRandomLetters(10),
      humanMonthsAbbreviated: {
        0: "Ene",
        1: "Feb",
        2: "Mar",
        3: "Abr",
        4: "May",
        5: "Jun",
        6: "Jul",
        7: "Ago",
        8: "Set",
        9: "Oct",
        10: "Nov",
        11: "Dic",
      },
      humanMonths: {
        0: "Enero",
        1: "Febrero",
        2: "Marzo",
        3: "Abril",
        4: "Mayo",
        5: "Junio",
        6: "Julio",
        7: "Agosto",
        8: "Setiembre",
        9: "Octubre",
        10: "Noviembre",
        11: "Diciembre",
      },
      weekDays: ["L", "M", "X", "J", "V", "S", "D"],
      weeks: null,
      volatile: {
        viewingMonth: null,
      },
      dayViewer: {
        view: Std.views.DayViewer,
        args: {
          explorer: this.explorer,
        },
      },
      hasBeenMounted: false,
    };
    this.updateData();
  },
  mounted() {
    this.$locals.hasBeenMounted = true;
    this.syncView(true);
    window.lcv = this;
  },
  computed: {
    dayCells() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.computed.dayCells", arguments || []);;
      if (!this.$refs.calendarBody) return -2;
      return [...this.$refs.calendarBody.querySelectorAll(".calendar_day")].filter(i => i.textContent.length);
    },
  },
  methods: {
    selectDay(day) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectDay", arguments || []);;
      return this.explorer.goto(`view/${StdDate.from(day.date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectDate(date) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectToday", arguments || []);;
      return this.explorer.goto(`view/${StdDate.from(date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectToday() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.selectToday", arguments || []);;
      return this.explorer.goto("view/today");
    },
    editDay() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.editDay", arguments || []);;
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    viewNextMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.viewNextMonth", arguments || []);;
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 1}).increase({ month: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    viewPreviousMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.viewPreviousMonth", arguments || []);;
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 0 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    updateData() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateData", arguments || []);;
      this.updateUid();
      this.updateWeeks();
      this.updateVolatileData();
      this.updateDayViewerArgs();
    },
    updateUid() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateUid", arguments || []);;
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
    },
    async updateDayViewerArgs() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateDayViewerArgs", arguments || []);;
      const currentDate = this.explorer.$locals.selected.moment;
      const currentDay = currentDate.format("YYYY/MM/dd");
      const allOutput = Std.classes.CalendarController.from(await this.explorer.$locals.cached.script.source).reader.data;
      const dayLog = allOutput.days[currentDay];
      this.$locals.dayViewer.args.dayLog = dayLog;
    },
    syncView(updatingData = false) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncView", arguments || []);;
      if(updatingData) {
        this.updateData();
      }
      this.syncCalendar();
      this.syncDayViewer();
      this.$forceUpdate(true);
    },
    syncDayViewer() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDayViewer", arguments || []);;
      const { view, args } = this.$locals.dayViewer;
      this.$refs.dayViewer.setView(view, args);
    },
    syncCalendar() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncCalendar", arguments || []);;
      this.syncMonth();
      this.syncDayDetails();
    },
    syncMonth() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncMonth", arguments || []);;
      this.syncDays();
    },
    updateVolatileData() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateVolatileData", arguments || []);;
      this.$locals.volatile = {
        viewingMonth: null,
      };
    },
    updateWeeks() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.updateWeeks", arguments || []);;
      const currentDate = this.$locals.volatile.viewingMonth || this.explorer.$locals.selected.moment;
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const offset = (firstDay.getDay() + 6) % 7;
      const days = [];
      for (let index = 0; index < offset; index++) {
        days.push(null);
      }
      for (let day = 1; day <= lastDay.getDate(); day++) {
        const date = new Date(year, month, day);
        days.push({
          number: day,
          date: date,
          isToday: date.toDateString() === new Date().toDateString(),
          isSelected: date.toDateString() === this.explorer.$locals.selected.moment.toDateString(),
        });
      }
      while (days.length < 42) {
        days.push(null);
      }
      const weeks = [];
      for (let index = 0; index < 42; index += 7) {
        weeks.push(days.slice(index, index + 7));
      }
      this.$locals.weeks = weeks;
    },
    syncDays() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDays", arguments || []);;
      const allCells = this.dayCells;
      if (!Array.isArray(allCells)) return -2;
      const currentDay = this.explorer.$locals.selected.moment.format("dd").replace(/^0+/g, "");
      for (let index = 0; index < allCells.length; index++) {
        const cell = allCells[index];
        cell.classList.remove("selected");
        const cellDay = cell.getAttribute("data-calendar-day");
        if (cellDay === currentDay) {
          cell.classList.add("selected");
        }
      }
    },
    async syncDayDetails() {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.syncDayDetails", arguments || []);;
      // @TODO: leer con el reader en teoría.
      this.syncDayViewer();
    },
    hasWeekDays(week) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.hasWeekDays", arguments || []);;
      for (let index = 0; index < week.length; index++) {
        const day = week[index];
        if (day !== null) return true;
      }
      return false;
    },
    goToDay(day) {
      Std.all.Tracer?.globalInstance.log("Std.views.CalendarViewer.methods.goToDay", arguments || []);;
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.newClone.set({ day: day.date.getDate() }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    getHumanMonthRef(date) {
      return this.$locals.humanMonths[date.getMonth()];
    },
  },
  static: {
    formatters: {
      FROM_DAY_TO_JSON(day) {
        console.log(day);
        return JSON.stringify(day, null, 2);
      },
      FROM_DAY_TO_MD(day, currentDate) {
        if(typeof day !== "object") return "no registered events for " + currentDate.format("dd-MM-YYYY");
        let out = "";
        const hours = Object.keys(day);
        if(hours.length === 0) return "no registered events for " + currentDate.format("dd-MM-YYYY");
        Iterating_hours:
        for(let index=0; index<hours.length; index++) {
          const hourId = hours[index];
          const hourEvents = day[hourId];
          out += `- AT ${hourId}:`;
          let preRow = index => `   - ${index+1}. `;
          if(hourEvents.length === 1) preRow = () => " ";
          else out += "\n";
          Iterating_events:
          for(let index=0; index<hourEvents.length; index++) {
            const event = hourEvents[index];
            const simplification = this.simplifyEvent_marrone001(event.args);
            const textualization = typeof simplification === "string" ? simplification : JSON.stringify(simplification).split("\n").map(line => `   ${line}`).join("\n").trim();
            out += `${preRow(index)}${textualization}\n`;
          }
        }
        return out;
      },
      simplifyEvent_marrone001(args) {
        if(Array.isArray(args) && Array.isArray(args[0]) && (typeof args[0][0] === "object")) {
          const allArgs = [];
          Iterating_args:
          for(let indexArgs=0; indexArgs<args.length; indexArgs++) {
            const row = args[indexArgs];
            if(!Array.isArray(row)) {
              allArgs.push(row);
              continue Iterating_args;
            }
            const input = row[0];
            if(typeof input !== "object") {
              allArgs.push(input);
              continue Iterating_args;
            }
            const formatted = {...input};
            delete formatted.loc;
            delete formatted.type;
            delete formatted.day;
            delete formatted.hour;
            const lastId = input.id + (formatted.path.length ? "." + formatted.path.join(".") : "");
            delete formatted.path;
            const lastArgs = this.simplifyEvent_marrone001(formatted.args);
            if(lastArgs === null) allArgs.push(lastId);
            else allArgs.push({ [lastId]: lastArgs } );
          }
          return allArgs;
        }
        if(typeof args === "string") return args;
        if(typeof args === "undefined") return null;
        return args;
        return JSON.stringify(args);
      },
    },
    utils: {

    }
  }
})


,
              DayViewer: Std.all.DayViewer = Std.classes.DayViewer = Std.classes.ViewsRegistry.set("DayViewer", {
  name: "DayViewer",
  template: "<div class=\"DayViewer View\">\n"
  + "    <pre class=\"display_none\">{{ dayLog }}</pre>\n"
  + "    <div class=\"display_nonee\"\n"
  + "        v-if=\"typeof dayLog === 'object'\"\n"
  + "        v-for=\"hourData, hourId in dayLog\"\n"
  + "        v-bind:key=\"'hour_' + hourId\">\n"
  + "        <span class=\"\">{{ hourId }}: </span>\n"
  + "        <span class=\"\"\n"
  + "            v-for=\"eventData, eventIndex in hourData\"\n"
  + "            v-bind:key=\"'hour_' + hourId + '_event_' + eventIndex\">\n"
  + "             <span v-for=\"arg, argIndex in eventData.args\"\n"
  + "                v-bind:key=\"'hour_' + hourId + '_event_' + eventIndex + '_arg_' + argIndex\">\n"
  + "                <DayViewerArgument :arg=\"arg\" :day-context=\"{ hourData, hourId, eventData, eventIndex, dayLog, dayViewer: this }\" />\n"
  + "            </span>\n"
  + "        </span>\n"
  + "    </div>\n"
  + "</div>\n",
  props: {
    explorer: {
      type: Std.externals.Vue2,
      required: true,
    },
    dayLog: {
      type: Object,
      default: null,
    },
  },
  created() {
    this.$locals = {
      self: this
    };
  },
  mounted() {
    Std.all.Tracer?.globalInstance.log("Std.views.DayViewer.mounted", arguments || []);;
    this.syncView();
    window.dv = this;
  },
  computed: {},
  methods: {
    syncView() {
      Std.all.Tracer?.globalInstance.log("Std.views.DayViewer.methods.syncView", arguments || []);;
    }
  },
  static: {}
})


,
              DayViewerArgument: Std.all.DayViewerArgument = Std.classes.DayViewerArgument = Std.classes.ViewsRegistry.set("DayViewerArgument", {
  name: "DayViewerArgument",
  template: "<span class=\"DayViewerArgument View\">\n"
  + "    {{ JSON.stringify(arg, null, 0) }}\n"
  + "    <!--template v-if=\"typeof arg === 'object'\">\n"
  + "        <template v-if=\"arg.type === 'access'\">\n"
  + "            <span>{{ arg.id.join(\" \") }}</span>\n"
  + "        </template>\n"
  + "        <template v-else-if=\"arg.type === 'call'\">\n"
  + "            <span>{{ arg.id.join(\" \") }}:</span>\n"
  + "            <DayViewerArgument :arg=\"arg.args\" :day-context=\"dayContext\" />\n"
  + "        </template>\n"
  + "    </template>\n"
  + "    <template else-if=\"Array.isArray(arg)\">\n"
  + "        <template v-for=\"subarg, indexSubarg in arg\">\n"
  + "            <DayViewerArgument :arg=\"subarg\" :day-context=\"dayContext\" v-bind:key=\"'subarg_' + indexSubarg\" />\n"
  + "        </template>\n"
  + "    </template>\n"
  + "    <template else>{{ arg }}</template-->\n"
  + "</span>\n",
  props: {
    arg: {
      required: true,
    },
    dayContext: {
      type: Object,
      default: () => null
    },
  },
  created() {
    Std.all.Tracer?.globalInstance.log("Std.views.DayViewerArgument.created", arguments || []);;
    this.$locals = {};
  },
  mounted() {
    Std.all.Tracer?.globalInstance.log("Std.views.DayViewerArgument.mounted", arguments || []);;
    this.syncView();
  },
  computed: {},
  methods: {
    syncView() {
      Std.all.Tracer?.globalInstance.log("Std.views.DayViewerArgument.methods.syncView", arguments || []);;
    }
  },
  static: {}
})


,
            },
            tools: {
              CalendarMemory: Std.all.CalendarMemory = Std.classes.CalendarMemory = class CalendarMemory {
  constructor(controller) {
    this.controller = controller;
    this.stores = null;
  }
  static memorableCalls = [
    { method: "Task" },
    { method: "List" },
    { method: "Random" },
    { method: "Repeated" },
    { method: "Option" },
    { method: "Balanced" },
    { method: "UserInput" },
    { method: "At" },
    { method: "Hour" },
    { method: "Day" },
    { method: "Duration" },
    { method: "Offset" },
    { method: "Points" },
    { method: "Fraction" },
    { method: "Percentaje" },
  ];
  reload() {
    this.stores = Std.classes.JsTransformer.utils.findCalls(this.controller.source, this.constructor.memorableCalls, ({ node, match }) => {
      const tmp0 = node.arguments?.at(-1);
      const tmp1 = tmp0?.callee;
      const matchesObject = tmp1?.object?.name === "ScriptMemory";
      const matchesMethod = tmp1?.property?.name === "of";
      if(matchesObject && matchesMethod) {
        match.hasMemory = {
          start: tmp0.start,
          end: tmp0.end,
          code: this.controller.source.slice(tmp0.start, tmp0.end),
        };
      }
    });
  }
  select(filterOrIndex) {
    if(typeof filterOrIndex === "function") return this.stores.filter(filterOrIndex);
    else if(typeof filterOrIndex === "number") return this.stores[filterOrIndex];
    throw new Error("Parameter «arguments[0]» must be function or number on «CalendarMemory.prototype.select»");
  }
  update(filterOrIndex, setterOrValue) {
    let selection;
    if(typeof filterOrIndex === "function") selection = this.stores.filter(filterOrIndex);
    else if(typeof filterOrIndex === "number") selection = [this.stores[filterOrIndex]];
    else throw new Error("Parameter «arguments[0]» must be function or number on «CalendarMemory.prototype.update»");
    let outputCode = this.controller.source;
    Iterating_memories:
    for(let indexStorage=this.stores.length-1; indexStorage>=0; indexStorage--) {
      const storage = this.stores[indexStorage];
      if(!selection.includes(storage)) continue Iterating_memories;
      const result = typeof setterOrValue === "function" ? setterOrValue(storage) : setterOrValue;
      if(typeof result === "undefined") continue Iterating_memories;
      $moduler.assert(typeof result === "object", "Required «arguments[1]» to be or return object on «CalendarMemory.prototype.update»");
      if(storage.hasMemory) {
        const { start, end } = storage.hasMemory;
        outputCode = outputCode.substr(0, start) + `ScriptMemory.of(${JSON.stringify(result)})` + outputCode.substr(end);
      } else {
        const { end } = storage;
        outputCode = outputCode.substr(0, end-1) + `, ScriptMemory.of(${JSON.stringify(result)})` + outputCode.substr(end-1);
      }
    }
    this.controller.source = outputCode;
    this.reload();
  }
},
              CalendarReader: Std.all.CalendarReader = Std.classes.CalendarReader = class CalendarReader {
  static parserFor = {
    Date: () => { },
    Fraction: () => { },
    Point: () => { },
    Percentaje: () => { },
    Duration: () => { },
    Offset: () => { },
    Hour: () => { },
    Day: () => { },
  };
  static abstractFactoryOf = {
    Task: function Task(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Task»");
  return function(...args) {
    return {
      category: "Task",
      args: args,
    };
  };
},
    List: function List(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.List»");
  return function(...args) {
    return {
      category: "List",
      args: args,
    };
  };
},
    Random: function Random(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Random»");
  return function(...args) {
    return {
      category: "Random",
      args: args,
    };
  };
},
    Repeated: function Repeated(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Repeated»");
  return function(...args) {
    return {
      category: "Repeated",
      args: args,
    };
  };
},
    Option: function Option(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Option»");
  return function(...args) {
    return {
      category: "Option",
      args: args,
    };
  };
},
    Balanced: function Balanced(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Balanced»");
  return function(...args) {
    return {
      category: "Balanced",
      args: args,
    };
  };
},
    UserInput: function UserInput(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.UserInput»");
  return function(...args) {
    return {
      category: "UserInput",
      args: args,
    };
  };
},
    At: function At(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.At»");
  return function(...args) {
    const hourBrute = args[0];
    const hourObject = Std.parsers.CommonFormatParserL1.parse(typeof hourBrute === "number" ? "" + hourBrute : hourBrute);
    $moduler.assert(hourObject._type === "hour", "Required «arguments[0]» to be a well-formed «hour» on «At»");
    const date = Std.classes.DateFormatter.createDateByObject(hourObject);
    const hour = Std.classes.DateFormatter.formatDate(date, { format: "hh:mm" });
    const tasks = args.splice(1);
    const curr = controller.reader.data.currentDay;
    const days = controller.reader.data.days;
    if(!(curr in days)) days[curr] = {};
    const day = days[curr];
    if(!(hour in day)) day[hour] = [];
    const piece = {
      category: "At",
      day: curr,
      hour: hour,
      args: controller.reader.reduceTasks(tasks),
    };
    day[hour].push(piece);
    return piece;
  };
},
    Hour: function Hour(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Hour»");
  return function(...args) {
    return {
      category: "Hour",
      args: args,
    };
  };
},
    Day: function Day(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Day»");
  return function(...args) {
    const curr = StdDate.safelyFrom(args[0]).format("YYYY/MM/dd");
    const title = args[1] || null;
    $moduler.assert(typeof curr === "string", "Required «arguments[0]» to be string on «Day»");
    $moduler.assert((title === null) || (typeof title === "string"), "Required «arguments[1]» to be string or null on «Day»");
    const days = controller.reader.data.days;
    $moduler.assert(!(curr in days), "Cannot register same day twice: " + curr);
    days[curr] = {};
    if(title) days[curr].metadata = { title };
    controller.reader.data.currentDay = curr;
    return days[curr];
  };
},
    Duration: function Duration(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Duration»");
  return function(...args) {
    return {
      category: "Duration",
      args: args,
    };
  };
},
    Offset: function Offset(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Offset»");
  return function(...args) {
    return {
      category: "Offset",
      args: args,
    };
  };
},
    Points: function Points(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Points»");
  return function(...args) {
    return {
      category: "Points",
      args: args,
    };
  };
},
    Fraction: function Fraction(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Fraction»");
  return function(...args) {
    return {
      category: "Fraction",
      args: args,
    };
  };
},
    Percentaje: function Percentaje(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Percentaje»");
  return function(...args) {
    return {
      category: "Percentaje",
      args: args,
    };
  };
},
  };
  static createApiForController(controller) {
    return {
      // Base:
      At: this.abstractFactoryOf.At(controller),
      Balanced: this.abstractFactoryOf.Balanced(controller),
      Day: this.abstractFactoryOf.Day(controller),
      Duration: this.abstractFactoryOf.Duration(controller),
      Fraction: this.abstractFactoryOf.Fraction(controller),
      Hour: this.abstractFactoryOf.Hour(controller),
      List: this.abstractFactoryOf.List(controller),
      Offset: this.abstractFactoryOf.Offset(controller),
      Option: this.abstractFactoryOf.Option(controller),
      Percentaje: this.abstractFactoryOf.Percentaje(controller),
      Points: this.abstractFactoryOf.Points(controller),
      Random: this.abstractFactoryOf.Random(controller),
      Repeated: this.abstractFactoryOf.Repeated(controller),
      Task: this.abstractFactoryOf.Task(controller),
      UserInput: this.abstractFactoryOf.UserInput(controller),
      // Fuli:
      ScriptMemory: Std.classes.ScriptMemory,
    };
  }
  static functions = {
    proxyToJSON: function(it = this._scope) {
      return it;
      return JSON.stringify(it, function(prop, value) {
        if(Array.isArray(value) && (value.length === 1) && (value[0].type === "access")) {
          return value[0];
        }
        return value;
      }, 2);
    }
  };
  parseIntelligently(source) {
    try {
      return Std.parsers.CommonFormatParserL1.parse(source);
    } catch (error) { }
    return source;
  }
  reduceTasks(input) {
    if (typeof input === "string") {
      return this.parseIntelligently(input);
    } else if (typeof input === "number") {
      return input;
    } else if (typeof input === "function") {
      if (input.info) return this.reduceTasks(input.info);
    } else if (typeof input === "object") {
      if (Array.isArray(input)) {
        if(input.length === 1) {
          if(input[0].type === "access") {
            return input[0];
          }
        }
        return input.map(it => this.reduceTasks(it));
      } else if (input.type === "call" && Array.isArray(input.args)) {
        return input;
        return {
          ...input,
          args: this.reduceTasks(input.args),
        };
      }
    }
    return input;
  }
  createMention_byMe(id, loc) {
    const info = [];
    const extender = function (...args) {
      extender.info.push({
        type: "call",
        id: id,
        loc: Std.classes.SourceReflector.getCallerLocation(),
        args: args,
      });
      return extender;
    };
    Object.assign(extender, { info });
    extender.info.push({ type: "access", id: id, loc });
    this.mentions.push(extender.info);
    return extender;
  }
  createMention(id, loc) {
    return this.createMentionProxy(id, [], loc);
  }
  createMentionProxy(id, path, loc) {
    const info = [];
    const extender = function (...args) {
      return extender;
    };
    info.push({
      type: "access",
      id:[id,...path],
      //loc,
    });
    this.mentions.push(info);
    const proxy = new Proxy(extender, {
      get: (target, property) => {
        if (typeof property === "symbol") return undefined;
        if (property === "info") return info;
        if (property === "then") return undefined;
        if(property === "toJSON") return (...args) => this.constructor.functions.proxyToJSON(info.length === 1 ? info[0] : info, ...args);
        return this.createMentionProxy(
          id,
          [...path, property],
          //Std.classes.SourceReflector.getCallerLocation()
        );
      },
      apply: (target, scope, args) => {
        const callMention = {
          type: "call",
          id: [id,...path],
          //loc: Std.classes.SourceReflector.getCallerLocation(),
          args,
        };
        $moduler.assert(info.at(-1).type === "access", "This is senseless and irrational (64821)");
        info[info.length-1] = callMention;
        return info.length === 1 ? info[0] : info;
      },
    });
    return proxy;
  }
  constructor(controller, cloneOfReader = null) {
    Set_controller: {
      this.controller = controller;
    }
    Set_mentions: {
      // las mentions es para registrar las apariciones de variables en runtime, recolección de datos brutos
      this.mentions = [];
    }
    Set_data: {
      // el data es para recolectar los datos interesantes de la lectura del calendario (menciones pero ya ordenadas)
      this.data = null;
    }
    Set_locals: {
      // las locals son para inyectar variables y no fallbackear a menciones del proxy
      this.locals = Object.assign({}, ...[
        this._api || (this._api = CalendarReader.createApiForController(this.controller)),
        this._scope || (this._scope = {}),
      ]);
    }
    Set_proxy: {
      // el proxy es para hookear el acceso a variables de ámbito o globales, con el with({}) {} y crear menciones
      
      this.proxy = new Proxy(this._scope, {
        has() {
          return true;
        },
        get: (target, property, scope) => {
          if (typeof property === "symbol") return undefined;
          if (property in this.locals) return this.locals[property];
          return this.createMention(property, Std.classes.SourceReflector.getCallerLocation());
        }
      });
    }
    Set_debug: {
      // el debug es temporal
      this.debug = { reloadCounter: 0 };
    }
    Reset_properties: {
      // la llamada a reset es para inicializar las variables propias del reader (data y mentions)
      this.reset();
    }
    Inherit_from_parent: {
      // se inicializa el parent después y a parte para dejar claro el pegamento entre clones
      if (cloneOfReader) {
        this.locals = cloneOfReader.locals;
        this.mentions = Std.classes.ObjectReflector.cloneData(cloneOfReader.mentions);
        this.data = Std.classes.ObjectReflector.cloneData(cloneOfReader.data);
      }
    }
  }
  clone() {
    return new CalendarReader()
  }
  addLocals(moreLocals = {}) {
    Object.assign(this.locals, moreLocals);
    return this;
  }
  reset() {
    this.mentions = [];
    this.data = this.generateNewData();
  }
  generateNewData() {
    return {
      currentDay: "unspecified",
      days: {},
    };
  }
  static constants = {
    sourceFormatter: {
      before: `const calendar = this;with(scope) {`,
      after: `}`,
    },
  };

  formatSourceToEvaluable(source = this.controller.source) {
    const sf = this.constructor.constants.sourceFormatter;
    return `${sf.before}${source}${sf.after}`;
  }
  reload(source = this.controller.source) {
    console.log("[*] Calendar reload counter (debug): " + (this.debug.reloadCounter++));
    return this.load(source, true);
  }
  async load(sourceInput = this.controller.source, reset = false) {
    let sourceFormatted;
    Reset_data: {
      if (!reset) {
        this.reset();
      }
    }
    Format_source: {
      sourceFormatted = this.formatSourceToEvaluable(sourceInput);
    }
    Log_environment: {
      console.log("[*] Loading calendar script:");
      console.log("[*] Local injections:");
      const keys = Object.keys(this.locals);
      for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        console.log(`  - ${key}: ${typeof this.locals[key]}`);
      }
      console.log(sourceFormatted);
    }
    Evaluate_source: {
      try {
        //console.log("evaluating js from calendar reader:", sourceFormatted);
        await Std.functions.createAsyncFunction(sourceFormatted, ["scope"]).call(this.controller, this.proxy);
      } catch (error) {
        console.log(error);
      }
    }
    Export_data: {
      this.data = this.controller.reader.data;
    }
  }
  static Cacheable = class CalendarCacheableReader extends this {
  reload(indexOfEditedDay = -1, specificText = null) {
    const currentDay = new Date();
    let source, sourceDays, currentDayIndex;
    Cacheable_steps: {
      Step_0_Check_if_cache_is_reusable: {

      }
      Step_1_Split_source_into_days: {}
      Step_2_Find_index_in_days_of_current_day: {}
      Step_3_Load_script_part_of_all_days_until_current_day_or_later: {}
      Step_4_Save_a_clone_of_data_and_index_in_days_of_current_day: {}
    }
    Step_5_Load_script_part_of_all_days_since_current_day: {}
    Step_5_Return_final_data_state_while_caching_data_and_index: {}
  }
};
},
              CalendarController: Std.all.CalendarController = Std.classes.CalendarController = class CalendarController {
  static from(...args) {
    return new this(...args);
  }
  constructor(sourceOrParent) {
    let source, parent;
    if(typeof sourceOrParent === "string") source = sourceOrParent;
    else if(sourceOrParent instanceof CalendarController) {
      parent = sourceOrParent;
      source = parent.source;
    }
    else throw new Error("Required «arguments[0]» to be string or instance of «CalendarController» on «CalendarController.constructor»");
    this.source = source;
    this.memory = new CalendarAPI.tools.CalendarMemory(this);
    this.reader = new CalendarAPI.tools.CalendarReader(this);
    this.reload();
  }
  setSource(source) {
    this.source = source;
    this.reload();
    return this;
  }
  getData() {
    return this.reader.data;
  }
  reload() {
    this.memory.reload();
    this.reader.reload();
  }
  clone() {
    return new this.constructor(this);
  }
  static utils = {
    getMonthMatrix: function getMonthMatrix(date) {
  const date2 = new Date(date);
  const month = date2.getMonth();
  date2.setMonth(month+1);
  date2.setDate(0);
  const day = date2.getDate();
  return [...Array(day).keys()].reduce((out, it) => {
    out[it] = null;
    return out;
  }, {});
},
  }
},
            },
            from(source) {
              return this.tools.CalendarController.from(source);
            }
          },
        },
      ], this);
    }
  };
});

/* Example: 


await Std.classes.ModuleLoader.load("StdCalendarAPI");
c=Std.classes.CalendarAPI.from(`

Day("22/12/2026", "A solo 3 días de Navidad");
At("05:00", comer(arroz, sopa, fruta, leche, "1h", tv), porrillo)

`)
c.memory.update(0, {msg:200});
c.memory.update(1, {msg:300});
c.memory.update(2, {msg:400});
console.log(c.source);
console.log(c.reader.mentions);
console.log(c.reader.data);
console.log(c.reader.data.days["22/12/2026"]["05:00"][0].tasks);


*/