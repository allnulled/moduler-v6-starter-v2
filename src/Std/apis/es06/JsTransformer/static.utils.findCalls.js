function (source, selectors = [], payload = false) {
  JsTransformer.utils.confirmIsLoaded();
  $moduler.assert(typeof source === "string", "Required «source» to be string on «JsTransformer.utils.findCalls»");
  $moduler.assert(Array.isArray(selectors), "Required «selectors» to be array on «JsTransformer.utils.findCalls»");
  const ast = Std.externals.AcornTools.parse(source, { sourceType: "unambiguous" });
  const calls = [];
  Std.externals.AcornTools.walk.simple(ast, {
    CallExpression(node) {
      Iterating_selectors:
      for (let indexSelector = 0; indexSelector < selectors.length; indexSelector++) {
        const selector = selectors[indexSelector];
        const usesObject = !!selector.object;
        const matchesObject = usesObject ? node.callee.type === "MemberExpression" && node.callee.object.type === "Identifier" && node.callee.object.name === selector.object : node.callee.type === "Identifier";
        if (!matchesObject) continue Iterating_selectors;
        const matchesMethod = usesObject ? node.callee.property.name === selector.method : node.callee.name === selector.method;
        if (!matchesMethod) continue Iterating_selectors;
        const argument = node.arguments.at(selector.argIndex ?? 0);
        const match = {
          selector,
          start: node.start,
          end: node.end,
          argumentStart: argument?.start ?? null,
          argumentEnd: argument?.end ?? null,
          content: argument ? source.slice(argument.start, argument.end) : null,
        };
        if(payload) payload({
          node,
          match,
          selectors,
          selector,
          indexSelector,
        });
        calls.push(match);
        break;
      }
    }
  });
  return calls;
}