{
  methods: {
    cachedRefOf(id, reset = false, alternativeValue = null) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.objects.ViewTraits.CachedRefs.methods.cachedRef"});
      if(!("$locals" in this)) this.$locals = {};
      if(!("allCachedRefs" in this.$locals)) this.$locals.allCachedRefs = {};
      if(reset) delete this.$locals.allCachedRefs[id];
      const value = this.$locals.allCachedRefs[id] || this.$refs[id];
      if(value) this.$locals.allCachedRefs[id] = value;
      return value || alternativeValue;
    },
    cachedRefsOf(ids, reset = false, alternativeValue = null) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.objects.ViewTraits.CachedRefs.methods.cachedRefsOf"});
      return ids.map(id => this.cachedRefOf(id, reset, alternativeValue));
    },
    uncachedRefOf(id) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.objects.ViewTraits.CachedRefs.methods.uncachedRefOf"});
      return this.$refs[id];
    },
    uncachedRefsOf(ids) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", {name:"Std.objects.ViewTraits.CachedRefs.methods.uncachedRefsOf"});
      return ids.map(id => this.uncachedRefOf(id));
    },
  }
}