const Reactivity = Std.functions.IntrospectableInterfaceFactory(
  "reactivity",
  "getReaction",
  "setReaction",
  "hasReaction",
  "deleteReaction",
  "initializeReaction",
  "listReactions",
  "onRegisterReaction",
  "onUnregisterReaction",
  "/",
  "prototype",
);

Object.assign(Reactivity.prototype, {
  rememberTo(action, reaction) {},
  forgetTo(action) {},
});

const SocketioServer = {
  prototype: {
    _bindEvents() {},
    _startServer() {},
    async start() {
      await this._bindEvents();
      await this._startServer();
    },
    get connected() {},
    broadcast() {},
    stop() {},
  }
};
const SocketioClient = {
  prototype: {
    _bindEvents() {},
    _startSocket() {},
    connect() {
      this._bindEvents();
      this._startSocket();
    },
    emit() {},
    disconnect() {},
  }
};

class Tower {
  static {
    $moduler.toolkit.makeClass([
      Reactivity,
      SocketioServer,
    ], this);
  }
  constructor() {
    this.reactivity = {};
  }
}

class Pawn {
  static {
    $moduler.toolkit.makeClass([
      Reactivity,
      SocketioClient,
    ], this);
  }
  constructor() {
    this.reactivity = {};
  }
}