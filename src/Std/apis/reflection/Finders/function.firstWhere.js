function firstWhereOf(filter, list) {
  for(let index=0; index<list.length; index++) {
    const item = list[index];
    const result = filter(item);
    if(result === true) return item;
  }
  return null;
}