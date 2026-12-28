{
    const utils = {};
    utils.formatMeridian = function(hour, meridian) {
        if(!meridian) return hour;
        if(hour >= 12) {
            if(meridian === "am") throw new Error("Cannot set «meridian=am» and «hour» greater than 12");
            return hour;
        }
        if(meridian === "am") {
            return hour;
        }
        return hour + 12;
    };
    utils.propsOrder = [
        "_type",
    ];
    utils.sortPropsOf = (data) => Std.classes.ObjectReflector.rebuildSortingProperties(data, utils.propsOrder);
    utils.fromDateToObject = (date) => {
        return {
            _type: "date",
            year: date.getFullYear(),
            month: date.getMonth()+1,
            day: date.getDate(),
        };
    };
}

Guess_format = ast:Metricable_expression eof { return utils.sortPropsOf(ast) }

Metricable_expression = 
      Percentage_expression
    / Duration_expression
    / Time_offset_expression
    / Datehour_expression
    / Date_expression
    / Fraction_expression
    / Hour_expression
    / Points_expression
    / Human_expression

Human_expression = Expression_of_today

Expression_of_today = "today" { return utils.fromDateToObject(new Date()); }

Date_expression = Date_expression_f1 / Date_expression_f2
Datehour_expression = Datehour_expression_f1 / Datehour_expression_f2
Datehour_expression_f1 = d:Date_expression " " h:Hour_expression { return { ...d, ...h, _type: "datehour"} }
Datehour_expression_f2 = h:Hour_expression " " d:Date_expression { return { ...d, ...h, _type: "datehour"} }

Date_expression_f1 = year:Year Date_separator month:Month Date_separator day:Day { return { year, month, day, _type: "date"} } 
Date_expression_f2 = day:Day Date_separator month:Month Date_separator year:Year { return { year, month, day, _type: "date"} } 
Date_separator = "/" / "-"

Hour_expression = Hour_expression_f1 / Hour_expression_f2
Hour_expression_f1 = hour:Hour ":" minute:Minute meridian:Am_pm? { return { hour: utils.formatMeridian(hour, meridian), minute, _type: "hour"} }
Hour_expression_f2 = hour:Hour meridian:Am_pm? eof_later { return { hour: utils.formatMeridian(hour, meridian), minute: 0, _type: "hour", }}
Am_pm = "am" / "pm"

Percentage_expression = n:Real_number "%" { return { _type: "percentage", value:n } }
Points_expression = n:Real_number "p" { return { _type: "points", value:n } }
Fraction_expression = up:Real_number "/" down:Real_number { return { _type: "fraction", up, down } }
Duration_expression = d1:Duration_atom_1 dn:Duration_atom_N* { return { _type: "duration", ...d1, ...Object.assign({}, ...dn) } }
Duration_atom_1 = q:Real_number magnitude:Duration_magnitude { return { [magnitude]: q } }
Duration_atom_N = " " d:Duration_atom_1 { return d }
Duration_magnitude = "y" { return "year" }
    / "mon" { return "month" }
    / "d" { return "day" }
    / "h" { return "hour" }
    / "min" { return "minute" }
    / "s" { return "second" }
    / "ms" { return "millisecond" }
Time_offset_expression = direction:("+"/"-") d:Duration_expression { return { direction, ...d, _type: "time offset" } }

Year = Number Number Number Number { return parseInt(text()) }
Month = Number Number? { return parseInt(text()) }
Day = Number Number? { return parseInt(text()) }
Hour = Number Number? { return parseInt(text()) }
Minute = Number Number? { return parseInt(text()) }

Number = [0-9]
Real_number = (Float_number / Integer_number)
Integer_number = Number+ { return parseInt(text()) }
Float_number = Number+ "." Number+ { return parseFloat(text()) }

eof = !.
eof_later = & eof