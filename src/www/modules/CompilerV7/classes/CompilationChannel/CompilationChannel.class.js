class CompilationChannel {

  static {
    $moduler.toolkit.makeClass([
      {
        static: {
          create(...args) {
            return new this(...args);
          },
        },
        prototype: {
          append(text) {
            this.content += text;
          }
        },
      },
    ], this);
  }

  constructor(initialState, metadata) {
    $moduler.assert(typeof metadata === "object", `CompilationState required metadata object`);
    $moduler.assert(["compileTokens", "CompilationState.prototype.appendToChannel"].includes(metadata.from), `CompilationState can only be created «from=compileTokens» or «from=CompilationState.prototype.appendToChannel» but «${metadata.from}» was found instead on «CompilationState.constructor»`);
    Object.assign(this, initialState);
  }

}