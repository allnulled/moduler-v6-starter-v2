function firstCallDefinedOf(list) {
  for(let index=0; index<list.length; index++) {
    const item = list[index];
    const result = item();
    if(result === true) return result;
  }
  return null;
}