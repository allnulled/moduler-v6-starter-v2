# Guía de vistas performativas con vue2

Vue2 viene con muchas features para hacer más fácil el desarrollo, pero se penaliza la performance.

Con estos consejos evitas las features que tienen esa penalización, y ofrezco una alternativa más performance-friendly en cada caso.

# Índice

- [Guía de vistas performativas con vue2](#guía-de-vistas-performativas-con-vue2)
- [Índice](#índice)
- [Tabla de features prohibidas](#tabla-de-features-prohibidas)
- [Tabla de features permitidas](#tabla-de-features-permitidas)
- [Prácticas necesarias](#prácticas-necesarias)
- [Preguntas](#preguntas)
  - [Cuál sería la idea de este método entonces?](#cuál-sería-la-idea-de-este-método-entonces)
  - [Por qué evitar $forceUpdate?](#por-qué-evitar-forceupdate)
  - [Por qué usan $forceUpdate entonces?](#por-qué-usan-forceupdate-entonces)

# Tabla de features prohibidas

Las features prohibidas pasan por (no están todas):

| Prohibido | Alternativa | Problema intrínseco |
| ---- | ---- | ---- |
| `v-model` | `save & load buttons` | Saturan el event loop |
| `v-if` | `syncMethod` + `css(display:none)` | Dependen del $forceUpdate |
| `v-show / v-hide` | `syncMethod` + `css(display:none)` | Dependen del $forceUpdate |
| `v-show / v-hide` | `syncMethod` + `css(display:none)` | Dependen del $forceUpdate |
| `$el.querySelectorAll` | `ref` | Son operaciones muy masivas |
| `$el.querySelector` | `ref` | Entre estas dos, mejor ref |
| `$el.{children/parentElement}` | `ref` | Entre estas dos, mejor ref |
| `:atributos-dinamicos` | `syncMethod` | Dependen del $forceUpdate |
| `v-for` | `<CustomComponent>` + `syncMethod a ref.syncView` | Dependen del $forceUpdate |
| `{{ template.prints }}` | `syncMethod` + `textContent` | Dependen del $forceUpdate |
| `<C>slots</C>` | `DynamicView` + `setView` | Dependen del $forceUpdate |
| `data` | `$locals` + `updateMethod` | Preasumen omni-reactividad, con workarounds raros |
| `watched` | `$locals` + `Proxy` + `updateMethod` | Preasumen omni-reactividad |
| `computed` + `get` | `$locals` + `Proxy` + `updateMethod` | Impiden cacheo en template |
| `computed` + `set` | `$locals` + `Proxy` | Para una que no tiene pegas, no compres toda la API |

# Tabla de features permitidas

Las features permitidas pasan por (no están todas):

| Permitido | Razón |
| ---- | ---- |
| `<elementos atributos="*">` | Son el alfabeto. |
| `<CustomComponents>` | Son las palabras. |
| `v-on:events` | No dependen de la función render |
| `ref` | Son el puente al DOM, a la realidad sería |

# Prácticas necesarias

Además de incurrir y evitar las features anteriores, habría que:

- Familia de métodos `update*`
   - que actualicen las partes del **modelo**, los datos locales
   - que se agrupen en un método: `updateData`
   - que no use `$forceUpdate` en ningún caso
- Familia de métodos `sync*`
   - que actualicen las partes de la **vista**, del DOM
   - que se agrupen en un método: `syncView`
   - que no use `$forceUpdate` en ningún caso
   - el `syncView` llama al `updateData` dentro (como `$forceUpdate` a `data` en vue2)
- Subcomponentes siempre con `syncView`
   - la sincronización de la vista debe poder pasarse a los hijos sin problemas
   - el método `syncView` es la convención de canal para esta propagación en la jerarquía

# Preguntas

A continuación algunas preguntas para completar la explicación.

## Cuál sería la idea de este método entonces?

- Evitar usar a vue2 para re-renderizar datos (evitar $forceUpdate, puedes escucharlo con `updated`)
   - las plantillas de vue2 deben construir el árbol DOM
      - imprescindible: el que necesitas sí o sí
         - para establecer un puente con el DOM, la realidad
      - irremplazable: sin v-if ni v-for
         - para no encontrarse que un $refs[x] pueda estar o no
      - evitando las features anteriormente descritas
         - para que el componente sea coherente con esta metodología
   - luego en el `mounted` llamar a `updateData` + `syncView`
- De esta forma, evitando $forceUpdate, podemos construir plantillas que no se auto-reconstruyen y penalizan performance

## Por qué evitar $forceUpdate?

- El re-cargado de datos (`.data`) es costoso e innecesario
- El re-renderizado (`.$forceUpdate`) es muy costoso e innecesario
- El algoritmo de renderizado de $forceUpdate:
   - no permite actualización parcial ni de la vista, ni del modelo
      - si el usuario cambia una tontería que con js sería un `classList.toggle`
      - el `$forceUpdate` va a repasar toda la template igualmente
      - para programar está bien, porque te evitas cubrir los caminitos cortos de la interacción
      - pero en userland es tiempo comprobando cosas que no vienen al caso
         - que se comprueban para no dar más trabajo al programador
         - y vue y estos tienen un algoritmo de cacheo que muchas veces puede ser rápido
            - porque es: compruebo el nombre del `tagName` y el `key` y sigo
            - y muchas veces, con esas 2 preguntas ya te evitas reconstruir no 1 componente, sino una branca de indeterminados componentes
            - pero a la que incurres 1 sola vez, ya está, se puede perder
            - y luego tienes la casuística 2 donde:
               - "ay, no se refresca, pon un $forceUpdate"
               - fin. project-killer es, esta tontería:
                  - Se empieza a liar la cosa
                  - Ahora me pasa aquí
                  - Empieza con un "recursive call stack" de `mounted`-`$forceUpdate`-`updated`
                  - Y cuando te quieres dar cuenta, "eh, un momento, por qué pasa 2 veces por aquí"
                  - Y aquí muere la aplicación, y el framework queda tocadísimo, a veces también
                  - Todo esto pasa por no controlar los 2 flujos:
                     - actualización del modelo
                     - actualización de la vista
                  - El $forceUpdate ha estado bien para aprender, pero es 1 polyfill *si has entendido lo que hace vs lo que podría hacer*
      - 

## Por qué usan $forceUpdate entonces?

- Porque para programar es más fácil
- Pero algorítmicamente tiene asunciones que degradan mucho el re-pintado del UI
   - `v-model` asume un doble-binding con los datos que es performance-killer al escalar mínimamente
   - `data` igual
   - `watched` igual
   - `computed` no lleva el cacheo solo, necesitas:
      - a otra memoria más mínimo
         - para caché
      - control del re-renderizado, que `render` por template te lo quita
         - para actualizar la caché
   - 