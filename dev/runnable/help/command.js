module.exports = async function main({ CompilerV7, DevBinaryV7 }) {

  const { GlobUtils } = Std.all;

  const commands = await GlobUtils.find("dev/runnable/**/command.js");

  console.log("[*] Commands available:");

  const basepath = $moduler.normalizationOf("@/dev/runnable/");
  const commandFileEnd = /\/command\.js$/g;
  const slashRegex = /\/|\\/g;

  const allCommands = commands.map((file, index) => {
    return `  Command ${index+1}) ./dev/run ${file.replace(basepath, "").replace(commandFileEnd, "").replace(slashRegex, " ")}`;
  });

  console.log(allCommands.join("\n"));

};