Std.classes.ViewsRegistry.set("ToastPort", {
  name: "ToastPort",
  template: $compiler.inject.string("@/src/Std/apis/views/toasts/ToastPort/ToastPort.view.html"),
  props: {},
  created() {
    this.$locals = {
      self: this,
      toasts: [],
    };
  },
  mounted() {
    Export_globally: {
      Std.objects.GlobalToastPort = this;
    }
  },
  computed: {},
  methods: {
    log(input) {
      const args = {
        title: null,
        message: null,
        footer: null,
        click: null,
        icon: null,
        timeout: this.$options.static.duration.SHORTEST,
      };
      if(input instanceof Error) {
        Object.assign(args, {
          title: `Error of type ${input.name}`,
          message: input.message,
        });
      } else if(typeof input === "object") {
        Object.assign(args, input);
      } else {
        args.message = input;
      }
      const controller = new this.$options.static.classes.ToastController(args, this);
      this.$locals.toasts.push(controller);
      this.$forceUpdate(true);
      return controller;
    }
  },
  static: {
    duration: {
      SHORTEST: 2000,
      SHORTER: 3000,
      SHORT: 4000,
      MEDIUM: 6000,
      LONG: 8000,
    },
    classes: {
      ToastController: class ToastController {
        constructor(args, toastPort) {
          this.args = args;
          if(this.args.timeout !== 0) {
            this.timeoutId = setTimeout(() => this.close(), this.args.timeout);
          }
          this.port = toastPort;
        }
        close() {
          const toastsList = this.port.$locals.toasts;
          const pos = toastsList.indexOf(this);
          if(pos === -1) return false;
          toastsList.splice(pos, 1);
          this.port.$forceUpdate(true);
          return pos;
        }
      }
    }
  }
});