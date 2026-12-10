# Mierdecillas: para cosillas que se van dejando

1. Hay demasiados holders de external, en src, dist y docs.

1.1. Todos los holders encontrados:
   - src/external ( estamos atacando para la compilación, pero igual deberíamos atacar a dist para esto, no? )
   - src/www/external ( igual )
   - dist/external
   - dist/www/external ( estamos atacando a este A MANO para dejar módulos estáticos )
   - docs/dist/www/external ( el pc atacará a este para recoger módulos estáticos en producción )
   - src/www tiene: { apps, candidate, dev/test (que sí se necesita), modules, types } además del external:
      - { dev/test, modules, types } sí se necesitan
1.2. Pues limpiar esto, a saco.

2. Lo del SecureCompiler era una improvisación in extremis, deberíamos ir guardando versioneIs seguras del dev tooling.

3. Esta cosa:

3.1. de {src/www/index.entry, e.on*.js, app.entry}
3.2. de los **/*.rels.json 

Todo esto fuera también.

4. El foco de un subdiálogo, cuando este termina, no vuelve al diálogo padre. Es 1 línea, no sé exactly donde, pero 1 línea.