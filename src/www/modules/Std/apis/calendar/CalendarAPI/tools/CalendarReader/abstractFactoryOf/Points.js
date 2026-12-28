function Points(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Points»");
  return function(...args) {
    return {
      category: "Points",
      args: args,
    };
  };
}