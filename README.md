# moduler-v6-starter-v2

Lo mismo que el starter original, pero CompilerV6 y DevBinaryV6 pasan a ~V7.

![https://gitbanners.com/allnulled/moduler-v6-starter-v2.svg](Cabecera)

![https://img.shields.io/badge/Std-V1-yellow?style=for-the-badge](Std)
![https://img.shields.io/badge/Compiler-V7-yellow?style=for-the-badge](Compiler)
![https://img.shields.io/badge/DevBinary-V7-yellow?style=for-the-badge](Devbinary)

## Índices

- [moduler-v6-starter-v2](#moduler-v6-starter-v2)
  - [Índices](#índices)
  - [Features](#features)
  - [Review](#review)
    - [¿Qué mejora?](#qué-mejora)

## Features

- Libre reactividad con `devrun loop` en `@/dev/reactors/all.js`
- Backups con `devrun backup generate` `devrun backup clean`
- Servidor (estático de momento) con `devrun server up`
- Ayuda integrada con `devrun help`
- Soporte para Git y Github:
   - Compatibiliza Github Pages con `devrun github pages compile`
   - Sube el proyecto con `devrun github up`


## Review

### ¿Qué mejora?

- Más simple todo:
   - para lectura:
      - tiene muchos menos ficheros
   - para cómputo:
      - tiene muchos menos métodos
      - va mucho más directo
      - se han omitido muchas funcionalidades que tenían hype pero luego caían en desuso
- Más flexibilidad y velocidad de cambio
   - el original es muy funcionalmente constrictor
   - cualquier cambio chorra era demasiado rato siguiendo el flujo para entender cómo proceder
- Más limpio
   - volvemos a un proyecto despejado
   - con las funcionalidades mínimas y más usadas
   - menos dependencias
   - más precisión
- Retrocompaible
   - no fully, pero las ideas son las mismas, y la carcasa mantiene las mismas conclusiones
