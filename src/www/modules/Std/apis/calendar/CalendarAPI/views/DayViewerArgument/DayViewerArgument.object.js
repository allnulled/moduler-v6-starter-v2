Std.classes.ViewsRegistry.set("DayViewerArgument", {
  name: "DayViewerArgument",
  template: $compiler.inject.string("./DayViewerArgument.view.html"),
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
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayViewerArgument.created"});
    this.$locals = {};
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayViewerArgument.mounted"});
    this.syncView();
  },
  computed: {},
  methods: {
    syncView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayViewerArgument.methods.syncView"});
    }
  },
  static: {}
})


