# Auditoría DCU: Gastroruta

## 1. Descripción de la aplicación
Gastroruta es una aplicación de escritorio para personas que quieren preparar un viaje y conocer el país antes de viajar. Está formada por tres pestañas, todas con datos del mismo país. La pestaña Lugares muestra lugares ordenados por popularidad, la pestaña Cocina muestra las comidas típicas, y la pestaña Fiestas muestra los festivos del año actual, con los próximos primero y los ya pasados después.

El selector de país se actualiza en las tres pestañas a la vez, mostrando los datos de ese país sin tener que volver a elegirlo.

## 2. Golfos de Norman

### 2.1 Golfos de ejecución
- **E1. No se puede reintentar tras un error**: Cuando buscas un país y sale un error, si querías volver a buscar ese mismo país no funcionaba y tenías que cambiar de pestaña.

- **E2. No se entiende dónde empezar**: Al empezar a usar la app, la barra de búsqueda estaba arriba y el aviso era pequeño; una persona externa no entendía que tenía que escribir un país para que le salieran los datos.

- **E3. No se sabe qué países hay ni cómo escribirlos**: Al buscar un país, no había forma de ver antes de escribir qué países eran válidos.

- **E4. Intro no busca**: Al pulsar Intro para buscar, como en cualquier buscador, no pasaba nada y había que pulsar el botón Buscar.

- **E6. Buscar se puede pulsar con la caja vacía**: El botón se podía clicar cuando no había nada escrito, lo que hacía que saliera un error y se borraba el país que había en pantalla. Ahora se desactiva, así que el botón ya avisa de cuándo se puede usar.

- **E7. No hay una forma de volver al inicio**: Una vez elegido un país, no se podía volver de ninguna forma a la pantalla de empezar. Ahora el logo y el nombre llevan al inicio.


### 2.2 Golfos de evaluación
- **V1. El error no dice qué falla**: Cuando fallaba el servidor y cuando un país no tenía datos salía el mismo mensaje. El usuario no sabía de quién era la culpa.

- **V2. El mensaje de país no encontrado confunde**: Al buscar Turquía salía "no hemos encontrado ese país", como si no existiera, cuando en realidad no estaba en la lista.

- **V3. La pantalla muestra datos antiguos**: Tras buscar España y luego Níger (no encontrado), seguían saliendo los datos de España.

- **V4. Las fiestas se distinguen solo por el color**: Las fiestas pasadas y próximas solo se diferenciaban por color (en verde y rojo), sin texto, y quien no distingue colores no lo veía.

- **V5. Los botones no dan señales de que se pueden pulsar ni de que se han pulsado**: El botón de tema no se movía al pasar el ratón ni al pulsarlo, y era difícil saber si había respondido. Ahora tiene sombra y reacciona al pasar y al pulsar, igual que Buscar.


## 3. Iteraciones del ciclo DCU

Para mejorar la aplicación he seguido el ciclo del DCU: en cada iteración una persona usuaria prueba la app y me cuenta qué fallos encuentra (Analizar), diseño la solución (Diseñar), la programo (Prototipar) y la vuelvo a probar con ella (Evaluar).


### Iteración 1: 
- **Analizar:** Un compañero de clase probó la app y comentó tres cosas: cuando algo fallaba salía un mensaje que no explicaba qué pasaba y el mensaje de país no encontrado (Turquía) le confundió, y al pasar de España a Níger vio durante un momento los datos de España.
- **Diseñar:** Escribir mensajes que digan qué ha pasado y qué hacer, y que al cambiar de país no se vean datos antiguos.
- **Prototipar:** Cambié los textos de error y vacié los datos al elegir un país nuevo.
- **Evaluar:** Mi compañero volvió a probar los mismos casos y entendió todos los mensajes.

 
### Iteración 2: 
- **Analizar:** Una persona externa no supo por dónde empezar, no sabía qué países había ni cómo escribirlos, y pulsó Intro sin que pasara nada.
- **Diseñar:** Un título claro de inicio, sugerencias de países al escribir y que Intro también busque.
- **Prototipar:** Añadí el título "Elige un país para empezar", la lista de sugerencias (datalist) y la tecla Intro.
- **Evaluar:** Al volver a probarla con esa persona, le pareció mucho más intuitiva.
 

### Iteración 3: 
- **Analizar:** Una persona de mi entorno me dijo que en las fiestas no sabía qué significaba cada color (verde y rojo), y que tras un error volvía a buscar el mismo país y no pasaba nada.
- **Diseñar:** Cambio de colores para dar a entender que las que están en gris claro es porque ya han pasado además de un texto aclaratorio y permitir repetir la búsqueda.
- **Prototipar:** Añadí un texto a cada tipo de fiesta y cambié la búsqueda para que, al buscar de nuevo el mismo país, se vuelvan a cargar los datos.
- **Evaluar:** Probó otra vez: ya entendía los tipos de fiesta y, al repetir la búsqueda tras un error, la app volvía a cargar.
 

### Iteración 4: iconos y estados de los controles
- **Analizar:** Un compañero de clase sugirió que con iconos era mucho más visual. Además, comentó que era raro que el botón buscar se podía pulsar con la caja vacía, generando una respuesta de la app extraña, y que no había forma de quitar lo que se había buscado.
- **Diseñar:** Por un lado se diseñaron iconos junto al texto, spinner de carga y avisos con icono. Además se plantea buscar desactivado si no hay texto, logo que lleva al inicio y botones con sombra y efecto al pasar el ratón y al pulsar.
- **Prototipar:** Lo programé con iconos de lucide-react, los componentes Cargando y Aviso, y las sombras y los efectos en CSS.
- **Evaluar:** Lo comprobó en modo claro y en modo oscuro y lo vió mucho mas intuitivo.