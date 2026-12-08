(async function main_indexDistJs() {
  
  await $moduler.import("@/dist/www/external/Std/std-v2.dist.js");

  Socketio_y_refresher: {
    await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socketio/client/socket.io.js"));
    await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socketio/client/binder/localhost.js"));
  }

  console.log(Std);

  //document.body.textContent = "ok, en progres, oruat? fak yee.";

})();