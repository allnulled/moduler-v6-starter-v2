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
      weekDays: ["L", "M", "X", "J", "V", "S", "D"],
      weeks: null,
    };
  },
  mounted() {
    this.syncView(true);
    window.lcv = this;
  },
  computed: {
    dayCells() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.computed.dayCells" });
      if(!this.$refs.calendarBody) return -2;
      return [...this.$refs.calendarBody.querySelectorAll(".calendar_day")].filter(i => i.textContent.length);
    },
  },
  methods: {
    selectDay(day) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.selectDay" });
      this.explorer.goto(`view/${StdDate.from(day.date).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`)
    },
    updateData() {
      this.updateMonth();
    },
    syncView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncView" });
      this.updateData();
      this.syncDays();
      this.$forceUpdate(true);
    },
    updateMonth() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.updateMonth" });
      const currentDate = this.explorer.$locals.selected.moment;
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
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.syncDays" });
      const allCells = this.dayCells;
      if(!Array.isArray(allCells)) return -2;
      const currentDay = this.explorer.$locals.selected.moment.format("dd").replace(/^0+/g,"");
      for(let index=0; index<allCells.length; index++) {
        const cell = allCells[index];
        cell.classList.remove("selected");
        const cellDay = cell.getAttribute("data-calendar-day");
        if(cellDay === currentDay) {
          cell.classList.add("selected");
        }
      }
    },
    hasWeekDays(week) {
      for(let index=0; index<week.length; index++) {
        const day = week[index];
        if(day !== null) return true;
      }
      return false;
    },
    goToDay(day) {
      return this.explorer.goto(`edit/${this.explorer.$locals.selected.moment.newClone.set({ day: day.date.getDate() }).format(Std.views.CalendarExplorer1.static.symbols.STANDARD_DATE_FORMAT)}`);
    }
  },
  static: {}
})


