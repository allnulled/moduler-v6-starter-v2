module.exports = async function compileCommand({ parameters, SecureCompiler }) {
  
  // Get current version:
  const CompilerV7 = await $moduler.import("@/dist/www/external/CompilerV7/compiler-v7.dist.safe-backup.001.js");

  const {
    Printer,
    AnsiProfiles,
    ModuleLoader,
  } = Std.all;

  const [error,success,info,silent] = AnsiProfiles.asList(["error","success","info","silent"]);

  const targets = require($moduler.normalizationOf("@/dev/runnable/devtools/compile/targets.js"));

  const targetIds = Object.keys(targets).sort((a, b) => {
    return b > a ? 1 : 0;
  });
  if(!targetIds.length) return AnsiProfiles.as("silent").print(`[*] Dev command «compile» did not find any target.`);

  AnsiProfiles.as("silent").print(`[*] Dev command «compile» found ${targetIds.length} targets:\n  - ${targetIds.join("\n  - ")}`);

  Iterating_targets:
  for(let index=0; index<targetIds.length; index++) {
    const id = targetIds[index];
    const target = targets[id];
    AnsiProfiles.as("silent").print(`[*] Compiling target ${index+1} out of ${targetIds.length} for «${target.name}» at «${target.output}/${target.name}.js»`);
    $moduler.assert(typeof target.name === "string", "Target requires name as string");
    $moduler.assert(typeof target.input === "string", "Target requires input as string");
    $moduler.assert(typeof target.output === "string", "Target requires output as string");
    const targetPath = $moduler._joinPaths([target.output, target.name + ".js"]);

    Esto_es_caca_para_parchear_que_el_devtooling_esta_en_desarrollo_tambien: {
      if(target.isCompilationTool) {
        const content1 = await require("fs").promises.readFile($moduler.normalizationOf(target.input));
        const content2 = await SecureCompiler.resolveInjections(target.input, $moduler.rootdir);
        await require("fs").promises.writeFile(targetPath, content2, "utf8");
      } else {
        const compilation = await CompilerV7.compile(target.input);
        await compilation.out.toDirectory(target.output, target.name);
      }
    }
    
    if(target.copies) {
      Iterating_copies:
      for(let index=0; index<target.copies.length; index++) {
        const copyDestination = $moduler.normalizationOf(target.copies[index]);
        AnsiProfiles.as("silent").print(`    [*] Generating copy:\n      - to:   ${$moduler.rootdirOf(copyDestination)}\n      - from: ${$moduler.rootdirOf(targetPath)}`);
        const content = await require("fs").promises.readFile(targetPath, "utf8");
        await require("fs").promises.writeFile(copyDestination, content, "utf8");
      }
    }
  }

  

};