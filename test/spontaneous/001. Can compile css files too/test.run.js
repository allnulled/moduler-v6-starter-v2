module.exports = async function main() {
  const {
    CompilerV7,
  } = Std.all;
  const output = await CompilerV7.compile("@/test/spontaneous/001. Can compile css files too/un.js");
  console.log(output.out.channel);
};