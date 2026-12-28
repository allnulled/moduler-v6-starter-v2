class Launcher {
  static {
    $moduler.toolkit.makeClass([
      { static: { launchables: {} } },
      Std.functions.IntrospectableInterfaceFactory(
        "launchables",
        "get",
        "set",
        "has",
        "delete",
        "initialize",
        "list",
        "onRegister",
        "onUnregister",
        "|",
        "static"
      ),
    ], this);
  }
  static register(id, inputBrute) {
    $moduler.assert(!(id in this.launchables), `Launchable «${id}» cannot be registered because it is already registered on «Std.classes.Launcher.register»`);
    let input;
    Validate_and_format: {
      if (typeof inputBrute === "function") {
        input = { callback: inputBrute };
      } else if (typeof inputBrute === "object") {
        $moduler.assert(typeof inputBrute.callback === "function", `Required property «callback» to be function on «Std.classes.Launcher.register»`);
        input = inputBrute;
      } else throw Error.normalize(`Parameter «input» must be function or object on «Std.classes.Launcher.register»`);
    }
    input.name = id;
    this.set(id, input);
  }
  static unregister(id) {
    $moduler.assert(id in this.launchables, `Launchable «${id}» cannot be unregistered because it is not registered on «Std.classes.Launcher.unregister»`);
    this.delete(id);
  }
  static launch(id, immediateParams = {}) {
    $moduler.assert(id in this.launchables, `Launchable «${id}» cannot be launched because it is not registered on «Std.classes.Launcher.launch»`);
    const launchable = this.launchables[id];
    const dialogParameters = launchable.callback(immediateParams, launchable);
    return Std.classes.Dialogs.open(dialogParameters);
  }
  static prepare(id, immediateParams = {}) {
    $moduler.assert(id in this.launchables, `Launchable «${id}» cannot be launched because it is not registered on «Std.classes.Launcher.launch»`);
    const launchable = this.launchables[id];
    return launchable.callback(immediateParams, launchable);
  }
  static {
    Launcher.register("Visualizador de hilos", {
      icon: "spool",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: "<DialogsTree />",
          uniqueActionId: "Threads viewer",
          ...options,
        };
      }
    });
    Launcher.register("Lanzadera de aplicativos", {
      icon: "home",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: "<LauncherView />",
          uniqueActionId: "Launcher viewer",
          ...options,
        };
      }
    });
    Launcher.register("Explorador de ficheros", {
      icon: "folder-search",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: `<FilesystemExplorer :dynamic-view="this" />`,
          // uniqueActionId: "Threads viewer",
          ...options,
        };
      }
    });
    Launcher.register("Calendario", {
      icon: "calendar",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: `<CalendarExplorer1 :dynamic-view="this" />`,
          // uniqueActionId: "Threads viewer",
          ...options,
          layout: "absolute",
        };
      }
    });
    Launcher.register("Consola web", {
      icon: "monitor",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: `<div class="position_relative"></div>`,
          uniqueActionId: "Web console by Eruda",
          ...options,
          layout: "absolute",
          unclosableDialog: true,
          async mounted() {
            await Std.classes.WebConsoleStarter.start({
              container: this.$el,
              useShadowDom: false,
              inline: true,
            });
            // 1. Ponerlo de donde está a donde toca
            // 2. Regla css: .eruda-dev-tools { height: 100%; }
            // 3. Regla css: .eruda-container { position: absolute; }
          }
        };
      }
    });
    /*
    Launcher.register("Panel multipestaña", {
      icon: "columns-2-plus-right",
      callback: function (options, launchable) {
        return {
          title: launchable.name,
          template: `<TabbedView :extra-buttons="extraButtons" />`,
          // uniqueActionId: "Threads viewer",
          data: {
            extraButtons: [{
              icon: "copy-plus",
              click: function() {
                
              }
            }, {
              icon: "plus",
              click: function() {
                
              }
            }]
          },
          ...options,
        };
      }
    });
    //*/
  }
}