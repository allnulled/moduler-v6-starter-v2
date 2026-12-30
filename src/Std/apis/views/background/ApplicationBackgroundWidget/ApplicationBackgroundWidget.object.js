Std.classes.ViewsRegistry.set("ApplicationBackgroundWidget", {
  name: "ApplicationBackgroundWidget",
  template: $compiler.inject.string("@/src/Std/apis/views/background/ApplicationBackgroundWidget/ApplicationBackgroundWidget.view.html"),
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.ApplicationBackgroundWidget.created"});
    Std.objects.GlobalBackground = this;
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.ApplicationBackgroundWidget.mounted"});
    this.refreshBackgroundImage();
  },
  data: function() {
    return {};
  },
  methods: {
    setBackgroundImage(urlBrute = "none") {
      if(urlBrute === "none") {
        this.$el.children[0].style.backgroundImage = "none";
      } else {
        const url = $moduler.normalizationOf(urlBrute);
        this.$el.children[0].style.backgroundImage = `url(${url})`;
      }
    },
    async refreshBackgroundImage () {
      const backgroundModule = await Std.objects.Idbfs.import.try("apps/escritorio/fondo.js");
      if(typeof backgroundModule !== "string") {
        return Std.objects.GlobalToastPort.log("🔴 No se cambió el fondo porque «apps/escritorio/fondo.js» no retornó una URL");
      }
      const backgroundUrl = typeof backgroundModule === "function" ? await backgroundModule : backgroundModule;
      this.setBackgroundImage(backgroundUrl);
      Std.objects.GlobalToastPort.log("🌠 Fondo de escritorio cambiado")
    },
  },
})