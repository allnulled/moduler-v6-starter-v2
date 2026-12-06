class Performancer3 {

  static create(...args) {
    return new this(...args);
  }

  static format = {
    milliseconds: function (ms) {
      return (parseFloat(ms) / 1000).toFixed(3);
    },
    percentage: function (percen) {
      return `${percen.toFixed(2)}%`;
    },
    timeFormat: {
      format: "mm:ss.xxx",
    },
  };

  static classes = {
    Report: class Performancer3Report {
      constructor(performancer) {
        this.performancer = performancer;
      }
      print() {
        return this.performancer.printMetrics();
      }
    },
  };

  constructor(name, parent = null) {
    this.name = name;
    this.parent = parent;
    this.children = {};
    if (parent) {
      parent.children[name] = this;
    }
    this.wasStarted = false;
    this.wasStopped = false;
    this.checkpoints = null;
    this.isLogging = true;
  }

  logging(isLogging = true) {
    this.isLogging = isLogging;
    return this;
  }

  task(name) {
    return this.children[name] || new this.constructor(name, this);
  }

  areDates(...args) {
    for (let index = 0; index < args.length; index++) {
      const arg = args[index];
      if (!(arg instanceof Date)) return false;
    }
    return true;
  }

  getMetrics_before() {
    const isStopped = !!this.wasStopped;
    const isStarted = !!this.wasStarted;
    const firstMoment = isStarted ? this.wasStarted : new Date();
    const lastMoment = isStopped ? this.wasStopped : new Date();
    const metrics = {
      since: firstMoment,
      until: lastMoment,
      points: [],
    };
    let pivot = this;
    let currentLevel = 1;
    const selfDuration = lastMoment - this.wasStarted;
    Iterating_parents:
    while (pivot) {
      if (!pivot.parent) break Iterating_parents;
      const unit = { relation: `«${this.name}» in «${pivot.parent.name}» [L:${currentLevel++}]` };
      unit.since = pivot.parent.wasStarted;
      unit.until = lastMoment;
      const hasLimits = this.areDates(unit.since, unit.until);
      if (hasLimits) {
        const parentheticalDuration = unit.until - unit.since;
        unit.duration = this.constructor.format.milliseconds(parentheticalDuration);
        unit.partiality = this.constructor.format.percentage(selfDuration / parentheticalDuration);
      } else {
        unit.duration = null;
        unit.partiality = null;
      }
      metrics.points.unshift(unit);
      pivot = pivot.parent;
    }
    return metrics;
  }

  start() {
    $moduler.assert(!this.wasStarted, `Cannot start performancer «${this.name}» because it was already started`);
    $moduler.assert(!this.wasStopped, `Cannot start performancer «${this.name}» because it was already closed`);
    this.wasStarted = new Date();
    return this;
  }

  stop() {
    $moduler.assert(this.wasStarted, `Cannot stop performancer «${this.name}» because it was not started yet`);
    $moduler.assert(!this.wasStopped, `Cannot stop performancer «${this.name}» because it was already closed`);
    this.wasStopped = new Date();
    return this;
  }

  message(name) {
    $moduler.assert(this.wasStarted, `Cannot add message to performancer «${this.name}» because it was not started yet`);
    $moduler.assert(!this.wasStopped, `Cannot add message to performancer «${this.name}» because it was already closed`);
    this.task(name).start().stop();
    return this;
  }

  get report() {
    return new this.constructor.classes.Report(this);
  }

  styles = {
    name: Std.objects.Ansi.style("greenBright"),
    since: Std.objects.Ansi.style("cyanBright"),
    until: Std.objects.Ansi.style("cyan"),
    relation: Std.objects.Ansi.style("yellow"),
    duration: Std.objects.Ansi.style("red"),
    part: Std.objects.Ansi.style("redBright"),
  };

  
  // ------------------------------------------------------------
  // 1. Recopilar métricas
  // ------------------------------------------------------------

  getMetrics() {
    const now = new Date();
    const metrics = [];
    const pending = [{ performancer: this, chain: [] }];
    while(pending.length) {
      const current = pending.pop();
      const performancer = current.performancer;
      const chain = [...current.chain, performancer];
      const until = performancer.wasStopped || now;
      const durations = [];
      for(let index=0; index<chain.length; index++) {
        const ancestor = chain[index];
        if(!this.areDates(ancestor.wasStarted)) {
          durations.push(null);
          continue;
        }
        durations.push(until - ancestor.wasStarted);
      }
      metrics.push({
        name: performancer.name,
        depth: chain.length - 1,
        since: performancer.wasStarted,
        until,
        durations,
      });
      const children = Object.keys(performancer.children);
      for(let index=children.length-1; index>=0; index--) {
        pending.push({
          performancer: performancer.children[children[index]],
          chain,
        });
      }
    }
    return metrics;
  }

  // ------------------------------------------------------------
  // 2. Obtener jerarquía
  // ------------------------------------------------------------

  getHierarchy(metrics = this.getMetrics()) {
    const hierarchy = [];
    for(let index=0; index<metrics.length; index++) {
      const metric = metrics[index];
      const level = metric.depth;
      if(!hierarchy[level]) {
        hierarchy[level] = [];
      }
      if(!hierarchy[level].includes(metric.name)) {
        hierarchy[level].push(metric.name);
      }
    }
    return hierarchy;
  }

  // ------------------------------------------------------------
  // 3. Imprimir jerarquía
  // ------------------------------------------------------------

  printHierarchy(hierarchy = this.getHierarchy()) {
    let out = "";
    for(let index=hierarchy.length-1; index>=0; index--) {
      const item = hierarchy[index];
      if(!item) continue;
      out += `L${index} = ${hierarchy[index].join(" | ")}\n`;
    }
    console.log(out);
    return out;
  }

  // ------------------------------------------------------------
  // 4. Imprimir métricas
  // ------------------------------------------------------------

  printMetrics() {
    const Table = require("cli-table3");
    const metrics = this.getMetrics();
    const hierarchy = this.getHierarchy(metrics);
    const table = new Table({
      head: [],
      style: {
        head: ["cyan"],
      },
    });
    let maxDepth = hierarchy.length;
    for(let index=0; index<maxDepth; index++) {
      table.options.head.push(`L${index}`);
    }
    table.options.head.push("Tarea");
    for(let index=0; index<metrics.length; index++) {
      const metric = metrics[index];
      const row = [];
      for(let level=0; level<maxDepth; level++) {
        const duration = metric.durations[level];
        if(duration === undefined || duration === null) {
          row.push("—");
        } else {
          row.push(`${duration}`);
        }
      }
      row.push(metric.name);
      table.push(row);
    }
    console.log("\n[perf] Jerarquía:\n");
    this.printHierarchy(hierarchy);
    console.log("[perf] Métricas:\n");
    console.log(table.toString());
    return {
      hierarchy,
      metrics,
      table: table,
      text: table.toString(),
    };
  }

}