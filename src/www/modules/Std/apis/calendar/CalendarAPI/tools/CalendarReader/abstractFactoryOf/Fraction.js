function Fraction(controller) {
  $moduler.assert(controller instanceof CalendarAPI.tools.CalendarController, "Required «arguments[0]» to be instance of «CalendarController» on «CalendarAPI.abstractFactoryOf.Fraction»");
  return function(...args) {
    return {
      category: "Fraction",
      args: args,
    };
  };
}