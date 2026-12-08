class CompilationOutput {

  static {
    $moduler.toolkit.makeClass([
      {
        static: {
          create(...args) {
            return new this(...args);
          },
        },
        prototype: {
          fromChannelToFile(id, fileBrute) {
            return require("fs").promises.writeFile($moduler.normalizationOf(fileBrute), this.channel[id].content, "utf8");
          },
          toDirectory(dir, filenameBrute) {
            $moduler.assert(typeof dir === "string", "Method «CompilationOutput.prototype.toDirectory» requires arguments[0] to be string with the directory to write the output to.");
            $moduler.assert(typeof filenameBrute === "string", "Method «CompilationOutput.prototype.toDirectory» requires arguments[1] to be string with the name of the file for default channels.");
            const fs = require("fs");
            const filename = filenameBrute.replace(/\.js$/g, "");
            const filenames = Object.keys(this.channel);
            const files = [];
            const promises = filenames.reduce((out, id) => {
              const filepathBrute = $moduler._joinPaths([dir, id.replace("~", filename)])
              const filepath = $moduler.normalizationOf(filepathBrute);
              const filecontent = this.channel[id].content;
              const filepromise = filecontent ? fs.promises.writeFile(filepath, filecontent, "utf8") : new Promise((resolve, reject) => { resolve() });
              const fileroot = $moduler.rootdirOf(filepath);
              out[fileroot] = {
                content: filecontent,
                promise: filepromise,
              };
              return out;
            }, {});
            return { files, promises };
          }
        },
      },
    ], this);
  }

  constructor(initialState, metadata) {
    $moduler.assert(metadata.from === "compileTokens", `CompilationState can only be created «from=compileTokens» but «${metadata.from}» was found instead on «CompilationState.constructor»`);
    Object.assign(this, initialState);
  }

}