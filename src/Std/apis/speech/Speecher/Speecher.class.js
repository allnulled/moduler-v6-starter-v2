class Speecher {
  static talk(text) {
    return Std.functions.talkLongText(text);
  }
  static talkMarkdown(mdCode) {
    const text = Std.classes.Markdowner.extractPlainText(mdCode);
    return this.talk(text);
  }
}