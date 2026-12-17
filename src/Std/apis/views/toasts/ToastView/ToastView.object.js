Std.classes.ViewsRegistry.set("ToastView", {
  name: "ToastView",
  template: $compiler.inject.string("@/src/Std/apis/views/toasts/ToastView/ToastView.view.html"),
  props: {
    port: {
      type: Std.externals.Vue2,
      required: true,
    },
    parameters: {
      type: Object,
      required: true,
    },
    controller: {
      type: Object,
      required: true,
    }
  },
  created() {
    Object.assign(this.$locals = {}, this.parameters);
  },
  data() {
    return {};
  },
  computed: {},
  methods: {},
});