class CalendarReader {
  static parserFor = {
    Date: () => { },
    Fraction: () => { },
    Point: () => { },
    Percentaje: () => { },
    Duration: () => { },
    Offset: () => { },
    Hour: () => { },
    Day: () => { },
  };
  static abstractFactoryOf = {
    Task: $compiler.inject.source("./abstractFactoryOf/Task.js"),
    List: $compiler.inject.source("./abstractFactoryOf/List.js"),
    Random: $compiler.inject.source("./abstractFactoryOf/Random.js"),
    Repeated: $compiler.inject.source("./abstractFactoryOf/Repeated.js"),
    Option: $compiler.inject.source("./abstractFactoryOf/Option.js"),
    Balanced: $compiler.inject.source("./abstractFactoryOf/Balanced.js"),
    UserInput: $compiler.inject.source("./abstractFactoryOf/UserInput.js"),
    At: $compiler.inject.source("./abstractFactoryOf/At.js"),
    Hour: $compiler.inject.source("./abstractFactoryOf/Hour.js"),
    Day: $compiler.inject.source("./abstractFactoryOf/Day.js"),
    Duration: $compiler.inject.source("./abstractFactoryOf/Duration.js"),
    Offset: $compiler.inject.source("./abstractFactoryOf/Offset.js"),
    Points: $compiler.inject.source("./abstractFactoryOf/Points.js"),
    Fraction: $compiler.inject.source("./abstractFactoryOf/Fraction.js"),
    Percentaje: $compiler.inject.source("./abstractFactoryOf/Percentaje.js"),
  };
  static createApiForController(controller) {
    return {
      // Base:
      At: this.abstractFactoryOf.At(controller),
      Balanced: this.abstractFactoryOf.Balanced(controller),
      Day: this.abstractFactoryOf.Day(controller),
      Duration: this.abstractFactoryOf.Duration(controller),
      Fraction: this.abstractFactoryOf.Fraction(controller),
      Hour: this.abstractFactoryOf.Hour(controller),
      List: this.abstractFactoryOf.List(controller),
      Offset: this.abstractFactoryOf.Offset(controller),
      Option: this.abstractFactoryOf.Option(controller),
      Percentaje: this.abstractFactoryOf.Percentaje(controller),
      Points: this.abstractFactoryOf.Points(controller),
      Random: this.abstractFactoryOf.Random(controller),
      Repeated: this.abstractFactoryOf.Repeated(controller),
      Task: this.abstractFactoryOf.Task(controller),
      UserInput: this.abstractFactoryOf.UserInput(controller),
      // Fuli:
      ScriptMemory: Std.classes.ScriptMemory,
    };
  }
  static functions = {
    proxyToJSON: function(it = this._scope) {
      return it;
      return JSON.stringify(it, function(prop, value) {
        if(Array.isArray(value) && (value.length === 1) && (value[0].type === "access")) {
          return value[0];
        }
        return value;
      }, 2);
    }
  };
  parseIntelligently(source) {
    try {
      return Std.parsers.CommonFormatParserL1.parse(source);
    } catch (error) { }
    return source;
  }
  reduceTasks(input) {
    if (typeof input === "string") {
      return this.parseIntelligently(input);
    } else if (typeof input === "number") {
      return input;
    } else if (typeof input === "function") {
      if (input.info) return this.reduceTasks(input.info);
    } else if (typeof input === "object") {
      if (Array.isArray(input)) {
        if(input.length === 1) {
          if(input[0].type === "access") {
            return input[0];
          }
        }
        return input.map(it => this.reduceTasks(it));
      } else if (input.type === "call" && Array.isArray(input.args)) {
        return input;
        return {
          ...input,
          args: this.reduceTasks(input.args),
        };
      }
    }
    return input;
  }
  createMention_byMe(id, loc) {
    const info = [];
    const extender = function (...args) {
      extender.info.push({
        type: "call",
        id: id,
        loc: Std.classes.SourceReflector.getCallerLocation(),
        args: args,
      });
      return extender;
    };
    Object.assign(extender, { info });
    extender.info.push({ type: "access", id: id, loc });
    this.mentions.push(extender.info);
    return extender;
  }
  createMention(id, loc) {
    return this.createMentionProxy(id, [], loc);
  }
  createMentionProxy(id, path, loc) {
    const info = [];
    const extender = function (...args) {
      return extender;
    };
    info.push({
      type: "access",
      id:[id,...path],
      //loc,
    });
    this.mentions.push(info);
    const proxy = new Proxy(extender, {
      get: (target, property) => {
        if (typeof property === "symbol") return undefined;
        if (property === "info") return info;
        if (property === "then") return undefined;
        if(property === "toJSON") return (...args) => this.constructor.functions.proxyToJSON(info.length === 1 ? info[0] : info, ...args);
        return this.createMentionProxy(
          id,
          [...path, property],
          //Std.classes.SourceReflector.getCallerLocation()
        );
      },
      apply: (target, scope, args) => {
        const callMention = {
          type: "call",
          id: [id,...path],
          //loc: Std.classes.SourceReflector.getCallerLocation(),
          args,
        };
        $moduler.assert(info.at(-1).type === "access", "This is senseless and irrational (64821)");
        info[info.length-1] = callMention;
        return info.length === 1 ? info[0] : info;
      },
    });
    return proxy;
  }
  constructor(controller, cloneOfReader = null) {
    Set_controller: {
      this.controller = controller;
    }
    Set_mentions: {
      // las mentions es para registrar las apariciones de variables en runtime, recolección de datos brutos
      this.mentions = [];
    }
    Set_data: {
      // el data es para recolectar los datos interesantes de la lectura del calendario (menciones pero ya ordenadas)
      this.data = null;
    }
    Set_locals: {
      // las locals son para inyectar variables y no fallbackear a menciones del proxy
      this.locals = Object.assign({}, ...[
        this._api || (this._api = CalendarReader.createApiForController(this.controller)),
        this._scope || (this._scope = {}),
      ]);
    }
    Set_proxy: {
      // el proxy es para hookear el acceso a variables de ámbito o globales, con el with({}) {} y crear menciones
      
      this.proxy = new Proxy(this._scope, {
        has() {
          return true;
        },
        get: (target, property, scope) => {
          if (typeof property === "symbol") return undefined;
          if (property in this.locals) return this.locals[property];
          return this.createMention(property, Std.classes.SourceReflector.getCallerLocation());
        }
      });
    }
    Set_debug: {
      // el debug es temporal
      this.debug = { reloadCounter: 0 };
    }
    Reset_properties: {
      // la llamada a reset es para inicializar las variables propias del reader (data y mentions)
      this.reset();
    }
    Inherit_from_parent: {
      // se inicializa el parent después y a parte para dejar claro el pegamento entre clones
      if (cloneOfReader) {
        this.locals = cloneOfReader.locals;
        this.mentions = Std.classes.ObjectReflector.cloneData(cloneOfReader.mentions);
        this.data = Std.classes.ObjectReflector.cloneData(cloneOfReader.data);
      }
    }
  }
  clone() {
    return new CalendarReader()
  }
  addLocals(moreLocals = {}) {
    Object.assign(this.locals, moreLocals);
    return this;
  }
  reset() {
    this.mentions = [];
    this.data = this.generateNewData();
  }
  generateNewData() {
    return {
      currentDay: "unspecified",
      days: {},
    };
  }
  static constants = {
    sourceFormatter: {
      before: `const calendar = this;with(scope) {`,
      after: `}`,
    },
  };

