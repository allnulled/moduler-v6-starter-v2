Global_settings: {
  await $moduler.settings.load();
}
Std: {
  await $moduler.import("@/dist/www/external/Std/std-v2.dist.js");
  await $moduler.constructor.includeStyle($moduler.normalizationOf("@/dist/www/external/Std/std-v2.dist.css"));
}
Socketio_y_refresher: {
  await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socket.io/client/socket.io.js"));
  await $moduler.constructor.includeScript($moduler.normalizationOf("@/dist/www/external/Socket.io/client/binder/localhost.js"));
}