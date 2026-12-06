class GlobUtils {

  static isMatch(file, patterns) {
    const picomatch = require("picomatch");
    const matcher = picomatch(patterns);
    return matcher(file);
  }

  static async find_previous(patterns, basedir = $moduler.rootdir, ignored = ["**/node_modules"]) {
    CHATGPT_WRITTEN: {
      const fs = require("fs").promises;
      const path = require("path");
      const found = [];
      const pending = [path.resolve(basedir)];
      while (pending.length) {
        const directory = pending.pop();
        const entries = await fs.readdir(directory, { withFileTypes: true });
        for (const entry of entries) {
          const filepath = path.join(directory, entry.name);
          if (entry.isDirectory()) {
            pending.push(filepath);
            continue;
          }
          const relative = path.relative(basedir, filepath);
          if (this.isMatch(relative, patterns)) {
            found.push(filepath);
          }
        }
      }
    }
    return found;
  }

  static async find(patterns, basedir = $moduler.rootdir, ignored = ["**/node_modules"]) {
    CHATGPT_WRITTEN: {
      const fs = require("fs").promises;
      const path = require("path");
      const root = path.resolve(basedir);
      const found = [];
      const pending = [root];

      while (pending.length) {
        const directory = pending.pop();
        const entries = await fs.readdir(directory, { withFileTypes: true });

        for (const entry of entries) {
          const filepath = path.join(directory, entry.name);
          const relative = path.relative(root, filepath).replace(/\\/g, "/");

          if (this.isMatch(relative, ignored)) continue;

          if (entry.isDirectory()) {
            pending.push(filepath);
            continue;
          }

          const isFound = this.isMatch(relative, patterns);
          if (entry.isFile() && isFound) {
            found.push(filepath);
          }
        }
      }
      return found;
    }

  }

}