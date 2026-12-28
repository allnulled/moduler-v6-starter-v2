Std.classes.ViewsRegistry.set("DayView", {
  name: "DayView",
  template: $compiler.inject.string("./DayView.view.html"),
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
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayView.created"});
    this.$locals = {
      isLoaded: false,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.DayView.mounted"});
    
  },
  methods: {
    
  },
  static: {
    
  }
})