class ScriptMemory {
  static of(...args) {
    return new this(...args);
  }
  constructor(data) {
    this.data = data;
  }
}