function createAsyncFunction(originalCode, params = [], clue = "undefined context") {
  const code = `try {\n  ${originalCode }\n} catch(error) {\n  console.error("Errors arised from «createAsyncFunction» used at «${clue}»", error);\n  throw error;\n}`;
  return new (async function () {}.constructor)(...params, code);
}