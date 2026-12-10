(async function main_calisthenically() {
  
  Precargas: {
    
    $compiler.inject.source("@/src/www/apps/common-main.js");
    
  }

  Iniciar_la_aplicacion: {
    const out = await Std.classes.ApplicationStarter.start("#app");

    console.log(out);
  }

})();