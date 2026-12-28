function getMonthMatrix(date) {
  const date2 = new Date(date);
  const month = date2.getMonth();
  date2.setMonth(month+1);
  date2.setDate(0);
  const day = date2.getDate();
  return [...Array(day).keys()].reduce((out, it) => {
    out[it] = null;
    return out;
  }, {});
}