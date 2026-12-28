function Random(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Random»");
  return function(...args) {
    return {
      category: "Random",
      args: args,
    };
  };
}