module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] Fast Task Parser is being distributed...`);
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  FastTaskParser: {
    await Std.classes.NodejsFilesystem.globalInstance.copyFile(
      "@/src/Std/apis/calendar/FastTaskParser/FastTaskParser.pegjs.dist.js",
      "@/dist/www/external/FastTaskParser/FastTaskParser.pegjs.dist.js",
    );
  }
  Std.classes.AnsiProfiles.as("silent").print(`[*] Fast Task Parser was distributed at: @/dist/www/external/FastTaskParser/fast-task-parser.dist.js`);
};