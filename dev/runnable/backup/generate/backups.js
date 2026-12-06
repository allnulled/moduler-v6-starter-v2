const now = new Date();
const dateText = Std.classes.DateFormatter.formatDate(now, { format: "YYYY-MM-dd.hh-mm-ss" });

module.exports = {
  Std: {
    source:      `@/dist/www/external/Std/std-v2.dist.js`,
    destination: `@/dist/www/external/Std/std-v2.dist.backup-${dateText}.js`,
    cleaner:     `dist/www/external/Std/std-v2.dist.backup-*.js`,
    locker:      `@/dist/www/external/Std/std-v2.lock.txt`,
    last:        `@/dist/www/external/Std/std-v2.dist.last-backup.js`,
  },
  DevBinaryV7: {
    source:      `@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.js`,
    destination: `@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.backup-${dateText}.js`,
    cleaner:     `dist/www/external/DevBinaryV7/dev-binary-v7.dist.backup-*.js`,
    locker:      `@/dist/www/external/DevBinaryV7/dev-binary-v7.lock.txt`,
    last:        `@/dist/www/external/DevBinaryV7/dev-binary-v7.dist.last-backup.js`,
  },
  CompilerV7: {
    source:      `@/dist/www/external/CompilerV7/compiler-v7.dist.js`,
    destination: `@/dist/www/external/CompilerV7/compiler-v7.dist.backup-${dateText}.js`,
    cleaner:     `dist/www/external/CompilerV7/compiler-v7.dist.backup-*.js`,
    locker:      `@/dist/www/external/CompilerV7/compiler-v7.lock.txt`,
    last:        `@/dist/www/external/CompilerV7/compiler-v7.dist.last-backup.js`,
  }
};