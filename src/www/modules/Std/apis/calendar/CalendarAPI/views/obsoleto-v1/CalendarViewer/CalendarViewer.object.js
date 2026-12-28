Std.classes.ViewsRegistry.set("CalendarViewer", {
  name: "CalendarViewer",
  template: $compiler.inject.string("./CalendarViewer.view.html"),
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
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarViewer.created"});
    this.$locals = {
      isLoaded: false,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.CalendarViewer.mounted"});
    
  },
  methods: {
    refresh() {
      this.calendar.reload();
    }
  },
  static: {
    
  }
})