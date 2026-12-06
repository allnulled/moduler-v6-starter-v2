{
  prototype: {
    get try() {
      return this._tryable = this._tryable || new Std.classes.TryableProxy(this);
    }
  }
}