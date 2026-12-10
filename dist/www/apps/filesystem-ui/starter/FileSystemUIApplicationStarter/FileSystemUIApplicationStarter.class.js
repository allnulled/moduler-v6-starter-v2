Std.classes.FileSystemUIApplicationStarter = class FileSystemUIApplicationStarter {

  static async start() {
    const app = await Std.classes.ApplicationStarter.start("#app", "tran");
    await Std.all.Dialogs.open({
      title: "Sistema de ficheros local",
      template: "<FilesystemView />",
      size: "maximized",
      layout: "absolute",
    });
    return app;
  };

}