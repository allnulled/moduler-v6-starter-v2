module.exports = async function dev_run_main (args = process.argv) {
  const injections = {};
  
  let utils, Std_, CompilerV7, DevBinaryV7, SecureCompiler;
  
  const command = [];
  const parameters = [];

  Correct_args: {
    if(args === process.argv) {
      args = [...process.argv];
      args.splice(0,2);
    }
  }

  Extract_command_name:
  for(let index=0; index<args.length; index++) {
    const arg = args[index];
    if(!arg.startsWith("-")) {
      command.push(arg);
    } else {
      parameters.push(...args.splice(index));
      break Extract_command_name;
    }
  }
  
  Extract_command_path: {
    commandPath = `${__dirname}/runnable/${command.join("/")}/command.js`;
  }

  CARGA_PROBLEMATICA_CUIDADIO: {
    require(`${__dirname}/../dist/www/external/ModulerV6/moduler-v6.dist.js`);
    // Std_ = await require(`${__dirname}/../dist/www/external/Std/std-v2.dist.secure-backup.js`);
    // Std_ = await require(`${__dirname}/../dist/www/external/Std/std-v2.dist.backup-2026-10-22.23-12.js`);
    // Std_ = await require(`${__dirname}/../dist/www/external/Std/std-v2.dist.last-backup.js`);
    Std_ = await require(`${__dirname}/../dist/www/external/Std/std-v2.dist.js`);
    // Std_ = await require(`${__dirname}/../docs/dist/www/external/Std/std-v2.dist.safe-backup.2026-11-07.09-57-000.js`);
    CompilerV7 = await require(`${__dirname}/../dist/www/external/CompilerV7/compiler-v7.dist.last-backup.js`)
    DevBinaryV7 = await require(`${__dirname}/../dist/www/external/DevBinaryV7/dev-binary-v7.dist.last-backup.js`)
    utils = await require(`${__dirname}/runnable/utils/all.js`);
    SecureCompiler = utils.SecureCompiler;
    Object.assign(injections, { CompilerV7, DevBinaryV7, utils, SecureCompiler });
  }
  Std.classes.AnsiProfiles.as("silent").print("[*] Running command: " + $moduler.rootdirOf(commandPath));
  const commandModule = require(commandPath);
  return typeof commandModule === "function" ? commandModule({
    command: command,
    parameters: parameters,
    ...injections,
  }) : commandModule;
};