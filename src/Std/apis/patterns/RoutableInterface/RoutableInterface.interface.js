// @interface:RoutableInterface
$moduler.toolkit.makeInterface([
  {
    prototype: {
      goto(path, params = null) {
        if(!this._routable) this._routable = {};
        if(!this._routable.state) this._routable.state = {};
        if(!this._routable.history) this._routable.history = [];
        $moduler.assert(typeof path === "string", `Required «arguments[0]» to be string but «${typeof path}» was found instead on «RoutableInterface.prototype.goto»`);
        $moduler.assert(typeof params === "object", `Required «arguments[1]» to be object but «${typeof params}» was found instead on «RoutableInterface.prototype.goto»`);
        const previousState = this._routable.state;
        this._routable.cache = {};
        this._routable.state = { path, params };
        this._routable.history.push(this._routable.state);
        return Std.functions.triggerMethodIfExists(this, "onRouted", [{ path, params, previousState }]);
      }
    }
  }
])