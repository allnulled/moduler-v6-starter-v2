Std.classes.ViewsRegistry.set("SpeechViewer", {
  name: "SpeechViewer",
  template: $compiler.inject.string("@/src/Std/apis/speech/views/SpeechViewer/SpeechViewer.view.html"),
  props: {
    text: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      default: () => "es-ES",
    },
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.SpeechViewer.created"});
    this.$locals = {
      parts: this.text.split(/\.+\n+|\n|\.+/).filter(Boolean),
      currentIndex: -1,
      isClosed: false,
    }
  },
  mounted() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.views.SpeechViewer.mounted"});
    this.startReading();
  },
  data: function() {
    return {};
  },
  methods: {
    async startReading() {
      const { $locals } = this;
      const dialog = Std.classes.Dialogs.findByElement(this.$el);
      while($locals.currentIndex < $locals.parts.length) {
        const part = $locals.parts[++$locals.currentIndex];
        if(!part) return this.finalizeReading();
        if(!this.$refs.currentText) return this.finalizeReading();
        if(dialog.thread.isClosed) return this.finalizeReading();
        this.$refs.currentText.textContent = part;
        this.$forceUpdate(true);
        const speech = Std.functions.talkLongText(part);
        this.$locals.currentSpeech = speech;
        await speech.promise;
      }
      this.finalizeReading();
    },
    finalizeReading() {
      const dialog = Std.classes.Dialogs.findByElement(this.$el);
      dialog?.close();
    }
  },
})