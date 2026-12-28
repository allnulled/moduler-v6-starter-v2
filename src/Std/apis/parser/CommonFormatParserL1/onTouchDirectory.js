module.exports = async function() {
  delete require.cache[`${__dirname}/CommonFormatParserL1.pegjs.dist.js`];
  const CommonFormatParser = require(`${__dirname}/CommonFormatParserL1.pegjs.dist.js`);
  const content = await require("fs").promises.readFile(`${__dirname}/tests.txt`, "utf8");
  const lines = content.split("\n");
  Iterating_lines:
  for(let index=0; index<lines.length; index++) {
    const line = lines[index];
    if(line.trim() === "") continue Iterating_lines;
    try {
      const ast = CommonFormatParser.parse(line);
      console.log(`  [*] OK: ${index}`, ast);
    } catch (error) {
      console.log(`  [*] ERROR: ${line}`, error);
    }
  }
}