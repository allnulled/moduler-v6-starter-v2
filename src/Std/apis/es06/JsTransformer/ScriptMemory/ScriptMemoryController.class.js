class ScriptMemoryController {

  static from(...args) {
    return new this(...args);
  }

  static defaultChangeOptions = {
    expand: false,
  };

  constructor(source) {
    this.source = source;
    this.object = "ScriptMemory";
    this.method = "of";
    this.reload();
  }

  reload() {
    this.storages = JsTransformer.utils.findCalls(this.source, [{
      object: this.object,
      method: this.method,
    }]);
  }

  expand(index, value, options = {}) {
    return this.change(index, value, Object.assign({}, options, { expand: true }));
  }

  change(indexOrFilter, valueOrGenerator, options = this.constructor.defaultOptions) {
    const selectorType = typeof indexOrFilter;
    $moduler.assert(["number", "function"].includes(selectorType), `Parameter «arguments[0]» must be number or function on «ScriptMemoryController.prototype.change»`);
    $moduler.assert(["object", "function"].includes(typeof valueOrGenerator), `Parameter «arguments[1]» must be object or function on «ScriptMemoryController.prototype.change»`);
    let selection = undefined;
    if (selectorType === "number") {
      selection = [{ index: indexOrFilter, storage: this.storages[indexOrFilter] }];
    } else {
      selection = [];
      for (let indexStorage = 0; indexStorage < this.storages.length; indexStorage++) {
        const storage = this.storages[indexStorage];
        const isSelected = indexOrFilter(storage);
        if (isSelected) selection.push({ index: indexStorage, storage });
      }
    }
    selection = selection.reverse();
    for (let indexSelected = 0; indexSelected < selection.length; indexSelected++) {
      const selectedStorage = selection[indexSelected];
      const { index, storage } = selectedStorage;
      let output;
      Define_output: {
        const result = typeof valueOrGenerator === "function" ? valueOrGenerator(selectedStorage) : valueOrGenerator;
        $moduler.assert(typeof result === "object", `Parameter «arguments[1]» must be or return object but «${typeof result}» was found instead on «ScriptMemoryController.prototype.change»`);
        if(options.expand) {
          const previousCode = this.source.substring(storage.argumentStart, storage.argumentEnd);
          const previousData = Std.functions.callSyncSource(`return ${previousCode}`);
          output = Object.assign(previousData, result);
        } else {
          output = result;
        }
      }
      const content = typeof output === "string" ? output : JSON.stringify(output);
      this.source = this.source.slice(0, storage.argumentStart) + content + this.source.slice(storage.argumentEnd);
    }
    this.reload();
  }

}