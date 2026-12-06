static injectStd () {
  if(typeof Std !== "undefined") return Std;
  return $moduler.import("@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.last-backup.js");
}