function createSyncFunction(originalCode, params = [], clue = "undefined context") {
  const code = `try {\n  ${originalCode }\n} catch(error) {\n  console.error("Errors arised from «createSyncFunction» used at «${clue}»", error);\n  throw error;\n}`;
  return new (function () {}.constructor)(...params, code);
}