static requireFreshFromSource (file, injections = {}) {
  return new (async function() {}.constructor)(...Object.keys(injections), require("fs").readFileSync(file).toString())(...Object.values(injections));
}