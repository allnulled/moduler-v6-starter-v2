module.exports = async function main({ CompilerV7, DevBinaryV7 }) {

  DevBinaryV7.loop({
    target: $moduler.rootdir,
    reactors: "@/dev/reactors/all.js",
    injections: {
      DevBinaryV7,
      CompilerV7,
    }
  });

};