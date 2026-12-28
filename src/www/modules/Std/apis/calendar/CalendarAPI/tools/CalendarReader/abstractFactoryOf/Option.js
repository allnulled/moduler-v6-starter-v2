function Option(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Option»");
  return function(...args) {
    return {
      category: "Option",
      args: args,
    };
  };
}