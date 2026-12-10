(async function main_filesystem_ui() {
  
  Precargas: {
    
    $compiler.inject.source("@/src/www/apps/common-main.js");

    Application_starter: {
      await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/apps/filesystem-ui/starter/FileSystemUIApplicationStarter/FileSystemUIApplicationStarter.class.js"));
      
    }
    
  }

  Iniciar_la_aplicacion: {
    const out = await Std.classes.FileSystemUIApplicationStarter.start("#app");

    console.log(out);
  }

})();