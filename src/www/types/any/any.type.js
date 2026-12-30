{
  abstraction: {
    onValidate(memory) {
      return true;
    },
    views: $compiler.inject.source("./any.object.js")
  }
}