Std.classes.ViewsRegistry.set("Breadcrumb", {
  name: "Breadcrumb",
  template: $compiler.inject.string("@/src/Std/apis/views/breadcrumb/Breadcrumb/Breadcrumb.view.html"),
  props: {
    of: {
      type: Array,
      default: () => [],
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.Breadcrumb.created"});
    this.$locals = {
      parts: this.of,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.Breadcrumb.mounted"});
  },
  methods: {
    setParts(parts) {
      $moduler.assert(Array.isArray(parts), "Required array");
      parts.forEach((part, index) => {
        $moduler.assert(typeof part === "object", `Required at ${index} to be object but «${typeof part}» was found instead on «Breadcrumb.methods.setParts»`);
        $moduler.assert((typeof part.text === "string") || (typeof part.icon === "string"), `Required string at .text or .icon at ${index}`);
        $moduler.assert(typeof part.click === "function", `Required string at .text or .icon at ${index}`);
      });
      this.$locals.parts = parts;
      this.$locals.uid = Std.classes.Randomizer.getRandomLetters(10);
      this.$forceUpdate(true);
    },
  }
})