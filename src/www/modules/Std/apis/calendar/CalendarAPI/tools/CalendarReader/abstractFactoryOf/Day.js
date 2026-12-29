function Day(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Day»");
  return function(...args) {
    const curr = StdDate.safelyFrom(args[0]).format("YYYY/MM/dd");
    const title = args[1] || null;
    $moduler.assert(typeof curr === "string", "Required «arguments[0]» to be string on «Day»");
    $moduler.assert((title === null) || (typeof title === "string"), "Required «arguments[1]» to be string or null on «Day»");
    const days = controller.reader.data.days;
    $moduler.assert(!(curr in days), "Cannot register same day twice: " + curr);
    days[curr] = {};
    if(title) days[curr].metadata = { title };
    controller.reader.data.currentDay = curr;
    return days[curr];
  };
}