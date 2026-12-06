module.exports = async function main({ DevBinaryV7 }) {
  
  const {
    Printer,
    AnsiProfiles,
    ModuleLoader,
  } = Std.all;

  const mapObject = function(obj, mapper) {
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => mapper(k, v)));
  };
  
  const backupMapper = function(k,v) {
    if(["source","destination","locker","last"].includes(k)) {
      return [k, $moduler.normalizationOf(v)];
    }
    return [k,v];
  };

  const [error,success,info,silent] = AnsiProfiles.asList(["error","success","info","silent"]);
  const backups = require(`${__dirname}/backups.js`);
  const fsp = require("fs").promises;
  
  Iterating_backups:
  for(const name in backups) {
    const backup = backups[name];
    const { source, destination, locker, last } = mapObject(backup, backupMapper);
    Check_locker:
    if(locker) {
      try {
        const isLocked = await fsp.readFile(locker, "utf8");
        if(isLocked === "1") {
          silent.print(`[*] Ignoring backup of «${name}»`);
          continue Iterating_backups;
        }
      } catch (error) {}
    }
    Copy_backup: {
      silent.print(`[*] Generating backup of «${name}» at: ${backup.destination}`);
      await fsp.copyFile(source, destination);
    }
    Copy_last_backup: {
      if(last) {
        silent.print(`[*] Generating last backup of «${name}» at: ${backup.last}`);
        await fsp.copyFile(source, last);
      }
    }
  }

};