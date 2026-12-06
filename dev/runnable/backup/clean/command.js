module.exports = async function main({ DevBinaryV7 }) {
  
  const {
    AnsiProfiles,
    GlobUtils,
  } = Std.all;

  const [error,success,info,silent] = AnsiProfiles.asList(["error","success","info","silent"]);
  const backups = await $moduler.import(`@/dev/runnable/backup/generate/backups.js`);
  const fsp = require("fs").promises;
  
  Iterating_backups:
  for(const name in backups) {
    const backup = backups[name];
    const cleaner = $moduler.normalizationOf(backup.cleaner);
    const found = await GlobUtils.find(cleaner, $moduler.rootdir);
    for(let indexFile=0; indexFile<found.length; indexFile++) {
      const file = found[indexFile];
      silent.print(`[-] StarterV2 is removing backup: ${$moduler.rootdirOf(file)}`);
      fsp.unlink(file);
    }
  }

};