{
  default: Std.classes.ViewsRegistry.initialize("TypeAnyDefaultView", {
    name: "TypeAnyDefaultView",
    mixins: [Std.views.TypesFormPrototype],
    template: $compiler.inject.string("./any.view.html"),
  })
}