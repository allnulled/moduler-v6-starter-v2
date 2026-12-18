{
  const ParserUtilities = {
    DURATION_UNIT_SYMBOL_OF: {
      y: "year",
      mon: "month",
      d: "day",
      h: "hour",
      min: "minute",
      m: "minute",
      s: "second",
      ms: "millisecond",
    },
    STATE_SYMBOL_OF: {
      "d": "definido",
      "i": "iniciado",
      "f": "fallado",
      "p": "postpuesto",
      "t": "terminado",
      "defined": "definido",
      "to do": "definido",
      "started": "iniciado",
      "failed": "fallado",
      "postponed": "postpuesto",
      "done": "terminado",
    },
  };
}
Language = Sentences
Sentences = _ s:Sentence* _ { return Object.assign({}, s) }
Sentence = _ e:New_event _ { return { type: "new event", info: e } }
New_event = _ h:Event_hour _ ((& (">")) / "?") _ a:Event_aspects { return [h, ...a.filter(it => !!it)] }
Event_hour = t:(Hour_to_hour / Hour_minute_or_hour_only) { return { aspect: "moment", ...t }; }
Hour_to_hour = a:Hour_minute_or_hour_only _ "-" _ b:Hour_minute_or_hour_only { return { started_at: a, finished_at: b } }
Hour_minute_or_hour_only = Hour_minute / Hour_only
Hour_only = a:Number { return { hour: a, minute: 0 } }
Hour_minute = a:Number ":" b:Number { return { hour: a, minute: b } }
Event_aspects = a:Event_aspect_one? z:Event_aspect_other* ";"? (eol/eof) { return a ? [a, ...z] : [] }
Event_aspect_one = _ a:(Task_aspect / Tag_aspect / Duration_expression / State_aspect / Unknown_aspect) { return a }
Event_aspect_other = softspace* ";" _ e:(Event_aspect_one/"") { return e }
Duration_expression = u:Duration_unit+ { return Object.assign({ aspect: "duration" }, ...u) }
Duration_unit = _ n:Number u:Duration_unit_symbol { return { [u]: n } }
Duration_unit_symbol = simbol:("y"/"mon"/"d"/"h"/"min"/"s"/"ms"/"m") { return ParserUtilities.DURATION_UNIT_SYMBOL_OF[simbol] }
State_aspect = _ simbol:("to do" / "defined"/"started"/"failed"/"postponed"/"done"/"d"/"i"/"f"/"p"/"t") _ { return { aspect: "state", value: ParserUtilities.STATE_SYMBOL_OF[simbol] } }
Unknown_aspect = General_closer { return { aspect: "unknown", value: text() } }
Task_aspect = _ ">" _ t:General_closer { return { aspect: "task", list: t.split(">").map(it => it.trim()) } }
Tag_aspect = _ "@" _ t:General_closer { return { aspect: "tag", list: t.split("@").map(it => it.trim()) } }
General_closer = ((!Intersentence_symbol).)+ { return text() }
Intersentence_symbol = (";" / eol / eof) {}
Number = [0-9]+ { return parseInt(text()) }
_ = anyspace*
anyspace = softspace / eol
softspace = " " / "\t"
eol = "\r\n" / "\r" / "\n"
eof = !.