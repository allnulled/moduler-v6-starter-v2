console.clear();

const { GlobUtils } = Std.all;

const files = await GlobUtils.find("dev/**/*.js");

console.log($moduler.normalizationOfCollection(files).map((it, index) => `${index}. ${it}`).join("\n"));