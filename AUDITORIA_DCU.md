# Auditoría DCU: Gastroruta

## 1. Descripción de la aplicación
Gastroruta es una aplicación de escritorio para personas que quieren preparar un viaje y conocer el país antes de viajar. Está formada por tres pestañas, todas con datos del mismo país. La pestaña Lugares muestra lugares ordenados por popularidad, la pestaña Cocina muestra las comidas típicas, y la pestaña Fiestas muestra los festivos del año actual, con los próximos primero y los ya pasados después.

El selector de país se actualiza en las tres pestañas a la vez, mostrando los datos de ese país sin tener que volver a elegirlo.

## 2. Golfos de Norman

### 2.1 Golfos de ejecución
**E1. No se puede reintentar tras un error**: Cuando buscas un país y sale un error, si querías volver a buscar ese mismo país no funcionaba y tenías que cambiar de pestaña.

**E2. No se entiende dónde empezar**: Al empezar a usar la app, la barra de búsqueda estaba arriba y el aviso era pequeño; una persona externa no entendía que tenía que escribir un país para que le salieran los datos.

**E3. No se sabe qué países hay ni cómo escribirlos**: Al buscar un país, no había forma de ver antes de escribir qué países eran válidos.

**E4. Intro no busca**: Al pulsar Intro para buscar, como en cualquier buscador, no pasaba nada y había que pulsar el botón Buscar.


### 2.2 Golfos de evaluación
**V1. El error no dice qué falla**: Cuando fallaba el servidor y cuando un país no tenía datos salía el mismo mensaje. El usuario no sabía de quién era la culpa.

**V2. El mensaje de país no encontrado confunde**: Al buscar Turquía salía "no hemos encontrado ese país", como si no existiera, cuando en realidad no estaba en la lista.

**V3. La pantalla muestra datos antiguos**: Tras buscar España y luego Níger (no encontrado), seguían saliendo los datos de España.

**V4. Las fiestas se distinguen solo por el color**: Las fiestas pasadas y próximas solo se diferenciaban por color (en verde y rojo), sin texto, y quien no distingue colores no lo veía.


## 3. Iteraciones del ciclo DCU

### Iteración 1: mensajes claros y estados coherentes

**Investigar.** Mientras probaba la app encontré tres problemas con lo que le dice la app al usuario (golfos V1, V2 y V3). Con Francia salió "no se han podido cargar" y después funcionó, así que el mismo mensaje servía para un fallo del servidor y para un país sin datos. Al buscar Turquía, "no hemos encontrado ese país" daba a entender que no existe. Y tras buscar España y después Níger, seguían saliendo los datos de España.

**Diseñar y prototipar.**
- Separé los mensajes: "Estamos teniendo problemas técnicos. Inténtalo de nuevo en unos minutos" para un fallo del servidor y "No tenemos lugares registrados para este país" (y lo mismo para platos y fiestas) cuando la lista viene vacía.
- Cambié el aviso del buscador por "Ese país no está en nuestra lista. Prueba con otro".
- Cuando una búsqueda falla, la app borra el país elegido y las pestañas vuelven a "Elige un país para empezar".

**Evaluar.** Repetí las pruebas después de cada cambio. El usuario ya distingue si el problema es del servidor o del país. Con Turquía, el mensaje ya no sugiere que el país no exista. Tras buscar España y luego Níger, la pantalla ya no muestra los datos de España.


### Iteración 2: prueba con una persona externa

**Investigar.** Dejé la app a una persona externa y me dijo que no entendía que tenía que escribir un país en la barra de arriba (golfo E2). También vi que no se podía saber qué países eran válidos antes de escribir (E3) y que Intro no buscaba (E4).

**Diseñar y prototipar.**
- Cuando no hay país elegido, la barra de búsqueda aparece centrada, con el título "Elige un país para empezar" más grande.
- Añadí una lista de países que se despliega al escribir y solo muestra los que empiezan por lo escrito. Con la caja vacía no se muestra, porque ocupaba demasiado espacio.
- Ahora Intro también busca, igual que el botón.

**Evaluar.** Comprobé la pantalla de inicio y que la barra pasa arriba al elegir un país. También probé la lista con varias letras y la tecla Intro. Con la barra centrada y el título grande, ya se ve qué hay que hacer al abrir la app. Al volver a probarla con esa persona, le pareció mucho más intuitiva.


### Iteración 3: estados visuales y acciones

**Investigar.** Revisando la app encontré dos cosas. En Fiestas, las pasadas y las próximas solo se distinguían por el color (golfo V4). Y si un país daba error, no se podía reintentar la misma búsqueda sin cambiar de pestaña (golfo E1).

**Diseñar y prototipar.**
- En Fiestas, las próximas salen primero y llevan la etiqueta "Próxima"; las pasadas salen después con "Ya ha pasado". Así no depende solo del color. 
- Al elegir un país, la app guarda una copia, así que repetir la búsqueda vuelve a pedir los datos.

**Evaluar.** Revisé las tres pestañas en modo claro y en oscuro. Las fiestas se distinguen por el texto y por el color y, tras un error, buscar otra vez el mismo país funciona.
