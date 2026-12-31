Std.classes.ViewsRegistry.set("CalendarViewer", {
  name: "CalendarViewer",
  template: $compiler.inject.string("./CalendarViewer.view.html"),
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
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.computed.dayCells" });
      if (!this.$refs.calendarBody) return -2;
      return [...this.$refs.calendarBody.querySelectorAll(".calendar_day")].filter(i => i.textContent.length);
    },
  },
  methods: {
    selectDay(day) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.selectDay" });
      return this.explorer.goto(`view/${StdDate.from(day.date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectDate(date) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.selectToday" });
      return this.explorer.goto(`view/${StdDate.from(date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    selectToday() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.selectToday" });
      return this.explorer.goto("view/today");
    },
    editDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.editDay" });
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    viewNextMonth() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.viewNextMonth" });
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 1}).increase({ month: 1 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    viewPreviousMonth() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.viewPreviousMonth" });
      return this.explorer.goto(`view/${this.explorer.$locals.selected.moment.newClone.set({ day: 0 }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    },
    updateData() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.updateData" });
      this.updateUid();
      this.updateWeeks();
      this.updateVolatileData();
      this.updateDayViewerArgs();
    },
    updateUid() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.updateUid" });
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
    },
    async updateDayViewerArgs() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.updateDayViewerArgs" });
      const currentDate = this.explorer.$locals.selected.moment;
      const currentDay = currentDate.format("YYYY/MM/dd");
      const allOutput = Std.classes.CalendarController.from(await this.explorer.$locals.cached.script.source).reader.data;
      const dayLog = allOutput.days[currentDay];
      this.$locals.dayViewer.args.dayLog = dayLog;
    },
    syncView(updatingData = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncView" });
      if(updatingData) {
        this.updateData();
      }
      this.syncCalendar();
      this.syncDayViewer();
      this.$forceUpdate(true);
    },
    syncDayViewer() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncDayViewer" });
      const { view, args } = this.$locals.dayViewer;
      this.$refs.dayViewer.setView(view, args);
    },
    syncCalendar() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncCalendar" });
      this.syncMonth();
      this.syncDayDetails();
    },
    syncMonth() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncMonth" });
      this.syncDays();
    },
    updateVolatileData() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.updateVolatileData" });
      this.$locals.volatile = {
        viewingMonth: null,
      };
    },
    updateWeeks() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.updateWeeks" });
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
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncDays" });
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
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.syncDayDetails" });
      // @TODO: leer con el reader en teoría.
      this.syncDayViewer();
    },
    hasWeekDays(week) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.hasWeekDays" });
      for (let index = 0; index < week.length; index++) {
        const day = week[index];
        if (day !== null) return true;
      }
      return false;
    },
    goToDay(day) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarViewer.methods.goToDay" });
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


