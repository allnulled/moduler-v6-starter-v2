class Timeout {

  static {
    $moduler.toolkit.makeClass([
      // Std.interfaces.InstantiableInterface,
    ], this);
  }

  static of(milliseconds) {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.classes.Timeout.of" });
    return new Promise((resolve) => {
      setTimeout(resolve, milliseconds);
    });
  }

  static between(minMilliseconds, maxMilliseconds) {
    $moduler.assert(typeof minMilliseconds === "number" && Number.isFinite(minMilliseconds), "Required parameter «minMilliseconds» to be a finite number");
    $moduler.assert(typeof maxMilliseconds === "number" && Number.isFinite(maxMilliseconds), "Required parameter «maxMilliseconds» to be a finite number");
    $moduler.assert(minMilliseconds <= maxMilliseconds, "Parameter «minMilliseconds» cannot be greater than «maxMilliseconds»");
    return this.of(minMilliseconds + Math.random() * (maxMilliseconds - minMilliseconds));
  }

}