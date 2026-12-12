function firstDefinedOf(list, otherExceptions = [], otherFilters = []) {
  for(let index=0; index<list.length; index++) {
    const item = list[index];
    const result = typeof item !== "undefined" && !otherExceptions.includes(item) && otherFilters.reduce((out, it) => {
      out = out && it(item);
      return out;
    }, true);
    if(result === true) return item;
  }
  return null;
}