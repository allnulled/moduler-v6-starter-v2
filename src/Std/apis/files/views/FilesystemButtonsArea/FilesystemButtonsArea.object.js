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
    Object.assign(this.$locals = {}, {
      currentArea: this,
      head: this.filesystemView.$locals.buttons[this.side].head,
      tail: this.filesystemView.$locals.buttons[this.side].tail,
    });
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
    async synchronizeButtons(withConditions = true) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemButtonsArea.methods.synchronizeButtons" });
      Object.assign(this.$locals, {
        head: this.filesystemView.$locals.buttons[this.side].head,
        tail: this.filesystemView.$locals.buttons[this.side].tail,
      });
      if (withConditions) {
        const syncEventContext = new this.$options.static.SyncEventContext(this);
        this.$locals.headConditions = await Promise.all(this.$locals.head.map(button => button.condition(this.filesystemView, { syncEventContext, area: this, button })));
        this.$locals.tailConditions = await Promise.all(this.$locals.tail.map(button => button.condition(this.filesystemView, { syncEventContext, area: this, button })));
      }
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
    findFirstButtonWhere(filter, parts = undefined) {
      if (!parts) parts = ["head", "tail"];
      Iterating_parts:
      for (let indexPart = 0; indexPart < parts.length; indexPart++) {
        const part = parts[indexPart];
        const currentButtons = this.$locals[part];
        Iterating_buttons_of_each_part:
        for (let indexButton = 0; indexButton < currentButtons.length; indexButton++) {
          const currentButton = currentButtons[indexButton];
          const vueRef1 = this.$refs[`button_${part}_${indexButton}`];
          if (typeof vueRef1 === "undefined") continue Iterating_buttons_of_each_part;
          const currentElement = Array.isArray(vueRef1) ? vueRef1.at(-1) : vueRef1;
          const result = filter(currentElement, {
            part: part,
            index: indexButton,
            element: currentElement,
            button: currentButton,
            area: this,
            fsview: this.filesystemView
          });
          if (result) return {
            button: currentButton,
            index: indexButton,
            element: currentElement,
          };
        }
      }
      return null;
    },
    getIconSize() {
      return (((this.side === "right") && Std.classes.Environmenter.browser.isMobileByInitialWidth) ? 18 : 18) + "px";
    }
  },
  static: {
    SyncEventContext: class SyncEventContext {
      constructor(area) {
        this.area = area;
        this.fsview = area.filesystemView;
        this.cache = {};
      }
      isWhatever() {
        return true;
        // @DESCARTADO toolbox, pero queda de ejemplo para siguientes: (parte 1)
        const cacheResult = this.cache.isToolboxSelected;
        if (typeof cacheResult !== "undefined") return cacheResult;
        const matched = this.area.findFirstButtonWhere((element, metadata) => {
          return metadata.button.icon === "toolbox";
        });
        if(!matched) return false;
        return this.cache.isToolboxSelected = matched.element.classList.contains("selected");
      }
    }
  }
})