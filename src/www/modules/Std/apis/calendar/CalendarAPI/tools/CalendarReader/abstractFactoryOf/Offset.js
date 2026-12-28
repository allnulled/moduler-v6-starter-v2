function Offset(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Offset»");
  return function(...args) {
    return {
      category: "Offset",
      args: args,
    };
  };
}