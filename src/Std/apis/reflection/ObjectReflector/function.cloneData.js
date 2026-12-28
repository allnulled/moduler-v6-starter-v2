function cloneData(data, method = "json") {
  if(method === "json") {
    return JSON.parse(JSON.stringify(data));
  } else throw new Error("Clone method not identified: " + method);
}