function UserInput(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.UserInput»");
  return function(...args) {
    return {
      category: "UserInput",
      args: args,
    };
  };
}