Std.classes.ViewsRegistry.set("TabbedView", {
  name: "TabbedView",
  template: $compiler.inject.string("@/src/Std/apis/views/containers/TabbedView/TabbedView.view.html"),
  props: {
    view: {
      type: Object,
      default: () => ({}),
    },
    args: {
      type: Object,
      default: () => ({}),
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.created"});
    Sanitize_unwrapped_templates: {
      this.view.template = this.fixUnwrappedHtml(this.view.template);
    }
    this.$locals = {
      currentView: this.view,
      currentArgs: this.args,
    };
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.mounted"});
    this.setView(this.$locals.currentView, this.$locals.currentArgs);
  },
  methods: {
    fixUnwrappedHtml(html) {
      if(html.trim().startsWith("<")) return html;
      return `<div>${html}</div>`;
    },
    refreshView() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.methods.refreshView"});
      this.$forceUpdate(true);
    },

    // @TOREVIEW: de aquí para adelante, revisar.

    setView(view, args = {}) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.methods.setView"});
      const { ViewsRegistry } = Std.all;
      Validate_input: {
        $moduler.assert(typeof view === "object", `Required parameter «view» to be object but «${typeof view}» was found instead on «Std.objects.TabbedView.methods.setView»`);
        $moduler.assert(typeof view.template === "string", `Required property «view.template» to be string but «${typeof view}» was found instead on «Std.objects.TabbedView.methods.setView»`);
        $moduler.assert(typeof args === "object", `Required property «args» to be object but «${typeof args}» was found instead on «Std.objects.TabbedView.methods.setView»`);
      }
      Unregister_previous: {
        if(this.$locals.currentView.name && ViewsRegistry.get(this.$locals.currentView.name)?.isVolatile) {
          ViewsRegistry.delete(this.$locals.currentView.name);
        }
      }
      Sanitize_unwrapped_templates: {
        view.template = this.fixUnwrappedHtml(view.template);
      }
      Sanitize_objectual_data: {
        if(typeof view.data !== "object") break Sanitize_objectual_data;
        const copyOfData = {...view.data};
        view.data = function() {
          return copyOfData;
        };
      }
      Register_new_or_polyfill_with_old: {
        if(!view.name) {
          view.name = `TabbedViewUnit${Std.classes.Randomizer.getRandomNumbers(10)}`;
        }
        if(!(view.name in Std.externals.Vue2.options.components)) {
          ViewsRegistry.set(view.name, {
            isVolatile: true,
            ...view,
          });
        } else {
          view = { ...view, ...ViewsRegistry.get(view.name) };
        }
      }
      Hydrate_view: {
        this.$locals = {};
        this.$locals.currentArgs = args;
        this.$locals.currentView = view;
        this.refreshView();
      }
    },
    setHtml(html) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.methods.setHtml"});
      return this.setView({
        template: html,
      });
    },
    getContent() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.TabbedView.methods.getContent"});
      return this.$refs.content;
    }
  }
})