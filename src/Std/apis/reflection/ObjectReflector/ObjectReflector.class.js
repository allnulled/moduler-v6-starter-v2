class ObjectReflector {
  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.InstantiableInterface,
      {
        static: {
          symbols: {
            OMIT_ROW: {},
          },
          getAllProperties: $compiler.inject.source("./function.getAllProperties.js"),
          rebuildSortingProperties: $compiler.inject.source("./function.rebuildSortingProperties.js"),
          mapProperties: $compiler.inject.source("./function.mapProperties.js"),
          cloneData: $compiler.inject.source("./function.cloneData.js"),
        },
        prototype: {

        }
      }
    ], this);
  }
  static {
    // @NATIVE-EXTENSION:
    Object.fill = function (base, ...rows) {
      for (let row of rows)
        for (let prop in row)
          if (!(prop in base))
            base[prop] = row[prop];
      return base;
    };
  }
}