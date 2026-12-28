Std.classes.FileSystemUIApplicationStarter = class FileSystemUIApplicationStarter {

  static async start() {
    const app = await Std.classes.ApplicationStarter.start("#app", "Debería soportar contenido esto");
    await Std.classes.Launcher.launch("Calendario", {
      size: "maximized"
    });
    return app;
    await Std.classes.Launcher.launch("Explorador de ficheros", {
      size: "maximized"
    });
    return app;
    await Std.classes.Launcher.launch("Panel multipestaña", {
      size: "maximized"
    });
    return app;
  };

}