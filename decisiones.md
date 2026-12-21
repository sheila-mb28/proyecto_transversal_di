- El aviso de carga se retrasa 200 ms para que no parpadee en respuestas rápidas

## Evitar el mensaje falso de "lista vacía" al cargar

- Qué pasaba: al cambiar de pestaña salía un instante "No tenemos platos registrados" antes de empezar a cargar.
- Qué he hecho: cargando empieza en true en las tres vistas (Cocina, Fiestas y Lugares).
- Por qué: heurística de Nielsen de visibilidad del estado del sistema (3.4). La app no debe decir algo que no es verdad.
- Relacionado: el aviso de carga tarda 200 ms en aparecer. Con respuestas muy rápidas, un spinner que aparece y desaparece da sensación de fallo (4.4).