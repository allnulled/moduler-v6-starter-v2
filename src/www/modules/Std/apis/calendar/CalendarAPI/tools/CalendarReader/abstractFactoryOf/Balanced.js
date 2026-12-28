function Balanced(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Balanced»");
  return function(...args) {
    return {
      category: "Balanced",
      args: args,
    };
  };
}