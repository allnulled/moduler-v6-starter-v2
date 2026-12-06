const featuresDir = `${__dirname}/feature`;

module.exports = async function(options) {
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  const path = require("path");
  const features = await require("fs").promises.readdir(featuresDir);
  const fails = [];
  for(let index=0; index<features.length; index++) {
    const featureFile = features[index];
    const featurePath = path.resolve(featuresDir, featureFile);
    try {
      const featureModule = DevBinaryV7.requireFresh(featurePath);
      if(typeof featureModule === "function") await featureModule(options);
    } catch (error) {
      console.log(error);
      fails.push({ feature: featureFile, error });
    }
  }
  if(!fails.length) {
    Std.classes.AnsiProfiles.as("success").print(`[*] ${features.length} tests successfully passed.`);
  } else {
    Std.classes.AnsiProfiles.as("error").print(`[!] ${fails.length} out of ${features.length} tests failed:`);
    console.log(fails);
  }
};