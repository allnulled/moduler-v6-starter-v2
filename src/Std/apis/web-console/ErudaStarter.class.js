class ErudaStarter {
  static async start(...args) {
    return await Std.classes.ModuleLoader.load("Eruda", ...args);
  }
}