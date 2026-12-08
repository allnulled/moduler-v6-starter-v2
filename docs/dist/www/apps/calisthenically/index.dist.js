(async function main_calisthenically() {
  
  Precargas: {
    Global_settings: {
      await $moduler.settings.load();
    }
    Std: {
      await $moduler.import("@/dist/www/external/Std/std-v2.dist.js");
    }
    Socketio_y_refresher: {
      await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socketio/client/socket.io.js"));
      await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socketio/client/binder/localhost.js"));
    }
  }

  Iniciar_la_aplicacion: {
    const out = await Std.classes.ApplicationStarter.start("#app");

    console.log(out);
  }

})();