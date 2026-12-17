1. [ ] tabbed panel en otro componente
   1. [ ] y empezar con ese directamente
2. [x] botones de:
   1. [x] toggle monospace
   2. [x] increase/decrease font size
   3. [x] word unwrap/wrap
3. [ ] vista de Sistema/Calendario/Registros/hoy.json
   1. [ ] que permita ver las tareas del día
   2. [ ] que permita añadir 1 tarea nueva con:
      1. [ ] hora de inicio (picker / clock)
      2. [ ] hora de finalización / duración (picker / clock)
      3. [ ] tareas (addable picker de Sistema/Calendario/Datos/Tareas.json)
      4. [ ] tags (addable picker de Sistema/Calendario/Datos/Tags.json)
      4. [ ] detalles (textarea)
      5. [ ] estado:
         1. [ ] planeado
         2. [ ] iniciado
         3. [ ] completado
         4. [ ] fracasado
         5. [ ] anulado
         6. [ ] postpuesto

15-16? Programar; 2h; Fsui; @normal
16-17? Porro; 1h; @normal

----



1. [x] habilitar modo dark
   1. [x] boton toggleable a la izquierda siempre
   2. [x] clase global en app de "dark_mode"
2. [x] color de texto de fecha
3. [x] fondos configurables por factory "sys/background.js"
4. [x] método de navegación más mobile friendly
   1. [x] incluye cambios en layout, botones y estados y colores/tonos
5. [x] poner bordes redondeados en dentro
6. [x] autoguardar
7. [x] botón de visualizar con marked.js de los md
8.  [x] botón de visualizar código embellecido
   1. [x] con carga lazy
9.  [x] botón de eval de los js
10. [x] lateralizar a la derecha la selección de ficheros/directorios

----

1. Cambiar la navegación:
   1. 1 click: seleccionar/toggle
   2. 2 clicks: entrar
2. Preparación de funcionalidades
   1. FsView permite alterar 1 TabbedView con addTab o lo que sea
   2. Cualquier botón, al clicar, puede añadir un tab, mostrar este tabbed view y reclamar el foco desde el tab
3. Funcionalidades
   1. Renombrar
   2. Eliminar
   3. Copiar
   4. Cortar

----


1. [x] Poner botones más grandes
   1. [x] hacer una saga css para móvil: .application.is_mobile .button.{normal, y los que afecte}
   2. [x] usar el environmenter para meter .is_mobile en .application
   3. [x] a partir de ahí, buscar un theme que unifique los cambios por el aspecto .is_mobile
      1. [x] y ahí, atacas a los botones
      2. [x] también: inputs, filas
2. [ ] Cambiar la distribución de los layouts de los botones
   1. [ ] area top se superpone a left y right
   2. [ ] area top tiene en los extremos unos togglables
      1. [ ] cada togglable muestra/tapa el área que le pertoca: left o right
3. [ ] Responsividad en los diálogos basada en mediaqueries
   1. [ ] necesitamos 1 botón para izquierda y 1 para derecha y el del menú de threads
   2. [ ] necesitamos 1 vista que muestre los diálogos por el orden en el menú de threads
   3. [ ] yo diría que ya está
4. [ ] Mediante los menús contextuales de los botones del rectángulo del filesystem view, funcionalidades de:
   1. [ ] renombrar (fichero o dir)
   2. [ ] copiar selección (fichero, dir o mixto, si hay seleccionados)
   3. [ ] cortar selección (fichero, dir o mixto, si hay seleccionados)
   4. [ ] pegar en directorio (si hay copiados o cortados)
   5. [ ] limpiar portapapeles (seleccionados, copiados y cortados)
   6. [ ] nueva carpeta (sí, repetido)
   7. [ ] nuevo fichero (sí, repetido)
5. [ ] Cambiar de localización el botón de salir, separarlo del de guardar: poner en barra de izquierda, arriba
   1. [ ] poner el de guardar en barra derecha arriba (2º)

----

1. [ ] Botones de añadir fichero y carpeta
   1. [ ] Basados en diálogos centrados y minimalistas
   2. [ ] Que usen el v-focus (si no hay, lo haces
   3. [ ] Que actualicen el directorio al terminar, o que aborten normal
   4. [ ] Que aparezcan solo cuando la condición se cumple: location apunta a un dir
   5. [ ] Otro botón de refrescar directorio
2. [ ] Grid de contenido de directorio
   1. [ ] Con grid css
   2. [ ] Columnas:
      1. [ ] botón seleccionador
      2. [ ] ordinal
      3. [ ] icono de fichero o carpeta
      4. [ ] nombre
      5. [ ] fecha de modificación (de momento no)
   3. [ ] Al clicar al nombre, setLocation
   4. [ ] Al clicar el botón seleccionador, depende del modo (single selection concretamente) hacer switch en lugar de push/remove
   5. [ ] El botón de ir a directorio superior (si no es null)
3. [ ] Menús estáticos de los botones
   1. [ ] Que dejen marcado el botón para saber en qué botón estás
   2. [ ] Que se superponga en el recuadro interior del contenido
      1. [ ] Con transparencia, por eso
   3. [ ] Que soporte barras separadoras
   4. [ ] Que soporte especificar un icono delante
4. [ ] Botón de menú de threads que se pueda cambiar de posición: 
   1. [ ] ponle del 1 en cuadrado de 1 a 9
   2. [ ] a las otras 3 esquinas: 3 7 9
   3. [ ] y a los 4 puntos intermedios: 2 4 6 8
   4. [ ] el 5 no porque es el único que no es borde