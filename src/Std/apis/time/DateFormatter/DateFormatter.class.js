class DateFormatter {

  static symbols = {
    throwError: error => { throw error },
    defaultFormat: "YYYY/MM/dd hh:mm:ss.xxx",
  };

  static padLeft(data, spaces = 2, filler = "0") {
    const text = "" + data;
    return text.padStart(spaces, filler);
  }

  static formatDate(date = new Date(), options = {}) {
    const {
      onError = this.symbols.throwError,
      format = this.symbols.defaultFormat,
    } = options;
    if(!(date instanceof Date)) {
      return onError("Parameter «date» is not but must be instance of Date");
    }
    if(isNaN(date.getTime())) {
      return onError("Parameter «date» is not but must be a valid Date");
    }
    let out = format;
    out = out.replaceAll("YYYY", this.padLeft(date.getFullYear(), 4));
    out = out.replaceAll("MM", this.padLeft(date.getMonth() + 1, 2));
    out = out.replaceAll("dd", this.padLeft(date.getDate(), 2));
    out = out.replaceAll("hh", this.padLeft(date.getHours(), 2));
    out = out.replaceAll("mm", this.padLeft(date.getMinutes(), 2));
    out = out.replaceAll("ss", this.padLeft(date.getSeconds(), 2));
    out = out.replaceAll("xxx", this.padLeft(date.getMilliseconds(), 3));
    return out;
  }

  static timeUnits = [
    ["año", 31536000000],
    ["mes", 2592000000],
    ["día", 86400000],
    ["hora", 3600000],
    ["minuto", 60000],
    ["segundo", 1000],
  ];

  static anyToDate(a) {
    if(a instanceof Date) return a;
    if(typeof a === "string") {
      return this.from.string.to.date(a);
    }
    if(typeof a === "object") {
      return this.from.object.to.date(a);
    }
    if(typeof a === "number") {
      return this.from.time.to.date(a);
    }
    throw new Error(`Could not convert «${typeof a}» to date because of no conversor matched`);
  }

  static toHumanLastModification(a, b = new Date()) {
    const aDate = this.anyToDate(a);
    const bDate = this.anyToDate(b);
    if(!(aDate instanceof Date) || !(bDate instanceof Date)) {
      throw new Error("Parameters must be instances of Date");
    }
    const isFirstB = aDate > bDate;
    const dateTarget = !isFirstB ? aDate : bDate;
    const dateOrigin = isFirstB ? aDate : bDate;
    const diff = dateOrigin.getTime() - dateTarget.getTime();
    const abs = Math.abs(diff);
    const future = diff < 0;
    if(abs < 10000) return "ahora";
    for(const [name, value] of this.timeUnits) {
      const amount = Math.floor(abs / value);
      if(amount >= 1) {
        const label = amount === 1 ? name : name + "s";
        return future ? `dentro de ${amount} ${label}` : `hace ${amount} ${label}`;
      }
    }
    return "ahora";
  }

  static datePropToSetter = {
    year: "setFullYear",
    month: "setMonth",
    day: "setDate",
    hour: "setHours",
    minute: "setMinutes",
    second: "setSeconds",
    millisecond: "setMilliseconds",
  };

  static datePropToGetter = {
    year: "getFullYear",
    month: "getMonth",
    day: "getDate",
    hour: "getHours",
    minute: "getMinutes",
    second: "getSeconds",
    millisecond: "getMilliseconds",
  };

  static createDateByObject(obj, baseDate = new Date()) {
    Object.keys(this.datePropToSetter).forEach(name => {
      if(name in obj) {
        baseDate[this.datePropToSetter[name]](obj[name] + (name === "month" ? -1 : 0));
      }
    });
    return baseDate;
  }

  static from = {

    date: {
      to: {
        object(date) {
          return {
            _type: "datehour",
            year: date.getFullYear(),
            month: date.getMonth()+1,
            day: date.getDate(),
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds(),
            millisecond: date.getMilliseconds(),
          };
        },
        string(date) {
          return DateFormatter.formatDate(date);
        },
        time(date) {
          return date.getTime();
        },
        duration() {},
      }
    },

    object: {
      to: {
        date(obj) {
          $moduler.assert(!(obj instanceof Date), "Parameter «arguments[0]» cannot be instance of Date on «DateFormatter.from.object.to.date»");
          return DateFormatter.createDateByObject(obj, new Date(1970, 0, 1));
        },
        string(obj) {
          $moduler.assert(!(obj instanceof Date), "Parameter «arguments[0]» cannot be instance of Date on «DateFormatter.from.object.to.string»");
          return DateFormatter.from.date.to.string(DateFormatter.from.object.to.date(obj));
        },
        time(obj) {
          $moduler.assert(!(obj instanceof Date), "Parameter «arguments[0]» cannot be instance of Date on «DateFormatter.from.object.to.time»");
          return DateFormatter.from.object.to.date(obj).getTime();
        },
        duration() {},
      }
    },

    string: {
      to: {
        object(input) {
          const result = Std.parsers.CommonFormatParserL1.parse(input);
          $moduler.assert(["date", "datehour"].includes(result._type), `Required «arguments[0]» to be «date» or «datehour» but «${result._type}» was found instead on «DateFormatter.from.string.to.object»`);
          return result;
        },
        date(string) {
          const obj = DateFormatter.from.string.to.object(string);
          const date = DateFormatter.from.object.to.date(obj);
          return date;
        },
        time(string) {
          return DateFormatter.from.string.to.date(string).getTime();
        },
        duration() {},
      }
    },

    time: {
      to: {
        object(time) {
          return DateFormatter.from.date.to.object(new Date(time));
        },
        string(time) {
          return DateFormatter.from.date.to.string(new Date(time));
        },
        date(time) {
          return new Date(time);
        },
        duration() {},
      }
    },

    duration: {
      to: {
        object(time) {},
        string(time) {},
        date(time) {},
        time() {},
      }
    }

  };

}