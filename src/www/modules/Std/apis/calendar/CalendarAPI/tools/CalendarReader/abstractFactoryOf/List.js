function List(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.List»");
  return function(...args) {
    return {
      category: "List",
      args: args,
    };
  };
}