Std.classes.ViewsRegistry.set("LocationBar", {
  name: "LocationBar",
  template: $compiler.inject.string("@/src/Std/apis/files/views/LocationBar/LocationBar.view.html"),
  props: {
    filesystemView: {
      type: Object,
      default: () => {},
    },
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.LocationBar.created" });
    this.$locals = {
      path: this.filesystemView.location,
    };
  },
  methods: {
    synchronizeLocation() {
      this.$locals.path = this.filesystemView.$locals.location || '(root)';
    },
    refreshView() {
      this.synchronizeLocation();
      this.$forceUpdate(true);
    }
  },
  mounted() {
    this.refreshView();
  },
  static: {
    
  }
})