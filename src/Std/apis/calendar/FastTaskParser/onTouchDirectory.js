module.exports = async function(file) {
  const contents = await Std.classes.NodejsFilesystem.globalInstance.readFile(`${__dirname}/ejemplos.fts`)
  const parser = await $moduler.import("@/src/Std/apis/calendar/FastTaskParser/FastTaskParser.pegjs.dist.js");
  try {
    const ast = parser.parse(contents);
    Std.classes.Printer.json(ast);
  } catch (error) {
    console.log(error);
  }
};