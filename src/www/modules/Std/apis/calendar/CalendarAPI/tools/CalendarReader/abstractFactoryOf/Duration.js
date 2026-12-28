function Duration(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Duration»");
  return function(...args) {
    return {
      category: "Duration",
      args: args,
    };
  };
}