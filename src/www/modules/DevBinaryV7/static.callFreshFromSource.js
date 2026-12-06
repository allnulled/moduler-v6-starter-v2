static callFreshFromSource (file, injections = {}) {
  const callback = new (async function() {}.constructor)(...Object.keys(injections), require("fs").readFileSync(file).toString());
  return callback(...Object.values(injections));
}