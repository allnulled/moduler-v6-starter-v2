module.exports = function main() {
  return require("child_process").spawn("bash", [$moduler.normalizationOf("@/up.sh")], {
    stdio: "inherit",
  });
};