# moduler-v6-starter-v2

Lo mismo que el starter original, pero CompilerV6 y DevBinaryV6 pasan a ~V7.

![Cabecera](https://gitbanners.com/allnulled/moduler-v6-starter-v2.svg)

![Std](https://img.shields.io/badge/Std-V1-green?style=for-the-badge)
![Compiler](https://img.shields.io/badge/Compiler-V7-green?style=for-the-badge)
![Devbinary](https://img.shields.io/badge/DevBinary-V7-green?style=for-the-badge)

## Links

- [Página de inicio](https://allnulled.github.io/moduler-v6-starter-v2)
- [Filesystem UI](https://allnulled.github.io/moduler-v6-starter-v2/dist/www/apps/filesystem-ui/index.html)

## Índices

- [moduler-v6-starter-v2](#moduler-v6-starter-v2)
  - [Links](#links)
  - [Índices](#índices)
  - [Features](#features)
  - [Ficheros](#ficheros)

## Features

- Libre reactividad con `devrun loop` en `@/dev/reactors/all.js`
- Backups con `devrun backup generate` `devrun backup clean`
- Servidor (estático de momento) con `devrun server up`
- Ayuda integrada con `devrun help`
- Soporte para Git y Github:
   - Compatibiliza Github Pages con `devrun github pages compile`
   - Sube el proyecto con `devrun github up`

## Ficheros

Normalmente son ficheros que aceptan tanto `return` como `module.exports`, con un valor o con una función que lo genera:

- `apps/calendario/script.js`: para el registro de eventos del calendario
- `apps/escritorio/fondo.js`: para la url del fondo de pantalla
   - Con este snippet tienes una imagen de fondo aleatoria, por ejemplo:
   ```js
   return `https://picsum.photos/id/${Std.classes.Randomizer.getRandomIntegerBetween(1,1080)}/800/1200`;
   ```
- `apps/escritorio/inicio.js`: para un script al entrar en la página