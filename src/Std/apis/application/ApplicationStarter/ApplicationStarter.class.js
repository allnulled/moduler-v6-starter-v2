class ApplicationStarter {
  static globalFactory = Std.views.StdAppType1;
  static globalApplication = null;
  static events = {
    onStarted: new Std.classes.UniqueEvent("Std.classes.ApplicationStarter.events.onStarted"),
  };
  static start(targetElement = "#app", innerContent = "") {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.classes.ApplicationStarter.start"});
    $moduler.assert(typeof Std.objects.GlobalApplication === "undefined", "Method «ApplicationStarter.start» can only be called once in a runtime but object «Std.objects.GlobalApplication» is already set");
    let promise, resolve, reject;
    Prepare_started_promise: {
      ({ promise, resolve, reject } = $moduler.constructor.createResolvable());
    }
    Define_vue2_globals: {
      Object.assign(Std.externals.Vue2.prototype, {
        $window: window,
        $std: Std,
        $findDialogFrom: Std.views.DialogView.static.findDialogFrom,
      });
    }
    Define_vue2_application: {
      $moduler.assert(!Std.objects.GlobalApplication, "ApplicationStarter.start can only be called once in a runtime");
      Std.objects.GlobalApplication = this.globalApplication = new Std.externals.Vue2(innerContent ? {
        render: h => h(this.globalFactory, [ h("span", innerContent) ]),
      } : this.globalFactory);
    }
    Register_application_events_for_onStarted: {
      this.events.onStarted.addTrigger(parameters => {
        console.log("[*] Application started successfully.");
      });
      this.events.onStarted.addTrigger(async function (parameters) {
        Resolve_method_promise: {
          resolve(parameters);
        }
        Execute_tests: {
          console.log("[*] Starting tests in browser");
          if(["dev","test"].includes($moduler.settings.data.env)) {
            await Std.all.Tester.evaluateBrowserDirectory({ title: "Integridad", directory: "@/dist/www/dev/test/integrity" });
            await Std.all.Tester.evaluateBrowserDirectory({ title: "Unitarios", directory: "@/dist/www/dev/test/unit" });
            await Std.all.Tester.evaluateBrowserDirectory({ title: "Prestaciones", directory: "@/dist/www/dev/test/feature" });
            await Std.all.Tester.evaluateBrowserDirectory({ title: "Caso concreto", directory: "@/dist/www/dev/test/case" });
            await Std.all.Tester.evaluateBrowserDirectory({ title: "Espontáneos", directory: "@/dist/www/dev/test/spontaneous" });
          }
        }
      });
    }
    Mount_vue2_application: {
      this.globalApplication.$mount(targetElement);
    }
    Return_promise_for_when_started: {
      return promise;
    }
  }
}