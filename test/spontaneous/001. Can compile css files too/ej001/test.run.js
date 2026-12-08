module.exports = async function main() {
  const {
    CompilerV7,
  } = Std.all;
  const compilation = await CompilerV7.compile("@/test/spontaneous/001. Can compile css files too/ej001/in.01.js");
  await compilation.out.toDirectory("@/test/spontaneous/001. Can compile css files too/ej001/output", "ej001");
};