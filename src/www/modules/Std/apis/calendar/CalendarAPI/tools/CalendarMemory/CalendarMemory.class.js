class CalendarMemory {
  constructor(controller) {
    this.controller = controller;
    this.stores = null;
  }
  static memorableCalls = [
    { method: "Task" },
    { method: "List" },
    { method: "Random" },
    { method: "Repeated" },
    { method: "Option" },
    { method: "Balanced" },
    { method: "UserInput" },
    { method: "At" },
    { method: "Hour" },
    { method: "Day" },
    { method: "Duration" },
    { method: "Offset" },
    { method: "Points" },
    { method: "Fraction" },
    { method: "Percentaje" },
  ];
  reload() {
    this.stores = Std.classes.JsTransformer.utils.findCalls(this.controller.source, this.constructor.memorableCalls, ({ node, match }) => {
      const tmp0 = node.arguments?.at(-1);
      const tmp1 = tmp0?.callee;
      const matchesObject = tmp1?.object?.name === "ScriptMemory";
      const matchesMethod = tmp1?.property?.name === "of";
      if(matchesObject && matchesMethod) {
        match.hasMemory = {
          start: tmp0.start,
          end: tmp0.end,
          code: this.controller.source.slice(tmp0.start, tmp0.end),
        };
      }
    });
  }
  select(filterOrIndex) {
    if(typeof filterOrIndex === "function") return this.stores.filter(filterOrIndex);
    else if(typeof filterOrIndex === "number") return this.stores[filterOrIndex];
    throw new Error("Parameter «arguments[0]» must be function or number on «CalendarMemory.prototype.select»");
  }
  update(filterOrIndex, setterOrValue) {
    let selection;
    if(typeof filterOrIndex === "function") selection = this.stores.filter(filterOrIndex);
    else if(typeof filterOrIndex === "number") selection = [this.stores[filterOrIndex]];
    else throw new Error("Parameter «arguments[0]» must be function or number on «CalendarMemory.prototype.update»");
    let outputCode = this.controller.source;
    Iterating_memories:
    for(let indexStorage=this.stores.length-1; indexStorage>=0; indexStorage--) {
      const storage = this.stores[indexStorage];
      if(!selection.includes(storage)) continue Iterating_memories;
      const result = typeof setterOrValue === "function" ? setterOrValue(storage) : setterOrValue;
      if(typeof result === "undefined") continue Iterating_memories;
      $moduler.assert(typeof result === "object", "Required «arguments[1]» to be or return object on «CalendarMemory.prototype.update»");
      if(storage.hasMemory) {
        const { start, end } = storage.hasMemory;
        outputCode = outputCode.substr(0, start) + `ScriptMemory.of(${JSON.stringify(result)})` + outputCode.substr(end);
      } else {
        const { end } = storage;
        outputCode = outputCode.substr(0, end-1) + `, ScriptMemory.of(${JSON.stringify(result)})` + outputCode.substr(end-1);
      }
    }
    this.controller.source = outputCode;
    this.reload();
  }
}