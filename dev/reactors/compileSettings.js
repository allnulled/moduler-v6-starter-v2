module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] Dev settings are being compiled...`);
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  const compilation = await CompilerV7.compile("@/dev/settings.js");
  const outputation = await compilation.out.toDirectory("@/dist/www/dev/settings", "publicable.dist");
  Std.classes.AnsiProfiles.as("silent").print(`[*] Dev settings was successfully published to «@/dist/www/dev/settings/publicable.dist.js»`);
};