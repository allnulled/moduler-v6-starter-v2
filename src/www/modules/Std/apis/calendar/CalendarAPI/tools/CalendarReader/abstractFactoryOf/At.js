function At(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.At»");
  return function(...args) {
    const hourBrute = args[0];
    const hourObject = Std.parsers.CommonFormatParserL1.parse(typeof hourBrute === "number" ? "" + hourBrute : hourBrute);
    $moduler.assert(hourObject._type === "hour", "Required «arguments[0]» to be a well-formed «hour» on «At»");
    const date = Std.classes.DateFormatter.createDateByObject(hourObject);
    const hour = Std.classes.DateFormatter.formatDate(date, { format: "hh:mm" });
    const tasks = args.splice(1);
    const curr = controller.reader.data.currentDay;
    const days = controller.reader.data.days;
    if(!(curr in days)) days[curr] = {};
    const day = days[curr];
    if(!(hour in day)) day[hour] = [];
    const piece = {
      category: "At",
      day: curr,
      hour: hour,
      tasks: controller.reader.reduceTasks(tasks),
    };
    day[hour].push(piece);
    return piece;
  };
}