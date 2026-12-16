Std.classes.FileSystemUIApplicationStarter = class FileSystemUIApplicationStarter {

  static async start() {
    const app = await Std.classes.ApplicationStarter.start("#app", "tran");
    await Std.all.Dialogs.open({
      title: "Sistema de ficheros local",
      template: `<FilesystemView :dynamicView="this" />`,
      /*
      template: `<div class="inset_0">
        <TabbedView class="height_100"><FilesystemView :dynamicView="this" /></TabbedView>
      </div>`,
      //*/
      size: "maximized",
      layout: "absolute",
    });
    return app;
  };

}