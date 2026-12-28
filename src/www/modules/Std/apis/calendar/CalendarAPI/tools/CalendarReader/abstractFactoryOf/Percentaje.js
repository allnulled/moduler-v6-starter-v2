function Percentaje(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Percentaje»");
  return function(...args) {
    return {
      category: "Percentaje",
      args: args,
    };
  };
}