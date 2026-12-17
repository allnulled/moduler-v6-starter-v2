class NodejsFilesystem {

  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.InstantiableInterface,
      Std.interfaces.TryableInterface,
    ], this);
  }

  // COMMON API:

  static async mount() {
    // @ASYNC: to polyfill
    return new this();
  }

  constructor() {
    // @EMPTY: just to polyfill
  }

  async mount() {
    // @EMPTY: just to polyfill
  }

  async unmount() {
    // @EMPTY: just to polyfill
  }

  readFile(fileBrute) {
    const file = $moduler.normalizationOf(fileBrute);
    return require("fs").promises.readFile(file, "utf8");
  }

  writeFile(fileBrute, content) {
    const file = $moduler.normalizationOf(fileBrute);
    return require("fs").promises.writeFile(file, content, "utf8");
  }

  deleteFile(fileBrute) {
    const file = $moduler.normalizationOf(fileBrute);
    return require("fs").promises.unlink(file);
  }

  hasFile(fileBrute) {
    const file = $moduler.normalizationOf(fileBrute);
    return require("fs").promises.lstat(file).then(stat => stat.isFile()).catch(error => false);
  }

  readDirectory(dirBrute = null, fullInfo = false) {
    const dir = dirBrute ? $moduler.normalizationOf(dirBrute) : require("path").parse(process.cwd()).root;
    return require("fs").promises.readdir(dir, { withFileTypes: fullInfo });
  }

  writeDirectory(dirBrute) {
    const dir = $moduler.normalizationOf(dirBrute);
    return require("fs").promises.mkdir(dir);
  }

  deleteDirectory(dirBrute) {
    const dir = $moduler.normalizationOf(dirBrute);
    return require("fs").promises.rm(dir, { recursive: true });
  }

  hasDirectory(dirBrute) {
    const dir = $moduler.normalizationOf(dirBrute);
    return require("fs").promises.lstat(dir).then(stat => stat.isDirectory()).catch(error => false);
  }

  async assertParentDirectory(nodeBrute, appendix = false) {
    const node = $moduler.normalizationOf(nodeBrute);
    const parts = node.split(require("path").sep);
    if (parts.length === 1) return true;
    parts.pop();
    const parent = parts.join(require("path").sep);
    if (await this.hasDirectory(parent)) return true;
    throw new Error(
      `Required «${node}» to have an existing directory${appendix ? " " + appendix : ""}`
    );
  }

  // MASSIVE OPS API:

  async copyFile(srcBrute, dstBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const dst = $moduler.normalizationOf(dstBrute);
    await this.assertParentDirectory(dst, "on «NodejsFilesystem.prototype.copyFile»");
    await require("fs").promises.copyFile(src, dst);
    return true;
  }

  async copyDirectory(srcBrute, dstBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const dst = $moduler.normalizationOf(dstBrute);
    await this.assertParentDirectory(dst, "on «NodejsFilesystem.prototype.copyDirectory»");
    await require("fs").promises.cp(src, dst, {
      recursive: true,
    });
    return true;
  }

  async moveFile(srcBrute, dstBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const dst = $moduler.normalizationOf(dstBrute);
    await this.assertParentDirectory(dst, "on «NodejsFilesystem.prototype.moveFile»");
    await require("fs").promises.rename(src, dst);
    return true;
  }

  async moveDirectory(srcBrute, dstBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const dst = $moduler.normalizationOf(dstBrute);
    await this.assertParentDirectory(dst, "on «NodejsFilesystem.prototype.moveDirectory»");
    await require("fs").promises.rename(src, dst);
    return true;
  }

  static {
    this.globalInstance = this.$ = Std.objects.Nodefs = this.new;
  }

  // JSON API:

  async loadJson(srcBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const content = await require("fs").promises.readFile(src, "utf8");
    const data = JSON.parse(content);
    return data;
  }

  async saveJson(srcBrute, data) {
    const src = $moduler.normalizationOf(srcBrute);
    const content = JSON.stringify(data);
    await require("fs").promises.writeFile(src, content, "utf8");
    return data;
  }

  async loadJsonl(srcBrute) {
    const src = $moduler.normalizationOf(srcBrute);
    const content = await require("fs").promises.readFile(src, "utf8");
    const data = content.split("\n").filter(line => line.trim()).map(line => JSON.parse(line));
    return data;
  }

  async saveJsonl(srcBrute, data) {
    $moduler.assert(Array.isArray(data), "Required parameter «arguments[1]» to be array on «NodejsFilesystem.prototype.saveJsonl»");
    const src = $moduler.normalizationOf(srcBrute);
    const content = JSON.stringify(data);
    await require("fs").promises.writeFile(src, content, "utf8");
    return data;
  }

  async appendJsonl(srcBrute, newRow) {
    const src = $moduler.normalizationOf(srcBrute);
    const rows = await this.loadJsonl(src);
    rows.push(newRow);
    await this.writeJsonl(src, newRow);
    return rows;
  }

  async deleteFromJsonl(srcBrute, filter) {
    const src = $moduler.normalizationOf(srcBrute);
    const rows = await this.loadJsonl(src);
    const result = [];
    const deleted = [];
    for(let index=0; index<rows.length; index++) {
      const row = rows[index];
      const shouldDelete = await filter(row);
      if(!shouldDelete) result.push(row);
      else deleted.push(row);
    }
    await this.writeJsonl(src, result);
    return deleted;
  }



}