function Repeated(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Repeated»");
  return function(...args) {
    return {
      category: "Repeated",
      args: args,
    };
  };
}