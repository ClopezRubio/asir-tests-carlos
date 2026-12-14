# ASIR Test Lab

Aplicación web estática para practicar preguntas tipo test de las asignaturas de ASIR.

La versión actual incluye 8 tests interactivos, 676 preguntas y un catálogo de 23 bancos Daypo prioritarios. Cada Daypo se mantiene como un test independiente dentro de su asignatura y conserva la relevancia indicada en Notion. Los enlaces todavía no importados aparecen identificados como pendientes.

## Publicación

La web está preparada para publicarse con GitHub Pages desde la rama `main`. Al guardar cambios en esa rama, GitHub vuelve a publicar la página automáticamente.

## Añadir preguntas

Los datos están en los archivos JavaScript de la raíz del repositorio. El archivo principal es `tests.js`; los tests añadidos posteriormente están separados por asignatura. Cada pregunta sigue esta estructura:

```js
{
  id: "iso-061",
  pregunta: "Texto de la pregunta",
  imagen: "assets/preguntas/imagen-opcional.png",
  imagenAlt: "Descripción accesible de la imagen",
  respuestas: ["Opción A", "Opción B", "Opción C", "Opción D"],
  correcta: 0
}
```

`correcta` es la posición de la solución empezando a contar desde cero: 0 es A, 1 es B, 2 es C y 3 es D.

## Funcionamiento

- Landing page con asignaturas.
- Listado de tests por asignatura.
- Catálogo de Daypo marcados como muy importantes o muy recomendables.
- Selección de 10, 20, 30 o todas las preguntas.
- Orden original o aleatorio.
- Corrección inmediata y puntuación.
- Repetición de preguntas falladas.
- Mejor resultado guardado en `localStorage`.


