class EventDelegator {
  static create(...args) {
    return new this(...args);
  }
  constructor(element = document) {
    this.element = element;
  }
  on(eventId, selector, callback, configurations = {}) {
    $moduler.assert(typeof eventId === "string", "Required «arguments[0]» to be string following «(event:string,selector:string,callback:function,configurations:object)» on «EventDelegator.prototype.on»");
    $moduler.assert(typeof selector === "string", "Required «arguments[1]» to be string following «(event:string,selector:string,callback:function,configurations:object)» on «EventDelegator.prototype.on»");
    $moduler.assert(typeof callback === "function", "Required «arguments[2]» to be function following «(event:string,selector:string,callback:function,configurations:object)» on «EventDelegator.prototype.on»");
    $moduler.assert(typeof configurations === "object", "Required «arguments[3]» to be object following «(event:string,selector:string,callback:function,configurations:object)» on «EventDelegator.prototype.on»");
    this.delegator = (event) => {
      if(event.target.matches([selector, `${selector} *`])) {
        return callback(event, { delegationRoot:this.element });
      }
    };
    this.element.addEventListener(eventId, this.delegator, configurations);
    return {
      off: () => {
        this.element.removeEventListener(eventId, this.delegator);
      }
    };
  }
}