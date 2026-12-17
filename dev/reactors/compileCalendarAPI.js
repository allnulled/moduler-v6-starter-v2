module.exports = async function(file, options) {
  Std.classes.AnsiProfiles.as("silent").print(`[*] Std Calendar API is being compiled...`);
  const { injections: { CompilerV7, DevBinaryV7 } } = options;
  CalendarAPI: {
    const compilation = await CompilerV7.compile("@/src/Std/apis/calendar/CalendarAPI/CalendarAPI.js");
    const outputation = await compilation.out.toDirectory("@/dist/www/external/Std/Calendar", "CalendarAPI.dist");
  }
  Std.classes.AnsiProfiles.as("silent").print(`[*] Std Calendar API was compiled at: @/dist/www/external/Std/Calendar/CalendarAPI.dist.js`);
};