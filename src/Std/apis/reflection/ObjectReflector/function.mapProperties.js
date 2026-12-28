function mapProperties(data, mapper) {
  const entries = Object.entries(data);
  const output = {};
  for(let index=0; index<entries.length; index++) {
    const entry = entries[index];
    const outry = mapper(entry[0], entry[1], index, output, entries);
    if(outry[1] !== ObjectReflector.symbols.OMIT_ROW) {
      output[outry[0]] = outry[1];
    }
  }
  return output;
}