class Speecher {
  static talkMarkdown(mdCode) {
    const text = Std.classes.Markdowner.extractPlainText(mdCode);
    return this.talk(text);
  }
  static showMarkdown(mdCode) {
    const text = Std.classes.Markdowner.extractPlainText(mdCode);
    return this.show(text);
  }
  static talk(text) {
    return Std.functions.talkLongText(text);
  }
  static show(text, title, parentDialog = null) {
    return (parentDialog || Std.classes.Dialogs).openSubdialog({
      title: title || "Texto a voz",
      template: `<SpeechViewer :dynamicView="this" :text="text" />`,
      data: { text },
    });
  }
}