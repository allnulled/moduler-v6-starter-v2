Std.classes.ViewsRegistry.set("DayViewer", {
  name: "DayViewer",
  template: $compiler.inject.string("./DayViewer.view.html"),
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
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayViewer.mounted"});
    this.syncView();
    window.dv = this;
  },
  computed: {},
  methods: {
    syncView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayViewer.methods.syncView"});
    }
  },
  static: {}
})


