module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] Std Calendar API is being compiled...`);
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  CalendarAPI: {
    const compilation = await CompilerV7.compile("@/src/www/modules/Std/apis/calendar/CalendarAPI/CalendarAPI.entry.js");
    const outputation = await compilation.out.toDirectory("@/dist/www/modules/Std/apis/calendar/CalendarAPI", "CalendarAPI.distr");
  }
  Std.classes.AnsiProfiles.as("silent").print(`[*] Std Calendar API was compiled at: @/dist/www/modules/Std/apis/calendar/CalendarAPI/CalendarAPI.distr.js`);
};