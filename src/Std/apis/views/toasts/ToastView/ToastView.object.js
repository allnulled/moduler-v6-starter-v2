Std.classes.ViewsRegistry.set("ToastView", {
  name: "ToastView",
  template: $compiler.inject.string("@/src/Std/apis/views/toasts/ToastView/ToastView.view.html"),
  props: {
    port: {
      type: Std.externals.Vue2,
      required: true,
    },
    toast: {
      type: Object,
      required: true,
    }
  },
  created() {
    Object.assign(this.$locals = {
      click: Std.functions.noop,
    }, this.toast);
  },
  data() {
    return {};
  },
  computed: {},
  methods: {},
});