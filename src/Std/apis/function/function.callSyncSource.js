function callSyncFunction(code, args = {}, clue = "undefined context", scope = globalThis) {
  return Std.functions.createSyncFunction(code, Object.keys(args), clue).call(scope, ...Object.values(args));
}