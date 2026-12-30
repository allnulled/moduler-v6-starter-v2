class StdDate extends Date {

  constructor(...args) {
    super(...args);
  }

  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.CreableInterface,
      Std.interfaces.ConfigurableInterface,
      {
        prototype: {
          get newClone() {
            return StdDate.from(this);
          }
        }
      },
      {
        static: {
          constants: {
            human:{
              months: {
                1: "enero",
                2: "febrero",
                3: "marzo",
                4: "abril",
                5: "mayo",
                6: "junio",
                7: "julio",
                8: "agosto",
                9: "setiembre",
                10: "octubre",
                11: "noviembre",
                12: "diciembre",
              }
            }
          },
          get now() {
            return this.from(new Date());
          },
          safelyFrom(expr, defaultValue = null) {
            try {
              return this.from(expr);
            } catch (error) {
              return defaultValue;
            }
          },
          from(expr) {
            if(expr instanceof StdDate) return expr;
            let output;
            if (typeof expr === "string") {
              const result = Std.parsers.CommonFormatParserL1.parse(expr);
              $moduler.assert(["date", "datehour"].includes(result._type), `Required «arguments[0]» to be a valid «date» or «datehour» but «${result._type}» was found instead on «StdDate.from»`)
              output = new this(Std.classes.DateFormatter.from.object.to.date(result));
            } else {
              output = new this(expr);
            }
            Hacer_checks_a_Date_nativo: {
              $moduler.assert(!isNaN(output.getTime()), `Required «arguments[0]» to be a valid Date parameter but «${typeof expr}=${expr}» was found instead on «StdDate.from»`);
            }
            return output;
          },
          isValid(expr) {
            try {
              return this.from(expr);
            } catch (error) {
              return false;
            }
          }
        },
        prototype: {
          get pick() {
            const that = this;
            return this._pick || (this._pick = {
              get year() {return that.getFullYear();},
              get month() {return that.getMonth()+1;},
              get day() {return that.getDate();},
              get hour() {return that.getHours();},
              get minute() {return that.getMinutes();},
              get second() {return that.getSeconds();},
              get millisecond() {return that.getMilliseconds();},
              get monthTotalDays() {return that.getMonthTotalDays();},
              human: {
                get month() {return StdDate.constants.human.months[that.getMonth() + 1];},
              }
            });
          },
          get(prop) {
            return this[Std.classes.DateFormatter.datePropToGetter[prop]]();
          },
          set(input) {
            const obj = typeof input === "string" ? Std.parsers.CommonFormatParserL1.parse(input) : input;
            $moduler.assert(typeof obj === "object", "Required «arguments[0]» to be string or object on «StdDate.prototype.set»");
            if ("year" in obj) this.setFullYear(obj.year);
            if ("month" in obj) this.setMonth(obj.month);
            if ("day" in obj) this.setDate(obj.day);
            if ("hour" in obj) this.setHours(obj.hour);
            if ("minute" in obj) this.setMinutes(obj.minute);
            if ("second" in obj) this.setSeconds(obj.second);
            if ("millisecond" in obj) this.setMilliseconds(obj.millisecond);
            return this;
          },
          increase(obj) {
            $moduler.assert(typeof obj === "object", "Required «arguments[0]» to be string or object on «StdDate.prototype.{increase/decrease}»");
            if ("year" in obj) this.setFullYear(this.getFullYear() + obj.year);
            if ("month" in obj) this.setMonth(this.getMonth() + obj.month);
            if ("day" in obj) this.setDate(this.getDate() + obj.day);
            if ("hour" in obj) this.setHours(this.getHours() + obj.hour);
            if ("minute" in obj) this.setMinutes(this.getMinutes() + obj.minute);
            if ("second" in obj) this.setSeconds(this.getSeconds() + obj.second);
            if ("millisecond" in obj) this.setMilliseconds(this.getMilliseconds() + obj.millisecond);
            return this;
          },
          decrease(obj) {
            return this.increase(Std.classes.ObjectReflector.mapProperties(obj, (k, v) => {
              return [k, typeof v === "number" ? (v * (-1)) : v];
            }));
          },
          toText() {
            return Std.classes.DateFormatter.from.date.to.string(this);
          },
          toObject() {
            return Std.classes.DateFormatter.from.date.to.object(this);
          },
          toTime() {
            return Std.classes.DateFormatter.from.date.to.time(this);
          },
          getMonthTotalDays() {
            const clone = StdDate.from(this);
            clone.set({ day: 15 });
            clone.increase({ month: 1 });
            clone.set({ day: 0 });
            const d = clone.pick.day;
            return d;
          },
          format(formatString) {
            return Std.classes.DateFormatter.formatDate(this, { format: formatString });
          },
          toNatural(lang = "es-ES") {
            return this.toLocaleDateString(lang, {
              dateStyle: "full"
            });
          }
        }
      }
    ], this);
  }

}