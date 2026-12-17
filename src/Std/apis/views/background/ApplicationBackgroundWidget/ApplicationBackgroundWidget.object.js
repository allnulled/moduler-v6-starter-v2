Std.classes.ViewsRegistry.set("ApplicationBackgroundWidget", {
  name: "ApplicationBackgroundWidget",
  template: $compiler.inject.string("@/src/Std/apis/views/background/ApplicationBackgroundWidget/ApplicationBackgroundWidget.view.html"),
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.ApplicationBackgroundWidget.created"});
    Std.objects.GlobalBackground = this;
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.ApplicationBackgroundWidget.mounted"});
    (async () => {
      const backgroundUrl = await Std.objects.Idbfs.import.try("sys/background.js");
      if(typeof backgroundUrl !== "string") {
        Me_siento_culpable: {
          break Me_siento_culpable;
          this.setBackgroundImage(`https://picsum.photos/id/${Std.classes.Randomizer.getRandomIntegerBetween(1,1080)}/800/1200`);
        }
      } else {
        this.setBackgroundImage(backgroundUrl);
      }
    })();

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
    }
  },
})