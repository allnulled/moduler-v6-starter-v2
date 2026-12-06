static requireFresh (file) {
  delete require.cache[require("path").resolve(file)];
  return require(file);
}