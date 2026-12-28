Std.classes.ViewsRegistry.set("CalendarSelector", {
  name: "CalendarSelector",
  template: $compiler.inject.string("./CalendarSelector.view.html"),
  props: {
    onClick: {
      type: Function,
      default: Std.functions.noop,
    },
    initDate: {
      type: Date,
      default: () => new Date(),
    }
  },
  data() {
    return {
      
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarSelector.created"});
    this.$locals = {
      isLoaded: false,
      currentDate: this.initDate,
      monthMatrix: null,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarSelector.mounted"});
    this.reload();
  },
  computed: {},
  methods: {
    reload() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarSelector.methods.reload"});
      const monthMatrix = [];
      const tempDate = StdDate.from(this.$locals.currentDate);
      tempDate.set({ month: tempDate.its.month + 1 });
      // @TOCOMPLETE
      this.$locals.monthMatrix = monthMatrix;
    }
  },
  static: {}
})