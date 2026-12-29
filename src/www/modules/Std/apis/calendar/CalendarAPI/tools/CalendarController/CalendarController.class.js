class CalendarController {
  static from(...args) {
    return new this(...args);
  }
  constructor(sourceOrParent) {
    let source, parent;
    if(typeof sourceOrParent === "string") source = sourceOrParent;
    else if(sourceOrParent instanceof CalendarController) {
      parent = sourceOrParent;
      source = parent.source;
    }
    else throw new Error("Required «arguments[0]» to be string or instance of «CalendarController» on «CalendarController.constructor»");
    this.source = source;
    this.memory = new CalendarAPI.tools.CalendarMemory(this);
    this.reader = new CalendarAPI.tools.CalendarReader(this);
    this.reload();
  }
  setSource(source) {
    this.source = source;
    this.reload();
    return this;
  }
  getData() {
    return this.reader.data;
  }
  reload() {
    this.memory.reload();
    this.reader.reload();
  }
  clone() {
    return new this.constructor(this);
  }
  static utils = {
    getMonthMatrix: $compiler.inject.source("./utils/function.getMonthMatrix.js"),
  }
}