Std.classes.ViewsRegistry.set("MonthView", {
  name: "MonthView",
  template: $compiler.inject.string("./MonthView.view.html"),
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
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.MonthView.created"});
    this.$locals = {
      isLoaded: false,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.MonthView.mounted"});
    
  },
  methods: {
    
  },
  static: {
    
  }
})