class Router {
  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.InstantiableInterface,
      Std.interfaces.RoutableInterface,
    ], this);
  }
  constructor(path = null, params = null, settings = {}, onRouted = Std.functions.noop) {
    this.onRouted = (...args) => {
      delete this._routable.cache.pathParts;
      return onRouted(...args);
    };
    this._routable = {
      history: [],
      state: { path, params },
      settings: settings,
      cache: {}
    };
  }
  get path() {
    return this._routable.state.path;
  }
  get params() {
    return this._routable.state.params;
  }
  get settings() {
    return this._routable.settings;
  }
  set path(value) {
    $moduler.assert(typeof value === "string", "This «set» operation only admits string");
    return this._routable.state.path = value;
  }
  set params(value) {
    $moduler.assert(typeof value === "string", "This «set» operation only admits object");
    return this._routable.state.params = value;
  }
  set settings(value) {
    $moduler.assert(typeof value === "string", "This «set» operation only admits object");
    return this._routable.settings = value;
  }
  get pathParts() {
    return this._routable.cache.pathParts || (this._routable.cache.pathParts = this._routable.state.path?.split("/") || []);
  }
}