  formatSourceToEvaluable(source = this.controller.source) {
    const sf = this.constructor.constants.sourceFormatter;
    return `${sf.before}${source}${sf.after}`;
  }
  reload(source = this.controller.source) {
    console.log("[*] Calendar reload counter (debug): " + (this.debug.reloadCounter++));
    return this.load(source, true);
  }
  async load(sourceInput = this.controller.source, reset = false) {
    let sourceFormatted;
    Reset_data: {
      if (!reset) {
        this.reset();
      }
    }
    Format_source: {
      sourceFormatted = this.formatSourceToEvaluable(sourceInput);
    }
    Log_environment: {
      console.log("[*] Loading calendar script:");
      console.log("[*] Local injections:");
      const keys = Object.keys(this.locals);
      for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        console.log(`  - ${key}: ${typeof this.locals[key]}`);
      }
      console.log(sourceFormatted);
    }
    Evaluate_source: {
      try {
        //console.log("evaluating js from calendar reader:", sourceFormatted);
        await Std.functions.createAsyncFunction(sourceFormatted, ["scope"]).call(this.controller, this.proxy);
      } catch (error) {
        console.log(error);
      }
    }
    Export_data: {
      this.data = this.controller.reader.data;
    }
  }
  static Cacheable = $compiler.inject.source("./CalendarCacheableReader.class.js");
}