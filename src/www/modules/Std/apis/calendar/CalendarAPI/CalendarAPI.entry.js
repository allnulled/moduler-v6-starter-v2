module.exports = $moduler.export("#CalendarAPI", async function () {
  await Std.classes.JsTransformer.loadLibraries();
  return Std.classes.CalendarAPI = class CalendarAPI {
    // static FastTaskParser = Std.parsers.fasttasklang;
    static {
      $moduler.toolkit.makeClass([
        {
          static: {
            views: {
              CalendarExplorer: Std.all.CalendarExplorer1,
              CalendarEditor: Std.all.CalendarEditor = Std.classes.CalendarEditor = $compiler.inject.source("./views/CalendarEditor/CalendarEditor.object.js"),
              CalendarViewer: Std.all.CalendarViewer = Std.classes.CalendarViewer = $compiler.inject.source("./views/CalendarViewer/CalendarViewer.object.js"),
              CalendarViewer: Std.all.CalendarViewer = Std.classes.CalendarViewer = $compiler.inject.source("./views/CalendarViewer/CalendarViewer.object.js"),
              DayViewer: Std.all.DayViewer = Std.classes.DayViewer = $compiler.inject.source("./views/DayViewer/DayViewer.object.js"),
              DayViewerArgument: Std.all.DayViewerArgument = Std.classes.DayViewerArgument = $compiler.inject.source("./views/DayViewerArgument/DayViewerArgument.object.js"),
            },
            tools: {
              CalendarMemory: Std.all.CalendarMemory = Std.classes.CalendarMemory = $compiler.inject.source("./tools/CalendarMemory/CalendarMemory.class.js"),
              CalendarReader: Std.all.CalendarReader = Std.classes.CalendarReader = $compiler.inject.source("./tools/CalendarReader/CalendarReader.class.js"),
              CalendarController: Std.all.CalendarController = Std.classes.CalendarController = $compiler.inject.source("./tools/CalendarController/CalendarController.class.js"),
            },
            from(source) {
              return this.tools.CalendarController.from(source);
            }
          },
        },
      ], this);
    }
  };
});

/* Example: 


await Std.classes.ModuleLoader.load("StdCalendarAPI");
c=Std.classes.CalendarAPI.from(`

Day("22/12/2026", "A solo 3 días de Navidad");
At("05:00", comer(arroz, sopa, fruta, leche, "1h", tv), porrillo)

`)
c.memory.update(0, {msg:200});
c.memory.update(1, {msg:300});
c.memory.update(2, {msg:400});
console.log(c.source);
console.log(c.reader.mentions);
console.log(c.reader.data);
console.log(c.reader.data.days["22/12/2026"]["05:00"][0].tasks);


*/