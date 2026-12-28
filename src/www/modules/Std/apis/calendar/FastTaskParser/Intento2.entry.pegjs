Calendario_script_language = _ s:Sentences _ { return { type: "script", content: s } }
Sentences = Full_sentence*
Full_sentence = _ s:Sentence _ { return s }
Sentence = Assign_sentence / Register_sentence
Assign_sentence = id:Variable_id _ "=" _ value:Possible_value eos { return { type: "assign sentence", id, value } }
Register_sentence = time:Variable_entity_for_date _ "?" _ task:Variable_entity_for_task eos { return { type: "register sentence", time, task } }

Variable_id = "$" Variable_name { return text() }
Variable_name = [A-Za-z_$Ññ.] [A-Za-z0-9_$Ññ.]* { return text() }

Possible_value = Date_entity / Task_entity / Unknown_entity
// Offset_entity / Task_entity / Duration_entity / String_entity

Unknown_entity = "?"

Variable_entity_for_date = Variable_id / Date_entity
Variable_entity_for_task = Variable_id / Task_entity

Date_entity = Date_entity_format_1 / Date_entity_format_2
Date_entity_format_1 = y:Year "/" mo:Month "/" d:Day " " h:Hour ":" mi:Minute { return Object.assign({},y,mo,d,h,mi) }
Date_entity_format_2 = h:Hour ":" mi:Minute { return Object.assign({},h,mi) }
Date_entity_format_3 = h:Hour { return Object.assign({},h) }

Task_entity = Task_aspects
Task_aspects = Task_aspect*
Task_aspect = _ a:(Task_action / Task_duration / Task_tag) { return a }

Task_action = ">" v:Lexical_string { return { type: "action", value: v } }
Task_duration = "~" v:Lexical_string { return { type: "duration", value: v } }
Task_tag = "@" v:Lexical_string { return { type: "tag", value: v } }

Year = Lexical_number |4| { return { year: text() } }
Month = Lexical_number |2| { return { month: text() } }
Day = Lexical_number |2| { return { day: text() } }
Hour = Lexical_number |2| { return { hour: text() } }
Minute = Lexical_number |2| { return { minute: text() } }

Lexical_number = [0-9]
Lexical_string = '"' (!('"'/'\\"').)* '"' { return text() }

_ = __* / eof
__ = softspace / hardspace
softspace = "\t" / " "
hardspace = eol
eos = ((_ ";") / hardspace / eof)
eol = "\r\n" / "\r" / "\n"
eof = !.