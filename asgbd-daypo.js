(function () {
  window.ASIR_DATA.tests.push({
    id: "asgbd-daypo-9",
    asignaturaId: "asgbd",
    titulo: "Administración de SGBD · Examen ILERNA",
    descripcion: "Importación completa y revisada del test de Daypo. Las respuestas se han contrastado con el manual actualizado de ILERNA.",
    fuente: {
      nombre: "Daypo · ka-el",
      url: "https://www.daypo.com/administracion-sistemas-gestores-bases-datos-9.html"
    },
    actualizado: "18 noviembre 2026",
    preguntas: [
      { id: "asgbd-d9-001", pregunta: "Según la arquitectura ANSI/SPARC, ¿en qué nivel se define el almacenamiento físico de la información?", respuestas: ["Interno","Conceptual","Externo","Estructural"], correcta: 0,
        explicacion: "El nivel interno describe cómo se guardan físicamente los datos, incluidos archivos, índices y estructuras de almacenamiento. El nivel conceptual describe la base de datos en conjunto.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":16}
      },
      { id: "asgbd-d9-002", pregunta: "¿Cuál es la función principal del lenguaje SQL?", respuestas: ["Extraer, organizar y gestionar información de una base de datos estructurada","Cifrar automáticamente todos los datos","Comunicar SGBD mediante un protocolo de red","Crear y manipular exclusivamente documentos JSON"], correcta: 0,
        explicacion: "SQL permite definir la estructura de una base de datos, consultar y modificar sus filas y controlar privilegios.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":25}
      },
      { id: "asgbd-d9-003", pregunta: "¿Qué operadores de SQL permiten evaluar condiciones como igualdad o mayor que?", respuestas: ["Operadores de comparación","Operadores de asignación","Operadores lógicos","Operadores aritméticos"], correcta: 0,
        explicacion: "Los operadores como =, > y < comparan valores. AND y OR combinan los resultados de varias condiciones.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":26}
      },
      { id: "asgbd-d9-004", pregunta: "¿Qué es el DDL en un SGBD?", respuestas: ["El lenguaje que permite definir los objetos de la base de datos","El lenguaje que permite consultar y editar los datos","El diccionario de datos","Un catálogo de sistema estándar"], correcta: 0,
        explicacion: "DDL define objetos como tablas y vistas. CREATE, ALTER y DROP crean, modifican y eliminan estructuras.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":19}
      },
      { id: "asgbd-d9-005", pregunta: "¿Cuál es la diferencia principal entre una constante y una variable?", respuestas: ["La constante almacena datos y la variable solo realiza cálculos","Las constantes no pueden usarse en consultas","La variable puede cambiar de valor y la constante permanece inalterada","No existe ninguna diferencia"], correcta: 2,
        explicacion: "Una variable puede recibir otro valor en el transcurso de un programa. Una constante representa un valor fijo.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":26}
      },
      { id: "asgbd-d9-006", pregunta: "¿Qué usuario se encarga de instalar, configurar y mantener un SGBD?", respuestas: ["El administrador de bases de datos","El desarrollador de aplicaciones","El programador","El diseñador gráfico"], correcta: 0,
        explicacion: "El DBA instala y configura el gestor y se ocupa de tareas como gestionar permisos, copias de seguridad y rendimiento.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":24}
      },
      { id: "asgbd-d9-007", pregunta: "¿Qué hace la sentencia REVOKE?", respuestas: ["Retira privilegios o roles","Concede privilegios o roles","Crea un usuario","Modifica la estructura de una tabla"], correcta: 0,
        explicacion: "REVOKE retira los privilegios o roles especificados. Un usuario aún puede tener el mismo privilegio por otra vía, como otro rol.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"70–72"}
      },
      { id: "asgbd-d9-008", pregunta: "¿Qué sentencia se utiliza para conceder permisos o roles?", respuestas: ["GRANT","REVOKE","SELECT","UPDATE"], correcta: 0,
        explicacion: "GRANT asigna los privilegios o roles indicados a la cuenta correspondiente. REVOKE hace la operación inversa.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"68–72"}
      },
      { id: "asgbd-d9-009", pregunta: "¿Qué ocurre si falla un disco de un RAID 1?", respuestas: ["El conjunto funciona en modo degradado sin pérdida de datos","Se pierden inmediatamente todos los datos","El conjunto queda obligatoriamente en solo lectura","El sistema no puede seguir funcionando"], correcta: 0,
        explicacion: "RAID 1 escribe una copia de los datos en cada disco del espejo. Si falla uno y queda otro operativo, el conjunto sigue disponible con la redundancia reducida.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":133}
      },
      { id: "asgbd-d9-010", pregunta: "Al migrar con MySQL Workbench y elegir conservar los esquemas existentes del destino, ¿qué sucede con sus objetos?", respuestas: ["Se mantienen y no se recrean ni actualizan","Se eliminan automáticamente","Solo se recrean los marcados como obsoletos","Se actualizan siempre con los datos migrados"], correcta: 0,
        explicacion: "Si se conservan los esquemas de destino, la migración respeta las definiciones de los objetos que ya existen. La transferencia de datos se configura por separado.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":199}
      },
      { id: "asgbd-d9-011", pregunta: "¿Cuál es el propósito principal de LOAD DATA en MySQL?", respuestas: ["Importar datos desde un archivo de texto delimitado","Eliminar registros duplicados","Realizar una copia de seguridad","Exportar datos de una tabla"], correcta: 0,
        explicacion: "LOAD DATA lee filas desde un archivo de texto. Sus opciones permiten indicar el separador entre campos, el fin de las líneas y las columnas de destino.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":191}
      },
      { id: "asgbd-d9-012", pregunta: "¿Qué comando detiene la replicación en versiones actuales de MySQL?", respuestas: ["PAUSE REPLICATION","STOP REPLICA","HALT REPLICATION","END REPLICATION"], correcta: 1,
        explicacion: "STOP REPLICA detiene los hilos de replicación de la réplica. La configuración de origen queda disponible para volver a iniciarlos.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":154}
      },
      { id: "asgbd-d9-013", pregunta: "Según la clasificación del temario, ¿qué elemento se describe aparte de las cláusulas, expresiones y consultas de SQL?", respuestas: ["Consultas","Expresiones","Cláusulas","Variables locales"], correcta: 3,
        explicacion: "Una sentencia SQL se compone de cláusulas y expresiones según su tipo. Las variables locales son elementos de bloques y rutinas almacenadas.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"25–26"}
      },
      { id: "asgbd-d9-014", pregunta: "¿Qué momento de activación corresponde a un trigger ejecutado después de modificar una fila?", respuestas: ["BEFORE","DURING","INSTEAD OF","AFTER"], correcta: 3,
        explicacion: "AFTER ejecuta el disparador después de la operación sobre la fila. BEFORE lo ejecuta antes.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"109–110"}
      },
      { id: "asgbd-d9-015", pregunta: "¿Cuál es la función del registro de consultas lentas de MySQL?", respuestas: ["Registrar consultas que superan un tiempo determinado","Registrar únicamente inserciones","Registrar errores de arranque","Registrar todas las consultas de lectura"], correcta: 0,
        explicacion: "El registro lento ayuda a detectar consultas costosas. Su umbral de tiempo se configura con long_query_time.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":54}
      },
      { id: "asgbd-d9-016", pregunta: "Según el temario, ¿qué enfoque de ejecución envía los fragmentos de datos al sitio que lanza la consulta?", respuestas: ["Envío híbrido","Envío de los datos","Envío de la operación","Ninguno"], correcta: 1,
        explicacion: "Con el envío de datos, los fragmentos se trasladan al sitio que ejecutará la operación. El coste de mover datos y la capacidad de cada nodo influyen en la elección.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":163}
      },
      { id: "asgbd-d9-017", pregunta: "¿Cuál es el propósito principal de fragmentar horizontalmente una base de datos?", respuestas: ["Mejorar únicamente la replicación","Distribuir filas entre varios nodos para mejorar la escalabilidad","Agrupar todos los datos en un solo nodo","Cifrar los datos"], correcta: 1,
        explicacion: "La fragmentación horizontal reparte grupos de filas conservando la misma estructura de columnas. La vertical reparte columnas.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"156–157"}
      },
      { id: "asgbd-d9-018", pregunta: "¿Qué factor puede tener mayor impacto en el rendimiento de una base de datos?", respuestas: ["La marca de la memoria RAM","El tamaño del archivo de registro","El diseño de las tablas y los tipos de datos","El fondo de escritorio del servidor"], correcta: 2,
        explicacion: "La elección de tipos y el diseño de las tablas afectan al espacio, al coste de los índices y a la cantidad de datos que debe leer una consulta.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"26, 123"}
      },
      { id: "asgbd-d9-019", pregunta: "¿Qué modificador de LOAD DATA reemplaza las filas duplicadas en la tabla de destino?", respuestas: ["INSERT","REPLACE","UPDATE","IGNORE"], correcta: 1,
        explicacion: "REPLACE sustituye una fila existente cuando la nueva entra en conflicto con una clave primaria o única. IGNORE omite las filas duplicadas.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"191–192"}
      },
      { id: "asgbd-d9-020", pregunta: "¿Qué comando inicia la replicación en versiones actuales de MySQL?", respuestas: ["INITIATE REPLICATION","BEGIN REPLICATION","START REPLICA","OPEN REPLICATION"], correcta: 2,
        explicacion: "START REPLICA inicia los hilos de una réplica ya configurada para recibir y aplicar los cambios del origen.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":154}
      },
      { id: "asgbd-d9-021", pregunta: "Si el registro general de MySQL está activado con salida FILE, ¿dónde se guarda el archivo predeterminado?", respuestas: ["En una tabla del sistema","En un archivo dentro del directorio de datos","En el registro de errores","En el registro binario"], correcta: 1,
        explicacion: "Cuando el registro general está activado y la salida elegida es FILE, MySQL lo escribe de forma predeterminada en el directorio de datos. El registro general se puede configurar para usar una tabla.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":54}
      },
      { id: "asgbd-d9-022", pregunta: "¿Qué comando se utiliza para optimizar y desfragmentar una tabla en MySQL?", respuestas: ["REORDER TABLE","DESCRIBE TABLE","OPTIMIZE TABLE","ANALYZE TABLE"], correcta: 2,
        explicacion: "OPTIMIZE TABLE reorganiza el almacenamiento de tablas compatibles y puede recuperar espacio. El comportamiento depende del motor.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":134}
      },
      { id: "asgbd-d9-023", pregunta: "¿Qué tipo de operadores se emplea para comparar valores con =, > o <?", respuestas: ["Aritméticos","De asignación","Lógicos","De comparación"], correcta: 3,
        explicacion: "Los operadores de comparación evalúan relaciones entre valores, por ejemplo si una cantidad es mayor que otra o si dos identificadores coinciden.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":26}
      },
      { id: "asgbd-d9-024", pregunta: "¿Qué recurso de hardware es especialmente importante en un clúster NDB?", respuestas: ["El color de la caja","El tamaño del monitor","El número de puertos USB","La memoria RAM"], correcta: 3,
        explicacion: "En un clúster NDB los nodos de datos necesitan RAM suficiente para las estructuras que se mantienen en memoria, además del espacio en disco necesario.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"159–160"}
      },
      { id: "asgbd-d9-025", pregunta: "¿Para qué se utiliza CREATE TRIGGER?", respuestas: ["Para definir una acción automática ante un evento de una tabla","Para repetir una consulta en un bucle","Para insertar siempre varios registros","Para crear una vista"], correcta: 0,
        explicacion: "CREATE TRIGGER vincula un bloque a un evento INSERT, UPDATE o DELETE de una tabla. MySQL lo ejecuta automáticamente por cada fila afectada.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"109–110"}
      },
      { id: "asgbd-d9-026", pregunta: "¿Cuál es la función de CREATE PROCEDURE?", respuestas: ["Definir un bloque de código almacenado que puede ejecutarse cuando se necesite","Configurar permisos","Crear un índice","Crear una tabla"], correcta: 0,
        explicacion: "CREATE PROCEDURE guarda una rutina con nombre y parámetros. Luego se ejecuta con CALL y puede recibir valores o devolverlos mediante parámetros OUT.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":104}
      },
      { id: "asgbd-d9-027", pregunta: "¿Qué es DDL (Data Definition Language)?", respuestas: ["El lenguaje para crear, modificar y eliminar estructuras de una base de datos","Un protocolo de transferencia","Un conjunto de órdenes para modificar filas","Un lenguaje exclusivo de consultas"], correcta: 0,
        explicacion: "DDL se ocupa de las estructuras. Añadir una columna con ALTER TABLE es DDL. Cambiar los valores de sus filas con UPDATE es DML.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":19}
      },
      { id: "asgbd-d9-028", pregunta: "¿Qué tipo de sentencia permite consultar el estado del servidor y variables de sistema en MySQL?", respuestas: ["SHOW","SELECT","DESCRIBE","UPDATE"], correcta: 0,
        explicacion: "SHOW STATUS consulta indicadores de actividad, como las conexiones. SHOW VARIABLES consulta parámetros de configuración.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"117–118"}
      },
      { id: "asgbd-d9-029", pregunta: "¿Qué sentencia crea un disparador en MySQL?", respuestas: ["CREATE TRIGGER","CREATE EVENT","CREATE TABLE","CREATE PROCEDURE"], correcta: 0,
        explicacion: "La orden CREATE TRIGGER especifica el momento, el evento, la tabla y el bloque que se activará.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"109–110"}
      },
      { id: "asgbd-d9-030", pregunta: "¿Qué orden se usa para iniciar una réplica ya configurada en MySQL?", respuestas: ["START REPLICA","BEGIN","RUN","INIT"], correcta: 0,
        explicacion: "START REPLICA reanuda la recepción y aplicación de cambios en una réplica cuyo origen ya está configurado.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":154}
      },
      { id: "asgbd-d9-031", pregunta: "¿Por qué se fragmenta horizontalmente una base de datos?", respuestas: ["Para mejorar el rendimiento y la escalabilidad","Para asegurar por sí sola la integridad referencial","Para normalizar automáticamente las tablas","Para reducir índices de texto completo"], correcta: 0,
        explicacion: "Al dividir la tabla en filas por un criterio como la región, una consulta local puede procesar solo las filas pertinentes y la carga se reparte entre nodos.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"156–157"}
      },
      { id: "asgbd-d9-032", pregunta: "¿Qué sentencia crea un procedimiento almacenado en MySQL?", respuestas: ["CREATE PROCEDURE","CREATE TRIGGER","CREATE FUNCTION","CREATE EVENT"], correcta: 0,
        explicacion: "CREATE PROCEDURE define un procedimiento almacenado. CREATE FUNCTION define una función y CREATE TRIGGER un disparador.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":104}
      },
      { id: "asgbd-d9-033", pregunta: "¿Cuál es una ventaja de replicar datos en un SGBDD?", respuestas: ["Puede simplificar consultas, descongestionar la red y mejorar los tiempos de respuesta","Elimina la necesidad de almacenamiento adicional","Evita cualquier conflicto de actualización","Reduce siempre la complejidad del sistema"], correcta: 0,
        explicacion: "Una réplica permite atender ciertas consultas desde una copia más próxima o mediante otro servidor. A cambio, mantener las copias sincronizadas requiere recursos.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":150}
      },
      { id: "asgbd-d9-034", pregunta: "¿Qué SGBD se describe en el temario como objeto-relacional, extensible y compatible con numerosos lenguajes?", respuestas: ["PostgreSQL","MariaDB","SQLite","Microsoft Access"], correcta: 0,
        explicacion: "El manual destaca PostgreSQL como gestor objeto-relacional que ofrece extensibilidad y compatibilidad con múltiples lenguajes y herramientas.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":31}
      },
      { id: "asgbd-d9-035", pregunta: "¿Qué técnica de replicación resulta adecuada para datos que cambian con mucha frecuencia?", respuestas: ["Replicación transaccional","Replicación de instantáneas","Ninguna","Copia manual semanal"], correcta: 0,
        explicacion: "La replicación transaccional parte de una copia inicial y propaga después los cambios de las transacciones. Es útil cuando se necesita que la réplica mantenga datos recientes.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":151}
      },
      { id: "asgbd-d9-036", pregunta: "¿Qué producto de Oracle para supervisar MySQL y configurar alertas se describe en el manual?", respuestas: ["MySQL Enterprise Monitor","MySQL Shell","MySQL Router","MySQL Installer"], correcta: 0,
        explicacion: "MySQL Enterprise Monitor es el producto de monitorización que describe el manual. Sirve para supervisar métricas y definir alertas.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":122}
      },
      { id: "asgbd-d9-037", pregunta: "¿Cuál no es una tarea principal del DBA en la gestión de usuarios y permisos?", respuestas: ["Revisar la seguridad física del hardware del servidor","Conceder los permisos adecuados","Aplicar políticas de contraseñas","Mantener las cuentas con acceso al sistema"], correcta: 0,
        explicacion: "La gestión lógica de cuentas incluye dar de alta usuarios, asignar privilegios y revisar sus accesos. La seguridad física de los equipos pertenece a otro ámbito de trabajo.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"202–204"}
      },
      { id: "asgbd-d9-038", pregunta: "¿Qué afirmación sobre funciones y procedimientos almacenados de MySQL es correcta?", respuestas: ["Una función almacenada puede usarse en SELECT y un procedimiento se ejecuta con CALL.","Las funciones admiten parámetros OUT y los procedimientos no","Ambos se crean con CREATE PROCEDURE","Los procedimientos no pueden modificar datos"], correcta: 0,
        explicacion: "CREATE FUNCTION define una función que devuelve un valor y puede usarse en SELECT. CREATE PROCEDURE define un procedimiento que se invoca con CALL.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"103–104"}
      },
      { id: "asgbd-d9-039", pregunta: "¿Qué tipo de SGBD organiza la información en tablas con filas y columnas?", respuestas: ["Relacional","Orientado a objetos","De red","Jerárquico"], correcta: 0,
        explicacion: "El modelo relacional representa los datos mediante tablas. Cada fila es una tupla y cada columna corresponde a un atributo.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":20}
      },
      { id: "asgbd-d9-040", pregunta: "¿Qué es SQL?", respuestas: ["Un lenguaje de consulta estructurado","Una hoja de cálculo","Un sistema operativo","Un cliente de correo"], correcta: 0,
        explicacion: "SQL es el lenguaje con el que se formulan consultas y se gestionan los datos y la estructura de una base de datos relacional.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":25}
      },
      { id: "asgbd-d9-041", pregunta: "¿Qué elemento determina en gran medida la fortaleza práctica de un cifrado?", respuestas: ["La clave de cifrado y su longitud","El tamaño de los paquetes","El medio de transmisión","El puerto de conexión"], correcta: 0,
        explicacion: "La longitud y la calidad de la clave influyen en la protección que proporciona el cifrado. También importan el algoritmo y la forma en que se utiliza.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":83}
      },
      { id: "asgbd-d9-042", pregunta: "¿Cuál es el propósito del balanceo de carga en un SGBDD?", respuestas: ["Distribuir la carga entre varios servidores","Cifrar las comunicaciones","Aumentar únicamente el almacenamiento","Simplificar el modelo relacional"], correcta: 0,
        explicacion: "El balanceo distribuye peticiones entre servidores para evitar que un nodo concentre toda la carga y aumentar la capacidad de atender consultas concurrentes.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":158}
      },
      { id: "asgbd-d9-043", pregunta: "¿Qué variable de estado indica el número de conexiones abiertas actualmente en MySQL?", respuestas: ["Threads_connected","Connection_errors_internal","Threads_running","Aborted_connects"], correcta: 0,
        explicacion: "Threads_connected cuenta conexiones abiertas, incluidas las inactivas. Threads_running mide los hilos que en ese momento están ejecutando trabajo.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":120}
      },
      { id: "asgbd-d9-044", pregunta: "¿Qué fragmentación divide una tabla en filas según los valores de ciertos campos?", respuestas: ["Horizontal","Lineal","Híbrida","Vertical"], correcta: 0,
        explicacion: "Un fragmento horizontal conserva las columnas y selecciona filas de acuerdo con un criterio, por ejemplo ventas de una región determinada.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"156–157"}
      },
      { id: "asgbd-d9-045", pregunta: "¿Cuál es una característica clave de una base de datos?", respuestas: ["Independencia de los datos","Acceso exclusivo de un único usuario","Uso exclusivo para la Web","Almacenamiento desorganizado"], correcta: 0,
        explicacion: "La separación entre los niveles físico, lógico y de usuario permite introducir cambios en el almacenamiento con menor impacto sobre las aplicaciones.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"16–17"}
      },
      { id: "asgbd-d9-046", pregunta: "¿Qué índice de MySQL es apropiado para comparaciones y rangos como <, <=, =, >= o BETWEEN?", respuestas: ["B-tree","Índice de prefijo","Hash","SP-GiST"], correcta: 0,
        explicacion: "Un B-tree mantiene las claves ordenadas. Eso facilita búsquedas exactas y recorrer un intervalo de valores, como el de BETWEEN.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"123–124"}
      },
      { id: "asgbd-d9-047", pregunta: "¿Qué evento puede desencadenar un trigger de MySQL?", respuestas: ["INSERT","CREATE TABLE","DROP COLUMN","SET de una variable"], correcta: 0,
        explicacion: "INSERT es un evento válido para un disparador de tabla, junto con UPDATE y DELETE. El evento elegido indica qué cambio lo activa.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"109–110"}
      },
      { id: "asgbd-d9-048", pregunta: "¿Cuál es la finalidad principal de GRANT?", respuestas: ["Conceder privilegios a usuarios o roles","Crear tablas","Consultar privilegios","Revocar permisos"], correcta: 0,
        explicacion: "GRANT concede privilegios o asigna roles. El alcance puede limitarse, por ejemplo, a una base, una tabla o una operación concreta.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"68–72"}
      },
      { id: "asgbd-d9-049", pregunta: "En MySQL, ¿qué diferencia una función almacenada de un procedimiento respecto a su invocación?", respuestas: ["Las funciones pueden invocarse dentro de SELECT; los procedimientos no","Los procedimientos nunca devuelven información","No existe ninguna diferencia","Solo las funciones pueden modificar datos"], correcta: 0,
        explicacion: "Una función almacenada se puede evaluar como parte de una expresión en SELECT. En MySQL, un procedimiento almacenado se invoca mediante CALL.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":"103–104"}
      },
      { id: "asgbd-d9-050", pregunta: "¿Qué significan las siglas SQL?", respuestas: ["Structured Query Language","Software Quality Level","System Quick Loader","Server Query Logic"], correcta: 0,
        explicacion: "SQL viene de Structured Query Language, que se traduce como lenguaje de consulta estructurado.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":25}
      },
      { id: "asgbd-d9-051", pregunta: "¿Qué significan las siglas DDL?", respuestas: ["Data Definition Language","Digital Data Loader","Database Driver Link","Data Download Level"], correcta: 0,
        explicacion: "DDL viene de Data Definition Language, que se traduce como lenguaje de definición de datos.",
        referencia: {"libro":"Administración de Sistemas Gestores de Bases de Datos","edicion":"2.ª ed. (marzo de 2025)","pagina":19}
      }
    ]
  });
})();

