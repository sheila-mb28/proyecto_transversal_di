# Decisiones de diseño: Gastroruta (Parte 3)

## 1. Resumen

En esta parte se amplía la aplicación con un filtro en Fiestas, un mensaje claro cuando el filtro no deja resultados y el buscador de país en la cabecera. Quedan pendientes los dos formularios (autenticación y uno propio), la acción de borrado con diálogo de confirmación y las pruebas con usuarios. Además se ha reorganizado el código en carpetas.

## 2. Decisiones por pantalla o componente

### 2.1 Cabecera y buscador de país

**Buscador de país en la cabecera cuando hay un país elegido**
- Qué pasaba: el buscador ocupaba sitio en el contenido incluso después de elegir un país y no se entendía si era para filtrar o para buscar otro país.
- Qué he hecho: sin país elegido está grande en el centro, con el título "Elige un país para empezar". Con un país elegido pasa a la cabecera.
- Por qué: patrón de navegación (4.6) y ley de Jakob: la gente espera encontrar el buscador arriba, como en otras aplicaciones.


**Borde de foco visible en la cabecera**
- Qué pasaba: el borde de foco del campo de texto tenía casi el mismo color que la cabecera y no se veía.
- Qué he hecho: dentro de la cabecera el borde de foco es blanco.
- Por qué: estados de los controles (4.3). El estado de foco tiene que verse en cualquier fondo, no solo en el que se diseñó primero.


**Botón "Buscar" desactivado con la caja vacía** 
- Qué he hecho: el botón no se puede pulsar si no hay texto escrito.
- Por qué: prevención de errores (Nielsen, 3.4) y estados de los controles (4.3).


**Logo y nombre llevan al inicio**
- Qué he hecho: al pulsar el logo se borra el país elegido y se vuelve a la pantalla inicial. Se limpia también el aviso de "país no encontrado".
- Por qué: control y libertad del usuario (Nielsen, 3.4): siempre hay una salida clara. Patrón de navegación (4.6).


### 2.2 Fiestas: filtro y mensajes de lista vacía

**Filtro Todas / Próximas / Pasadas**
- Qué pasaba: Fiestas era una lista larga que mezclaba fiestas pasadas y próximas.
- Qué he hecho: tres botones de filtro debajo del título. 
- Por qué:
  - Ley de Hick: pocas opciones para decidir rápido. Son solo tres. 
  - Ley de proximidad (Gestalt, 5.2): el filtro está junto al título de la lista que filtra, así se entiende que van juntos.
  - Estados de los controles (4.3): el botón activo se ve distinto (oscuro).


**Mensaje cuando el filtro no deja resultados**
- Qué pasaba: si el filtro ocultaba todas las fiestas, la pantalla quedaba en blanco sin explicación.
- Qué he hecho: un mensaje distinto según el filtro ("No quedan fiestas próximas este año" o "Todavía no ha pasado ninguna fiesta este año") y un botón "Ver todas las fiestas".
- Por qué: visibilidad del estado del sistema y ayudar a recuperarse de errores (Nielsen, 3.4). La persona sabe qué pasa y puede salir con un clic.


### 2.3 Carga y avisos (en todas las pestañas)

**Aviso de carga con retraso de 200 ms**
- Qué he hecho: el aviso de carga se retrasa 200 ms.
- Por qué: si la respuesta llega muy rápido, un spinner que aparece y desaparece parece un fallo. Con 200 ms solo se ve cuando de verdad hay espera. Es feedback y tiempo de respuesta (4.4). 


**Avisos de error y de lista vacía, con icono**
- Qué he hecho: componente `Aviso` con icono distinto para error y para lista vacía, y texto claro sobre qué hacer.
- Por qué: feedback (4.4), iconos y microcopy (5.6), ayudar a reconocer y recuperarse de errores (Nielsen, 3.4).


### 2.4 Formulario de autenticación



### 2.5 Segundo formulario



### 2.6 Borrado y diálogo de confirmación




## 4. Pruebas con usuarios


### 4.1 Tareas

| Nº | Tarea | Se considera correcta si... |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

### 4.2 Resultados

Persona que hizo la prueba:   Fecha: 

| Nº | ¿Completada sin ayuda? (eficacia) | Tiempo (eficiencia) | Clics (eficiencia) |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

Eficacia total: __ de __ tareas completadas sin ayuda.

### 4.3 Cuestionario de satisfacción

Para cada tarea, de 1 (nada) a 5 (mucho):
- ¿Te ha resultado fácil?
- ¿Te ha resultado intuitivo?
- ¿Te ha resultado agradable?

| Nº | Fácil | Intuitivo | Agradable |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

### 4.4 Conclusiones y mejoras detectadas

