function extractMatches(input, regex) {
  return [...input.matchAll(regex)].map(it => {
    return {text:it[0],start:it.index,end:it.index+it[0].length};
  });
}