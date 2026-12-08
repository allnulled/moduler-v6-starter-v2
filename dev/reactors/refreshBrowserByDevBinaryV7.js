module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] StarterV2 is calling browser to refresh...`);
  options.context.forLoop.SocketServer.emit("refresh-window", {});
};