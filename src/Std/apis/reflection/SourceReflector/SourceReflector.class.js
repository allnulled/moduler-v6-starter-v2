class SourceReflector {
  
  static getCallerLocation() {
    const stack = new Error().stack;
    const line = stack.split("\n")[2];
    const match = line.match(/:(\d+):(\d+)\)?$/);
    if (!match) return null;
    return {
      line: Number(match[1]),
      column: Number(match[2])
    };
  }

}