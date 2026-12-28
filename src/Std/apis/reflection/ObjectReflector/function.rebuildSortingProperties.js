function rebuildSortingProperties(data, propsByOrder) {
  const out = {};
  for(let index=0; index<propsByOrder.length; index++) {
    const prop = propsByOrder[index];
    out[prop] = data[prop];
  }
  const omittedProps = Object.keys(data).filter(it => !propsByOrder.includes(it));
  for(let index=0; index<omittedProps.length; index++) {
    const prop = omittedProps[index];
    out[prop] = data[prop];
  }
  return out;
}