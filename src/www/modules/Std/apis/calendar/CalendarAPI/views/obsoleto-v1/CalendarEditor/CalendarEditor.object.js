Std.classes.ViewsRegistry.set("CalendarEditor", {
  name: "CalendarEditor",
  template: $compiler.inject.string("./CalendarEditor.view.html"),
  props: {
    calendar: {
      type: Std.externals.Vue2,
      required: true,
    }
  },
  data() {
    return {
      
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.created"});
    this.$locals = {
      cache: {},
      isLoaded: false,
      /**
       * La página por la que está abierto el editor.
       */
      openedPageIndex: 0,
      /**
       * Los separadores de página encontrados por expresión regular
       */
      pageSeparators: [],
      /**
       * El contenido de todas las páginas: { header, body, index }
       */
      pages: [],
      /**
       * El índice de la página del día actual, que es la frontera del no-cacheo.
       */
      cacheableIndex: -1,
    };
  },
  async mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.mounted"});
    await this.reload(true);
    return await this.goToToday();
  },
  computed: {
    currentPage: {
      get() {
        return this.$locals.pages[this.$locals.openedPageIndex];
      }
    }
  },
  methods: {
    findPaginableDayCalls(source) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.findPaginableDayCalls"});
      return Std.functions.extractMatches(source, this.$options.static.regexForDays).map(part => {
        try {
          const [day, title] = this.$options.static.fromDayCallToData(part.text);
          const data = Std.parsers.CommonFormatParserL1.parse(day);
          $moduler.assert(data._type === "date", `Required «arguments[0]» to be valid «date» but «${data._type}» was found instead on «Day»`);
          return { day, title, ...part };
        } catch (error) {
          // @SILENCIANDO errores fuli
          return null;
        }
      }).filter(it => it !== null)
    },
    reload(updateUi = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.reload"});
      const source = this.calendar.$locals.controller.source;
      const pageSeparators = this.$locals.pageSeparators = this.findPaginableDayCalls(source);
      const pages = [[{ type: "separator", title:"preload" }]];
      let pagesCursor = 0;
      const Day = this.$options.static.DayPolyfill;
      let currentDay = "preload";
      let currentTitle = null;
      let cursor = 0;
      Iterating_page_separators:
      for(let index=0; index<pageSeparators.length; index++) {
        const part = pageSeparators[index];
        if(cursor < part.start) {
          let page1, page2;
          page1 = {
            type: "page",
            start: cursor,
            end: part.start,
            content: source.slice(cursor, part.start),
          };
          pages[pagesCursor].push(page1);
          currentDay = part.day;
          currentTitle = part.title;
          cursor = part.end;
          pages.push([{
            type: "separator",
            start: part.start,
            end: part.end,
            day: currentDay,
            title: currentTitle,
            content: part.text,
          }]);
          pagesCursor++;
        } else if(cursor === part.start) {
          currentDay = part.day;
          currentTitle = part.title;
          const page = {
            type: "separator",
            start: part.start,
            end: part.end,
            day: currentDay,
            title: currentTitle,
            content: part.text,
          };
          cursor = part.end;
          pages.push([]);
          pagesCursor++;
          pages[pagesCursor].push(page);
        } else if(cursor > part.start) {
          // @SHOULDNT
          continue Iterating_page_separators;
        }
      }
      if(cursor !== source.length) {
        const page = {
          type: "page",
          start: cursor,
          end: source.length,
          content: source.slice(cursor, source.length),
        };
        pages[pagesCursor].push(page);
      }
      this.$locals.pages = pages.map(page => {
        return {
          head: page[0] || null,
          body: page[1] || null,
        };
      })
      Sacar_indice_de_cacheabilidad: {
        this.$locals.cacheableIndex = 0;
        const allPages = this.$locals.pages;
        const todayDatestring = StdDate.now.format("dd/MM/YYYY");
        for(let index=0; index<allPages.length; index++) {
          const page = allPages[index];
          if(page.head.day === todayDatestring) {
            this.$locals.cacheableIndex = page.head.start;
          }
        }
      }
      this.$locals.isLoaded = true;
      if(updateUi) {
        this.$forceUpdate(true);
      }
    },
    async saveSource() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.saveSource"});
      const currentSourcePart = this.$refs.source.value;
      const openedPageIndex = this.$locals.openedPageIndex;
      const position = this.$locals.pages[openedPageIndex].body?.start || 0;
      const cacheablePosition = this.$locals.cacheableIndex;
      // console.log("[*] Este bloque de dia empieza en:", position);
      // console.log("[*] El índice de cacheabilidad está en:", cacheablePosition);
      const newSource = this.$locals.pages.reduce((out, page, pageIndex) => {
        if(pageIndex !== 0) out += "\n\n";
        out += (page.head.content ? page.head.content.trimEnd() + "\n" : "");
        out += (pageIndex === openedPageIndex ? currentSourcePart.trim() : page.body.content.trim()) || "";
        return out;
      }, "");
      Not_caching_state_right_now: {
        if(cacheablePosition < position) {
          // Proceso cacheable.
        } else {
          // Proceso no cacheable.
        }
      }
      console.log("[*] Saving calendario script:");
      console.log(newSource);
      await this.calendar.saveSource(newSource);
    },
    goToPreviousWeekDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.goToPreviousWeekDay" });
      return this.goToDay(this.calendar.$locals.selected.date.decrease({ day: 7 }));
    },
    goToPreviousDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.goToPreviousDay" });
      return this.goToDay(this.calendar.$locals.selected.date.decrease({ day: 1 }));
    },
    goToNextDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.goToNextDay" });
      return this.goToDay(this.calendar.$locals.selected.date.increase({ day: 1 }));
    },
    goToNextWeekDay() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.CalendarExplorer1.methods.goToNextWeekDay" });
      return this.goToDay(this.calendar.$locals.selected.date.increase({ day: 7 }));
    },
    async goToToday() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.goToToday"});
      return this.goToDay(StdDate.now);
    },
    async goToDay(dayBrute) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.goToDay"});
      const day = StdDate.from(dayBrute);
      const currentDay = day.format("dd/MM/YYYY");
      console.log(`[*] Going to day: ${currentDay}`);
      this.calendar.$locals.selected.date = day;
      //return await this.calendar.reload();
      const matchedPageIndexes = this.$locals.pages.map((page, index) => {
        return (page.head?.day === currentDay) ? index : null;
      }).filter(it => it !== null);
      if(!matchedPageIndexes.length) {
        const { pageCursor } = await this.insertDayInSource(day);
        console.log(`[*] Created new page ${pageCursor} for day ${currentDay} at calendario.`);
      }
      const currentPageIndex = matchedPageIndexes[0];
      console.log(`[*] Opening page ${currentPageIndex} of calendario.`);
      this.$locals.openedPageIndex = currentPageIndex;
      this.synchronizeContent();
    },
    async insertDayInSource(stdDate, content = "") {
      $moduler.assert(stdDate instanceof StdDate, "Required «arguments[0]» to be instance of StdDate on «CalendarEditor.methods.insertDayInSource»");
      const allPages = this.$locals.pages;
      const currentDay = stdDate.format("dd/MM/YYYY");
      const currentDayAlphabetical = currentDay.split("/").reverse();
      const source = this.calendar.$locals.controller.source;
      let sourceIndex = -1;
      let pageCursor = 0;
      Calcular_posicion_de_pagina: {
        Iterating_pages:
        for(let index=0; index<allPages.length; index++) {
          const page = allPages[index];
          const comparableDay = page.head?.day;
          if(!comparableDay) continue Iterating_pages;
          if(comparableDay === currentDay) {
            pageCursor = index;
            return pageCursor;
          }
          const comparableDayAlphabetical = comparableDay.split("/").reverse();
          if(currentDayAlphabetical < comparableDayAlphabetical) {
            pageCursor = index;
            break Iterating_pages;
          }
        }
        // Cogemos la anterior:
        pageCursor--;
        if(pageCursor < 0) {
          sourceIndex = source.length;
          break Calcular_posicion_de_pagina;
        }
        if(pageCursor === 0) {
          sourceIndex = allPages[1].head?.start || 0;
          break Calcular_posicion_de_pagina;
        }
        sourceIndex = allPages[pageCursor]?.body?.end || allPages[pageCursor+1]?.head?.start || source.length;
      }
      const begin = source.slice(0,sourceIndex).trimEnd();
      const output = `${begin}${begin.length ? "\n\n" : ""}Day("${currentDay}");\n${content || "\n"}\n${source.slice(sourceIndex).trimStart()}`;
      // await this.calendar.saveSource(output);
      return { pageCursor, sourceIndex, output, day: currentDay, injection: { body: content } };
    },
    synchronizeContent() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.synchronizeContent"});
      const openedPage = this.currentPage;
      console.log(this.currentPage);
      console.log(this.$locals.pages);
      console.log(this.calendar.$locals.controller.source);
      if(!openedPage) throw new Error("Problems synchronizing content");
      this.$refs.title.textContent = openedPage.head.title || "-";
      this.$refs.day.textContent = openedPage.head.day || "-";
      this.$refs.source.value = openedPage.body?.content.trim() || "";
    },
    showHighlightedCode() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.showHighlightedCode"});
      Std.classes.SyntaxHighlighter.showHighlightedCodeOf(this.$refs.source.value, "js", this.$el, {
        title: "Script part of: " + this.calendar.$locals.cache.dateSelectedFormattedToDay,
      });
    },
    showHighlightedFile() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.showHighlightedFile"});
      Std.classes.SyntaxHighlighter.showHighlightedCodeOf(this.calendar.$locals.controller.source, "js", this.$el, {
        title: this.calendar.targetFile,
      });
    },
    toggleCalendarDays(event) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.methods.toggleCalendarDays"});
      const isSelected = this.$refs.calendarSelector.classList.toggle("selected");
      if(event) event.target.classList[isSelected ? "add" : "remove"]("selected");
    }
  },
  static: {
    regexForDays: /(^|(?!\n))Day\([^)]+\)[^\n]*/g,
    DayPolyfill: (day, title) => ({ day, title }),
    fromDayCallToData: function(code) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarEditor.static.fromDayCallToData"});
      return JSON.parse(`[${code.replace(/^Day\(|\);/g, "")}]`);
    }
  }
})