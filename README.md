# ASIR Test Lab

Aplicación web estática para practicar preguntas tipo test de las asignaturas de ASIR.

La web incluye 11 tests locales con 766 preguntas y un catálogo de 27 enlaces a Daypo. En ASO, los tres botones «Hacer test completo» muestran los Daypo originales dentro de la web. Daypo se encarga de la corrección y de los resultados de sus propios tests. Las prácticas complementarias se conservan debajo del repaso de ASO. Las etiquetas de relevancia se muestran cuando constan en Notion.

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
  correcta: 0,
  explicacion: "Breve explicación de la respuesta correcta",
  referencia: { libro: "Nombre del libro", edicion: "3.ª ed. (2026)", pagina: 86 }
}
```

`correcta` es la posición de la solución empezando a contar desde cero: 0 es A, 1 es B, 2 es C y 3 es D.

`explicacion` y `referencia` son opcionales. Solo aparecen después de una respuesta incorrecta. `pagina` admite tanto un número como un intervalo (por ejemplo, `"75–76"`). La propiedad opcional `codigo` permite mostrar un fragmento de código en el enunciado.

## Funcionamiento

- Landing page con asignaturas.
- Listado de tests por asignatura.
- Catálogo de Daypo con la relevancia de Notion cuando está disponible.
- Selección de 10, 20, 30 o todas las preguntas.
- Orden original o aleatorio.
- Corrección inmediata, puntuación y explicaciones, con referencias a la edición y página del libro cuando están disponibles.
- Repetición de preguntas falladas.
- Repaso por asignatura en el navegador. Los fallos se guardan automáticamente y cualquier pregunta se puede añadir con «Añadir al repaso». La retirada requiere confirmación.
- Mejor resultado guardado en `localStorage`.


