Std.classes.ViewsRegistry.set("FilesystemButtonsArea", {
  name: "FilesystemButtonsArea",
  template: $compiler.inject.string("@/src/Std/apis/files/views/FilesystemButtonsArea/FilesystemButtonsArea.view.html"),
  props: {
    filesystemView: {
      type: Std.externals.Vue2,
      required: true,
    },
    side: {
      type: String,
      required: true,
    },
    orientation: {
      type: String,
      default: () => "horizontal",
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.created" });
    Validations: {
      $moduler.assert(["horizontal", "vertical"].includes(this.orientation), "Required property «orientation» to have a valid value");
    }
    this.$locals = {
      head: false,
      tail: false,
    };
  },
  mounted() {
    this.refreshView();
  },
  methods: {
    add(item, action = "prepend", target = "head") {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.add" });
      $moduler.assert(["append", "prepend"].includes(action), "Required parameter «action» to have a valid value");
      $moduler.assert(["head", "tail"].includes(target), "Required parameter «target» to have a valid value");
      $moduler.assert(typeof item === "object", "Required parameter «item» to be object");
      $moduler.assert(typeof item.text === "string" || typeof item.icon === "string", "Required parameter «text» or «icon» to be string");
      $moduler.assert(typeof item.click === "function", "Required parameter «click» to be function");
      this[target][action === "append" ? "push" : "unshift"](item);
      this.refreshView();
    },
    async synchronizeButtons() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.synchronizeButtons" });
      Object.assign(this.$locals, {
        head: this.filesystemView.$locals.buttons[this.side].head,
        tail: this.filesystemView.$locals.buttons[this.side].tail,
      });
      this.$locals.headConditions = await Promise.all(this.$locals.head.map(button => button.condition(this.filesystemView)));
      this.$locals.tailConditions = await Promise.all(this.$locals.tail.map(button => button.condition(this.filesystemView)));
    },
    async refreshView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.refreshView" });
      await this.synchronizeButtons();
      this.$forceUpdate(true);
    },
    showSelf() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.showSelf" });
      return this.$el.classList.remove("not_shown");
    },
    hideSelf() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.hideSelf" });
      return this.$el.classList.add("not_shown");
    },
    toggleSelf() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.toggleSelf" });
      return this.$el.classList.toggle("not_shown");
    },
  },
  static: {
    
  }
})