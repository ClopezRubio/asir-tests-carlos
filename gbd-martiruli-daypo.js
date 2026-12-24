(() => {
  "use strict";

  const test = {
    "id": "gbd-daypo-martiruli",
    "asignaturaId": "gbd",
    "titulo": "Gestión de Bases de Datos · Exam",
    "descripcion": "Las 96 preguntas del examen de Martiruli en Daypo con sus opciones y corrección inmediata.",
    "fuente": {
      "nombre": "Daypo · Martiruli",
      "url": "https://www.daypo.com/gestion-base-datos-exam.html"
    },
    "actualizado": "24 diciembre 2026",
    "preguntas": [
      {
        "id": "gbd-martiruli-001",
        "pregunta": "¿Cómo se conectan los atributos en un diagrama entidad-relación a la entidad?",
        "respuestas": [
          "Con un rectángulo adicional conectado al rectángulo de la entidad.",
          "Con un triángulo dentro del rectángulo de la entidad.",
          "Con líneas que salen del rectángulo de la entidad.",
          "Con círculos alrededor del rectángulo de la entidad."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-002",
        "pregunta": "¿Cuál fue uno de los problemas de los sistemas de ficheros antiguos? Examen 2025",
        "respuestas": [
          "Tenían un rendimiento muy alto y eficiente.",
          "Eran excesivamente avanzados para su época.",
          "La información se duplicaba en varios lugares.(redundancia)",
          "No permitían el acceso a los datos guardados."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-003",
        "pregunta": "¿Qué objetivo principal tiene la normalización en el diseño de bases de datos? Examen 2025",
        "respuestas": [
          "Un proceso para crear tablas adicionales en una base de datos.",
          "Un proceso para eliminar tablas en una base de datos",
          "Un proceso para eliminar redundancias y anomalías en una base de datos.",
          "Un proceso para agregar redundancias y anomalias en una base de datos."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-004",
        "pregunta": "¿Qué tipo de fichero se lee y escribe en un orden continuo o uno tras otro?: EXAMEN 2025",
        "respuestas": [
          "Acceso secuencial.",
          "Acceso aleatorio",
          "Acceso inmediato.",
          "Acceso basado en un índice."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-005",
        "pregunta": "¿Qué opción no corresponde a una categoría de niveles de almacenamiento? Examen 2025",
        "respuestas": [
          "Almacenamiento secundario.",
          "Almacenamiento terciario.",
          "Almacenamiento digital",
          "Almacenamiento primario"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-006",
        "pregunta": "¿Qué significa que una base de datos tenga redundancia? Examen 2025",
        "respuestas": [
          "Los datos carecen de una estructura organizada.",
          "Los mismos datos se encuentran repetidos en varios sitios.",
          "Los datos tienen un alto riesgo de pérdida.",
          "Los datos se encuentran almacenados en una única ubicación."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-007",
        "pregunta": "¿Cómo se define una entidad débil en el modelo entidad-relación? (Examen 2025)",
        "respuestas": [
          "Una entidad que carece de atributos.",
          "Una entidad que depende de otra entidad para su existencia.",
          "Una entidad que no establece relaciones con otras entidades.",
          "Una entidad que mantiene una relación reflexiva con ella misma."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-008",
        "pregunta": "En el modelo relacional, ¿qué es una vista?",
        "respuestas": [
          "Una representación lógica de datos almacenados en una o más tablas.",
          "Una tabla temporal.",
          "Un atributo en una tabla.",
          "Una restricción de integridad."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-009",
        "pregunta": "¿Cuál de los siguientes tipos de usuarios realiza consultas y obtiene información de la base de datos sin necesidad de conocer su estructura interna?",
        "respuestas": [
          "Programador de aplicaciones",
          "DBA",
          "Usuario final",
          "Administrador de base de datos"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-010",
        "pregunta": "¿Qué es una base de datos?",
        "respuestas": [
          "Un conjunto de datos que no se pueden modificar",
          "Un conjunto de datos desorganizados",
          "Un conjunto de datos que se almacenan en papel",
          "Un conjunto de datos organizados y estructurados"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-011",
        "pregunta": "En el cliente psql, ¿cuáles son los dos tipos de órdenes que se pueden ejecutar?",
        "respuestas": [
          "Órdenes de servidor que terminan en \";\" y órdenes propias de cliente que comienzan con \"\\\".",
          "Órdenes de administración que comienzan con \"\\\" y órdenes SQL que terminan en \";\".",
          "Órdenes SQL que comienzan con \"\\\" y órdenes de cliente que terminan en \";\".",
          "Órdenes SQL que terminan en \";\" y órdenes propias de cliente que comienzan con \"\\\"."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-012",
        "pregunta": "¿Cómo se filtran las filas en una consulta SELECT en SQL? Examen 2025",
        "respuestas": [
          "SELECT",
          "WHERE",
          "FROM",
          "ORDER BY"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-013",
        "pregunta": "¿Cuál es el efecto de la siguiente consulta SQL? DELETE FROM empleados WHERE salario < 30000;",
        "respuestas": [
          "Elimina las filas de la tabla empleados sin aplicar ninguna condición.",
          "Elimina las filas de la tabla empleados donde el salario es mayor o igual a 30,000.",
          "Elimina todas las filas de la tabla empleados.",
          "Elimina las filas de la tabla empleados donde el salario es menor a 30,000."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-014",
        "pregunta": "¿Qué tipo de dato en PostgreSQL se utiliza para almacenar texto de longitud variable? Examen 2025",
        "respuestas": [
          "INTEGER",
          "BOOLEAN",
          "DATE",
          "VARCHAR"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-015",
        "pregunta": "¿Qué herramienta gráfica se usa en PostgreSQL para gestionar bases de datos? Examen 2025",
        "respuestas": [
          "Stack Builder.",
          "SQL Shell",
          "pgAdmin4",
          "Command Line Tools"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-016",
        "pregunta": "¿Quién es responsable de la administración de un SGBD? Examen 2025",
        "respuestas": [
          "DBA (DataBase Administrator)",
          "usuario final.",
          "programador de software",
          "diseñador de interfaces de usuario."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-017",
        "pregunta": "¿Cuál es la cláusula SQL para agrupar registros según el valor de una columna? Examen 2025",
        "respuestas": [
          "ORDER BY",
          "SELECT",
          "GROUP BY",
          "HAVING"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-018",
        "pregunta": "¿Qué hace la siguiente consulta SQL? UPDATE empleados SET salario = salario * 1.05 WHERE departamento = 'Ventas';",
        "respuestas": [
          "Establece un nuevo salario fijo para todos los empleados.",
          "Elimina los registros de empleados en el departamento de 'Ventas'.",
          "Actualiza los salarios de los empleados en el departamento de 'Ventas' incrementándolos en un 5%.",
          "Actualiza todos los salarios en la tabla empleados incrementándolos en un 5%."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-019",
        "pregunta": "¿Qué datos son necesarios para configurar un cliente para la conexión a un servidor PostgreSQL?",
        "respuestas": [
          "Versión del cliente de PostgreSQL",
          "Dirección del servidor remoto, puerto, nombre de la base de datos, usuario y contraseña",
          "Tamaño del disco duro",
          "Nombre del sistema operativo"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-020",
        "pregunta": "¿Qué ley española regula aspectos del comercio electrónico y servicios de la sociedad de la información y puede relacionarse con la protección de datos en línea?",
        "respuestas": [
          "Ley de Vivienda Social",
          "Ley de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI)",
          "Ley de Protección de la Fauna Silvestre",
          "Ley de Turismo Rural"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-021",
        "pregunta": "¿Qué factores son importantes al diseñar un plan de copias de seguridad y restauración para una organización?",
        "respuestas": [
          "Investigación de redes sociales, selección de equipos de fútbol para un torneo interno y elección de videojuegos para el tiempo libre.",
          "Evaluación de las necesidades de la organización, selección de los datos a respaldar, elección del medio de almacenamiento y planificación de pruebas de recuperación.",
          "Determinación de las vacaciones del personal, elección de colores para las paredes de la oficina y selección de películas para eventos de la empresa.",
          "Identificar las cafeterías cercanas, elección del menú del día y selección de música ambiental para la oficina."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-022",
        "pregunta": "¿Cómo se define la confidencialidad en el contexto de los sistemas informáticos? Examen 2025",
        "respuestas": [
          "Protección de datos",
          "Integridad de acceso",
          "Disponibilidad de datos",
          "Control de acceso"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-023",
        "pregunta": "¿Qué estrategia se usa para evitar que una red experimente sobrecarga? Examen 2025",
        "respuestas": [
          "Control de acceso global",
          "Encriptación de datos",
          "Sistemas de balanceo de carga",
          "Sistemas de alimentación ininterrumpida (SAI)"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-024",
        "pregunta": "¿Qué tipo de amenaza se origina debido a un error humano o falta de precaución?",
        "respuestas": [
          "Amenaza accidental",
          "Amenaza deliberada",
          "Amenaza técnica",
          "Amenaza intencionada"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-025",
        "pregunta": "¿Qué tipo de control de acceso gestiona las actividades del usuario después de entrar al sistema? Examen 2025",
        "respuestas": [
          "Control de acceso técnico",
          "Control de acceso global",
          "Control de acceso discrecional",
          "Control de acceso obligatorio"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-026",
        "pregunta": "¿Qué conceptos integran el conocido \"The big three CIA\" en seguridad de la información? Examen 2025",
        "respuestas": [
          "Confidencialidad, Información, Disponibilidad",
          "Confidencialidad, Integridad, Disponibilidad",
          "Confidencialidad, Autenticidad, Acceso",
          "Control, Integridad, Acceso"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-027",
        "pregunta": "¿Qué tipo de integridad impide la inclusión de valores nulos en claves primarias? Examen 2025",
        "respuestas": [
          "Integridad referencial",
          "Integridad semántica",
          "Integridad de entidades",
          "Integridad de datos"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-028",
        "pregunta": "¿Desde qué año está en vigor el Reglamento General de Protección de Datos (RGPD)? Examen 2025",
        "respuestas": [
          "2016",
          "2018",
          "2023",
          "2008"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-029",
        "pregunta": "Que hace el lenguaje de manipulación de datos (DML)",
        "respuestas": [
          "Permite insertar, seleccionar, modificar, eliminar datos en una base de datos (INSERT, SELECT, UPDATE, DELETE)",
          "Desmonta, monitoriza y limpia el disco duro",
          "Es el lenguaje por el que se representan las bases de datos",
          "Sirve para diferenciar varias bases de datos unas de otras"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-030",
        "pregunta": "Qué tipo de dato NO era admitido en SQL (examen 2025)",
        "respuestas": [
          "FLOAT",
          "SMALLINT",
          "INTEGER",
          "BIGSERIAL",
          "DATE",
          "TIMESTAMP",
          "NUMERIC(p, s)"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-031",
        "pregunta": "Cuál era el tipo de dato numérico para un número entero (examen 2025)",
        "respuestas": [
          "INTEGER",
          "REAL y DOUBLE PRECISION",
          "BIGINT",
          "TEXT"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-032",
        "pregunta": "Que hace el UPDATE examen 2025",
        "respuestas": [
          "Modificar registros en una tabla de la base de datos",
          "Esta sentencia es útil para borrar filas",
          "Asegura que la operación se ha realizado o no y ante un fallo del sistema no puede quedar a medias",
          "Garantiza que solo se inicia lo que se puede acabar."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-033",
        "pregunta": "Que ejecuta una instrucción hasta que salga de su condición (examen 2025)",
        "respuestas": [
          "WHILE",
          "FOR",
          "SUBSTR",
          "MOD"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-034",
        "pregunta": "¿Qué garantiza la integridad en una base de datos? Examen 2025",
        "respuestas": [
          "Los datos almacenados son veraces y fiables//los datos no están alterados",
          "Los datos almacenados son temporales",
          "Los datos almacenados son replicables.",
          "Los datos almacenados son modificables."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-035",
        "pregunta": "Qué es el principio de confidencialidad, examen 2025",
        "respuestas": [
          "Asegura que solo podrán acceder a la información las personas con los permisos requeridos",
          "Asegura que solo podrán acceder a la información las personas sin permisos requeridos",
          "Asegura que los datos puede ser leídos por cualquier persona de la empresa",
          "Asegura que todas las bases de datos pueden contener cualquier tipo de información"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-036",
        "pregunta": "Qué tipo de amenaza es accidental. Examen 2025",
        "respuestas": [
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por alguna falta de precaución, por algún error humano involuntario o por algún fallo técnico",
          "Pueden tener consecuencias dramáticas pues los responsables de estas acostumbran a ser expertos en tecnología que, además, llevan a cabo sus acciones de forma malintencionada",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por algún corte la red debido a una tormenta",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por algún ladrón de datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-037",
        "pregunta": "Cuál es la normativa actual sobre protección de datos EXAMEN 2025",
        "respuestas": [
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 25 de mayo de 2018.",
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 7 de mayo de 2019.",
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 9 de mayo de 2018.",
          "Reglamento General de Proyección de Datos (RGPD), en vigor desde el 25 de mayo de 2018."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-038",
        "pregunta": "Que son las entidades",
        "respuestas": [
          "son los elementos básicos del modelo entidad-relación",
          "son los elementos básicos del modelo entidad-control",
          "son los elementos superiores del modelo entidad-relación",
          "son los elementos básicos del modelo mentor-relación"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-039",
        "pregunta": "Que son las amenazas intencionadas examen 2025",
        "respuestas": [
          "Cuando de manera deliberada se busca el acceso a datos de terceros con el objetivo de hacer un uso malintencionado de ellos",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por alguna falta de precaución, por algún error humano involuntario o por algún fallo técnico",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por un corte de servicio, por una tormenta",
          "Cuando de manera deliberada se busca el acceso a datos de terceros con el objetivo de hacer un uso de ellos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-040",
        "pregunta": "¿Qué es la desnormalización en las bases de datos?: (examen 2025)",
        "respuestas": [
          "Un proceso para agregar redundancias y anomalias en una base de datos.",
          "Un proceso para crear tablas adicionales en una base de datos",
          "Un proceso para eliminar tablas en una base de datos.",
          "Un proceso para eliminar redundancias y anomalías en una base de datos."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-041",
        "pregunta": "Que sentencia específica una columna en una sentencia UPDATE",
        "respuestas": [
          "SET",
          "SELECT",
          "FLOAT",
          "BIGINT"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-042",
        "pregunta": "Que es el almacenamiento terciario",
        "respuestas": [
          "Es un sistema en el que un robot industrial (brazo robótico), monta (conecta) un medio de almacenamiento masivo fuera de línea (discos ópticos, memorias flash, unidades USB entre otros).",
          "Es un sistema en el que un robot industrial (brazo robótico), desmonta (desconecta) un medio de almacenamiento masivo fuera de línea (discos ópticos, memorias flash, unidades USB entre otros).",
          "Tienen más capacidad y es más asequible, pero al mismo tiempo es más lento que los primeros",
          "Está conectado al procesador, es más rápido acceder a él. Ejemplo: RAM y caché"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-043",
        "pregunta": "Que es seguridad",
        "respuestas": [
          "Son estrategias que hay que seguir para evitar perder los datos, sea cual sea el ataque que puedan recibir o la situación a la que puedan verse afectadas",
          "Es la acción de evitar una desgracia con un objeto, persona, animal o cosa",
          "En informática solo sirve para no tener virus en el sistema",
          "Ninguna es correcta"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-044",
        "pregunta": "Sentencia para actualizar una tabla/registro",
        "respuestas": [
          "UPDATE",
          "SET",
          "CLEAR",
          "DELETE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-045",
        "pregunta": "Que es el acceso discrecional",
        "respuestas": [
          "Los usuarios acceden con una identificación que les permite gestionar solo algunos datos y llevar a cabo ciertas operaciones",
          "Pasa por la creación de usuarios que se han de autentificar cada vez que quieren entrar al sistema",
          "Es más avanzado y utiliza un sistema de seguridad multinivel, que da a cada usuario y objeto un nivel de seguridad"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-046",
        "pregunta": "Que es el acceso obligado",
        "respuestas": [
          "Es más avanzado y utiliza un sistema de seguridad multinivel, que da a cada usuario y objeto un nivel de seguridad",
          "Los usuarios acceden con una identificación que les permite gestionar solo algunos datos y llevar a cabo ciertas operaciones",
          "Pasa por la creación de usuarios que se han de autentificar cada vez que quieren entrar al sistema"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-047",
        "pregunta": "Cual es la cláusula que especifica de donde queremos sacar la información",
        "respuestas": [
          "FROM",
          "HBO",
          "SET",
          "UPDATE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-048",
        "pregunta": "Cuál es la normativa actual sobre protección de datos",
        "respuestas": [
          "Reglamento 2016/679 del parlamento europeo",
          "Reglamento 2018/679 del parlamento europeo",
          "Reglamento 2016/677 del parlamento europeo",
          "Reglamento 2016/679 del parlamento español"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-049",
        "pregunta": "¿Cuál es el propósito de la restricción UNIQUE en una base de datos?: Examen 2025",
        "respuestas": [
          "Garantizar que los valores en una columna sean únicos.",
          "Definir una lista de valores permitidos en una columna.",
          "Establecer la clave primaria de una tabla.",
          "Mejorar el rendimiento de las consultas."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-050",
        "pregunta": "Que es una entidad débil (examen 2025)",
        "respuestas": [
          "Está condicionada a la existencia de otra, con la que está relacionada",
          "Cuando el grado de una relación es de 1",
          "Cuando el grado de una relación es de 4",
          "Cantidad de veces que las entidades de una relación intervienen en ellas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-051",
        "pregunta": "Qué hace order by (examen 2025)",
        "respuestas": [
          "Ordena los resultados de una consulta en función de una o varias columnas",
          "Ordena los resultados de una consulta solo en una columna",
          "Describe los resultados de una consulta en función de una o varias columnas",
          "Se utiliza para filtrar el valor de un campo que se encuentra en un rango de valores"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-052",
        "pregunta": "Qué es la disponibilidad",
        "respuestas": [
          "Los datos deben ser accesibles y los servicios estar operativos aun cuando se produzca algún tipo de problema",
          "Los datos no deben ser accesibles y los servicios no deben estar operativos",
          "La integridad exige la garantía de que los datos no han sido alterados y ofrece la seguridad de que, una vez gestionados ofrecerán ese estado de integridad y de consistencia",
          "garantiza que el acceso a los datos y a las comunicaciones está protegido ante personas no autorizadas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-053",
        "pregunta": "Que son las relaciones reflexivas (examen 2025)",
        "respuestas": [
          "Son de grado 1, es decir, únicamente participa en la relación una entidad",
          "Son de grado 2, es decir, participa en mas de una relación",
          "Cuando la existencia de una entidad está condicionada a la existencia de otra",
          "Cantidad de veces que las entidades de una relación intervienen en ellas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-054",
        "pregunta": "Cantidad de veces que las entidades de una relación intervienen en ellas",
        "respuestas": [
          "Cardinalidad",
          "Clave Foránea",
          "Primera forma normal",
          "Modelo relacional"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-055",
        "pregunta": "Que hacer para que la red no colapse",
        "respuestas": [
          "Implementar sistemas de balanceo de carga",
          "Implementar un SAI",
          "Implementar un RAID",
          "Implementar sistemas de balanceo de redundancia"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-056",
        "pregunta": "Que es la integridad referencial. examen 2025",
        "respuestas": [
          "Concordancia entre clave foránea y primaria",
          "Valida las reglas de negocio del modelo relacional",
          "Garantiza que el acceso a los datos y a las comunicaciones está protegido ante personas no autorizadas",
          "Ejecuta la consulta y llena el cursor con las filas del resultado"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-057",
        "pregunta": "Que se hace para evitar problemas de suministro: examen 2025",
        "respuestas": [
          "SAI",
          "RAID",
          "SAY",
          "SAID"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-058",
        "pregunta": "¿Qué es un fichero? Examen 2025",
        "respuestas": [
          "Es la de secuencia de bytes almacenados en un dispositivo",
          "Es la de secuencia de megabytes almacenados en un dispositivo",
          "Es la de secuencia de terabytes almacenados en un dispositivo",
          "Es la de secuencia de bytes almacenados en una base de datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-059",
        "pregunta": "¿Qué acceso controla los movimientos del usuario después que ha ingresado?",
        "respuestas": [
          "Acceso global",
          "Acceso restringido",
          "Acceso biometrico",
          "Acceso real"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-060",
        "pregunta": "Que hace COMMIT (examen 2025)",
        "respuestas": [
          "Guarda permanentemente los cambios realizados en la base de datos",
          "Guarda muy poco tiempo los cambios realizados en la base de datos",
          "Guarda permanentemente los cambios en los RAID",
          "Guarda permanentemente los cambios en los centros de respaldo"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-061",
        "pregunta": "Que condición tiene un SGBD",
        "respuestas": [
          "Debe ser capaz de gestionar grandes volúmenes de datos, garantizar la seguridad y permitir consultas eficientes",
          "Debe ser capaz de gestionar grandes volúmenes de datos, porque es lo que necesita un servidor para funcionar",
          "Con que pueda gestionar la mitad de los datos de una empresa puede servir",
          "Ninguna es correcta"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-062",
        "pregunta": "Qué es la cardinalidad EXAMEN 2025 en revisión",
        "respuestas": [
          "cantidad de veces q interviene en la relación",
          "El número de filas que tiene la tabla",
          "cuantas entidades participan en cada relacion",
          "número de atributos que ...."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-063",
        "pregunta": "En las funciones de acceso a la BD, para nombrar los parámetros se tiene en cuenta la siguiente convención",
        "respuestas": [
          "p_",
          "param_",
          "v_",
          "Ninguna"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-064",
        "pregunta": "En las funciones de acceso a la BD, para nombrar las variables locales se tiene en cuenta la siguiente convención",
        "respuestas": [
          "_p",
          "param_",
          "v_",
          "Ninguna"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-065",
        "pregunta": "¿Qué es una clave foránea en el modelo relacional? Examen 2025",
        "respuestas": [
          "Un atributo que no puede ser nulo.",
          "Un atributo que hace referencia a la clave primaria de otra tabla",
          "Un atributo que puede tener varios valores para una entidad",
          "Un atributo que identifica de manera única a una entidad"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-066",
        "pregunta": "¿Qué son los datos consolidados en el contexto de bases de datos?: examen 2025",
        "respuestas": [
          "Datos que se almacenan temporalmente.",
          "Resultado del proceso de reunir las entidades y los atributos en un almacen de datos",
          "Datos que se almacenan en formato binario.",
          "Datos que se replican en diferentes sitios."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-067",
        "pregunta": "¿Qué es un atributo compuesto en el modelo entidad-relación?: examen 2025",
        "respuestas": [
          "Un atributo que puede ser dividido en partes más pequeñas.",
          "Un atributo que tiene una relación reflexiva consigo mismo.",
          "Un atributo que no tiene relación con otras entidades.",
          "Un atributo que no puede ser dividido en partes más pequeñas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-068",
        "pregunta": "¿Qué se obtiene en la fase 3 del diseño lógico de una base de datos?: examen 2025",
        "respuestas": [
          "El modelo jerárquico.",
          "El modelo de red.",
          "El modelo entidad-relación.",
          "El modelo relacional."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-069",
        "pregunta": "Un modelo relacional se encuentra en primera forma normal si... examen 2025",
        "respuestas": [
          "existe algun atributo compuesto",
          "No existe ningún atributo con más de un valor",
          "No existe ningún atributo nulo",
          "Existe algún atributo con mas de un valor."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-070",
        "pregunta": "Qué NO ocurre en las bases de datos en relación con los metadatos? Examen 2025",
        "respuestas": [
          "Los datos se encuentran autodocumentados",
          "Los datos se almacenan en ficheros separados de su descripción",
          "Cualquier cambio en la documentación se refleja en el sistema.",
          "La documentación completa se almacena junto con los datos"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-071",
        "pregunta": "¿En qué arquitectura están basados los SGBD?: examen 2025",
        "respuestas": [
          "Distribuida",
          "P2P",
          "Monolítica",
          "Cliente-servidor"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-martiruli-072",
        "pregunta": "¿Cuál es el propósito de la cláusula INNER JOIN en SQL? Examen 2025",
        "respuestas": [
          "Ordenar filas en función de una columna.",
          "Filtrar filas en una consulta SELECT.",
          "Combinar datos de dos o más tablas en una consulta.",
          "Agrupar filas en función de una columna."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-073",
        "pregunta": "¿Qué es un SGBD?: examen 2025",
        "respuestas": [
          "Una base de datos relacional",
          "Una herramienta informática que administra y gestiona la información en bases de datos.",
          "Una herramienta de programación.",
          "Un tipo de archivo de base de datos."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-074",
        "pregunta": "Para que sirve CREATE TABLE en SQL? Examen 2025 (no así formulada)",
        "respuestas": [
          "Se usa para crear una tabla (define un nombre, sus columnas y sus nombres y los tipos de datos que contendrán)",
          "Se usa para modificar una tabla",
          "Se usa para mover una tabla",
          "Se usa para eliminar una tabla"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-075",
        "pregunta": "Que quiere decir cuando un modelo relación se encuentra en primera forma normal? (1FN) examen 2025",
        "respuestas": [
          "Si no existe ningún atributo con más de un valor",
          "Existen un atributo con más de un valor",
          "Existen muchos atributos con más de un valor"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-076",
        "pregunta": "Qué es clave ajena? Examen 2025",
        "respuestas": [
          "En base de datos relacionales, se usa para relacionar dos tablas",
          "En base de datos relacionales, se usa para relacionar dos cadenas de números",
          "En base de datos relacionales, se usa para relacionar dos claves",
          "En base de datos relacionales, se usa para relacionar dos tablas numéricas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-077",
        "pregunta": "Qué significa NO_DATA_FOUND? Examen 2025",
        "respuestas": [
          "No se encuentran datos, porque no hay filas que cumplan con un criterio dado o porque no es correcto",
          "No se encuentran datos, aunque haya filas que cumplan con un criterio dado o porque no es correcto",
          "No se encuentran datos, aunque haya filas que cumplan con un criterio dado o es correcto"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-078",
        "pregunta": "El operador que se usa para dar valor a una variable local es: examen 2025",
        "respuestas": [
          ";=",
          ".=",
          ":=",
          ";"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-079",
        "pregunta": "Sólo participa una entidad y se relaciona consigo misma. Examen 2025",
        "respuestas": [
          "Entidad reflexiva",
          "Entidad compuesta",
          "Entidad fiel",
          "Entidad simple"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-080",
        "pregunta": "Cómo se representan las relaciones entre dos entidades examen 2025",
        "respuestas": [
          "Rombos",
          "Rectángulos",
          "Círculos",
          "Líneas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-081",
        "pregunta": "Que cláusula se usa para comparar los resultados de dos consultas y devolver las filas que están presentes en el primer conjunto de resultados, pero no en el segundo",
        "respuestas": [
          "EXCEPT",
          "VARCHAR",
          "BIGINT",
          "FTP"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-082",
        "pregunta": "Para que sirve Rollback en bbdd Examen 2025",
        "respuestas": [
          "Para revertir los cambios de transacción",
          "Volver al inicio del trabajo",
          "Cambiar los datos",
          "Realizar cambios en una tabla"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-083",
        "pregunta": "Que son los datos consolidados en el contexto de bases de datos? Examen 2025",
        "respuestas": [
          "Resultado del proceso de reunir las entidades y los atributos en un almacén de datos",
          "Resultado del proceso de reunir las tablas y los atributos en un almacén de datos",
          "Resultado del proceso de reunir las entidades y los recursos en un almacén de datos",
          "Resultado del proceso de reunir las datos y los atributos en un almacén de datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-084",
        "pregunta": "Qué es un atributo multivaluado?",
        "respuestas": [
          "Puede registrar más de un valor en él",
          "Es como un atributo compuesto",
          "Es como un atributo simple",
          "Puede registrar solo un valor en él"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-085",
        "pregunta": "Cómo se representa el modelo orientado a objetos?",
        "respuestas": [
          "Por objetos que contienen variables y métodos y su manipulación es por mensajes",
          "En la lista de instrucciones de PSQL necesita ejecutar",
          "Se recopilan los mismos datos en distintos sitios"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-086",
        "pregunta": "Para que se usa DISTINTC",
        "respuestas": [
          "Para evitar filas duplicadas, filtrándolas",
          "Para ordenar resultados",
          "Para realizar operaciones matemáticas",
          "Para contar las filas"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-087",
        "pregunta": "Que hace el lenguaje de control de datos (DCL)",
        "respuestas": [
          "Se usa para el control (GRANT, REVOKE, COMMIT, ROLLBACK)",
          "Se usa para modificar, eliminar, cambiar los datos",
          "Se usa para aumentar la seguridad",
          "Se usa para eliminar los datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-088",
        "pregunta": "Qué es un plan de ejecución?",
        "respuestas": [
          "Es la lista de instrucciones que PSQL necesita ejecutar, una tras otra, para llevar a cabo una consulta",
          "Es la organización de los datos en una tabla en PSQL",
          "Es la lista de instrucciones que PSQL necesita comprobar"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-089",
        "pregunta": "Cuál es la fase 1 de la creación de la base de datos?",
        "respuestas": [
          "Recopilación de requisitos",
          "Modelo relacional",
          "Diseño logico",
          "Diseño físico"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-090",
        "pregunta": "Que hace el lenguaje de definicion de datos (DDL)",
        "respuestas": [
          "Se usa para el control (GRANT, REVOKE, COMMIT, ROLLBACK)",
          "Permite insertar, seleccionar, modificar, eliminar datos en una base de datos (INSERT, SELECT, UPDATE, DELETE)",
          "Permite crear, modificar, eliminar objetos (CREATE, ALTER y DROP)",
          "Se usa para actualizar una tabla"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-091",
        "pregunta": "El principio de confidencialidad cuenta con 3 controles",
        "respuestas": [
          "Acceso global, Acceso discrecional y Acceso obligado",
          "Acceso abierto, Acceso discrecional y Acceso obligado",
          "Acceso global, Acceso discrecional y Acceso restringido",
          "Acceso global, Acceso discrecional y Acceso híbrido"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-092",
        "pregunta": "Que hace el objeto SEQUENCE?",
        "respuestas": [
          "Se usa para generar automáticamente números secuenciales",
          "Se usa para generar automáticamente números aleatorios",
          "Se usa para generar automáticamente números primos",
          "Se usa para generar automáticamente números pares e impares"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-093",
        "pregunta": "¿Que derecho protege a los ciudadanos para asegurar que sus datos no están siendo utilizados? (Examen 2025)",
        "respuestas": [
          "Derecho de oposición",
          "Derecho de limitación",
          "Derecho de acceso",
          "Derecho de eliminación"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-martiruli-094",
        "pregunta": "Qué es una restricción semántica? Examen 2025",
        "respuestas": [
          "Asegura que los datos de la BD tiene una coherencia dentro del dominio del sistema, como por ejemplo que su valor no pueda ser menor que 0",
          "Asegura que los datos de la BD tiene una relacion dentro del dominio del sistema",
          "Asegura que los datos de la BD tiene una disponibilidad dentro del dominio del sistema",
          "Asegura que los datos de la BD tiene una red local dentro del dominio del sistema"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-martiruli-095",
        "pregunta": "Con que instrucción se hace el filtro de filas en UPDATE? Examen 2025",
        "respuestas": [
          "SET",
          "WHERE",
          "BIGNIT",
          "INTEGER"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-martiruli-096",
        "pregunta": "Como que insertar registros? (Examen 2025)",
        "respuestas": [
          "INSERT",
          "BIGINT",
          "FROM",
          "SET"
        ],
        "correcta": 0
      }
    ]
  };

  const datos = window.ASIR_DATA;
  datos.tests.push(test);
  const entrada = datos.enlacesDaypo.find((enlace) => enlace.url === test.fuente.url);
  if (entrada) entrada.importado = true;
})();
