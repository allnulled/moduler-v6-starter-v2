module.exports = $moduler.import(async function() {
  const SyntaxHighlighter = $compiler.inject.source("./SyntaxHighlighter.entry.js");
  await SyntaxHighlighter.load();
  return SyntaxHighlighter;
});