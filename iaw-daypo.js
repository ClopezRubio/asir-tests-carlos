(function () {
  window.ASIR_DATA.tests.push({
    id: "iaw-daypo-30",
    asignaturaId: "iaw",
    titulo: "Implantación de Aplicaciones Web · Examen ILERNA",
    descripcion: "Las 77 preguntas del test de Daypo, revisadas con el manual actualizado de ILERNA y adaptadas al formato de cuatro respuestas.",
    fuente: {
      nombre: "Daypo · KA-EL",
      url: "https://www.daypo.com/implantacion-aplicaciones-web-30.html"
    },
    actualizado: "18 noviembre 2026",
    preguntas: [
      { id: "iaw-d30-001", pregunta: "¿Qué significa PHP?", respuestas: ["Programación de Hipertexto","Procesado Hipertexto Personal","PHP: Hypertext Preprocessor","Personal Home Page"], correcta: 2,
        explicacion: "PHP significa PHP: Hypertext Preprocessor. Es un lenguaje de servidor que puede generar la respuesta que recibe el navegador.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":135}
      },
      { id: "iaw-d30-002", pregunta: "¿Qué significan las siglas ODBC?", respuestas: ["Object Data Binary Code","Operating Data Base Console","Open Database Connectivity","Online Data Backup Channel"], correcta: 2,
        explicacion: "ODBC significa Open Database Connectivity. Ofrece una interfaz común para trabajar con distintos motores de bases de datos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":155}
      },
      { id: "iaw-d30-003", pregunta: "¿Dónde se ejecuta y utiliza el DOM de una página web?", respuestas: ["En el servidor web","En el sistema operativo","En el navegador web","En la base de datos"], correcta: 2,
        explicacion: "El navegador construye el DOM al interpretar la página. Los scripts del cliente lo utilizan para leer o modificar sus elementos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":120}
      },
      { id: "iaw-d30-004", pregunta: "¿Cuál es el puerto HTTP predeterminado de una web publicada por Apache?", respuestas: ["443","22","80","8080"], correcta: 2,
        explicacion: "HTTP utiliza normalmente el puerto 80. En Apache, la directiva Listen permite cambiar el puerto de escucha.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":46}
      },
      { id: "iaw-d30-005", pregunta: "¿Qué etiqueta HTML crea un párrafo?", respuestas: ["<p></p>","<h></h>","<mp></mp>","<pp></pp>"], correcta: 0,
        explicacion: "El elemento p delimita un párrafo. Las etiquetas de apertura y cierre envuelven su contenido.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"106–107"}
      },
      { id: "iaw-d30-006", pregunta: "¿Con qué símbolo comienza el nombre de una variable en PHP?", respuestas: ["var","int","$","variable"], correcta: 2,
        explicacion: "En PHP el nombre de una variable va precedido de $. Por ejemplo, $usuario se refiere al valor guardado para el usuario.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":137}
      },
      { id: "iaw-d30-007", pregunta: "¿Para qué sirve FTP?", respuestas: ["Para transferir solo fotografías","Para ejecutar programas remotos","Para transferir archivos","Para cifrar páginas web"], correcta: 2,
        explicacion: "FTP permite subir y descargar archivos entre un cliente y un servidor. Se ha usado, por ejemplo, para publicar archivos de un sitio web.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":16}
      },
      { id: "iaw-d30-008", pregunta: "¿Qué distingue a una aplicación web de una página web tradicional?", respuestas: ["Realiza tareas para el usuario y genera resultados dinámicos","Solo muestra contenido estático","No puede acceder a bases de datos","Siempre se ejecuta localmente"], correcta: 0,
        explicacion: "Una aplicación web ofrece interacción para realizar tareas y puede generar contenido según la petición. Una página estática entrega el archivo que ya estaba almacenado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"7–8"}
      },
      { id: "iaw-d30-009", pregunta: "¿Cuál de estos servicios no suele corresponder a un servidor de aplicaciones?", respuestas: ["Proxy inverso","Clusterización","Navegación web del usuario","Balanceo de carga"], correcta: 2,
        explicacion: "El servidor recibe peticiones y presta servicios. La navegación del usuario, como abrir enlaces y presentar páginas, corresponde al navegador del cliente.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"11–13"}
      },
      { id: "iaw-d30-010", pregunta: "¿Cuál es una ventaja clara de las aplicaciones web frente a las de escritorio?", respuestas: ["Funcionan siempre sin conexión","Siempre rinden más","No requieren instalar la aplicación en el dispositivo del usuario","Necesitan más recursos en el cliente"], correcta: 2,
        explicacion: "Normalmente basta con usar un navegador. La aplicación se instala y actualiza en el servidor, de modo que cada usuario accede a la versión publicada.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":9}
      },
      { id: "iaw-d30-011", pregunta: "¿Qué afirmación sobre las SPA es correcta?", respuestas: ["Solo funcionan en Linux","Recargan toda la página en cada interacción","Usan JavaScript para actualizar contenido sin recargar toda la página","No permiten interacción"], correcta: 2,
        explicacion: "En una SPA se carga una página inicial y JavaScript modifica sus partes según la interacción. Se pueden pedir nuevos datos al servidor sin recargar todo el documento.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":8}
      },
      { id: "iaw-d30-012", pregunta: "¿Qué define una arquitectura cliente-servidor de tres niveles?", respuestas: ["Solo funciona en redes locales","Todos los servicios están en una sola máquina","Separa cliente, servidor de aplicaciones y servidor de datos","Exige software propietario"], correcta: 2,
        explicacion: "El cliente presenta la interfaz, el servidor de aplicaciones ejecuta la lógica y el nivel de datos almacena y proporciona la información.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":13}
      },
      { id: "iaw-d30-013", pregunta: "¿Qué estándar define la apariencia de un documento web estructurado?", respuestas: ["HTML","XML","CSS","URL"], correcta: 2,
        explicacion: "CSS controla la presentación, como colores, tipografía y distribución. HTML describe la estructura y el contenido.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":110}
      },
      { id: "iaw-d30-014", pregunta: "¿Qué cifra, por sí sola, no indica cuántas peticiones simultáneas deberá atender el servidor web?", respuestas: ["El número de peticiones que se atienden a la vez","El número de conexiones activas simultáneas","El total de usuarios registrados","El pico medido de solicitudes concurrentes"], correcta: 2,
        explicacion: "El temario dimensiona principalmente por carga real, volumen de información y peticiones simultáneas. El total de cuentas registradas no indica por sí solo cuántas estarán activas.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":19}
      },
      { id: "iaw-d30-015", pregunta: "¿Qué componente de software condiciona principalmente qué servicios pueden ofrecerse en una máquina?", respuestas: ["El servidor web","El lenguaje de programación","El sistema operativo","La base de datos"], correcta: 2,
        explicacion: "El sistema operativo proporciona el entorno sobre el que se instalan y ejecutan el servidor web, el gestor de datos y otros servicios.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":20}
      },
      { id: "iaw-d30-016", pregunta: "¿Cuál de estos es un lenguaje de script del lado del cliente?", respuestas: ["PHP","Python","JavaScript","SQL"], correcta: 2,
        explicacion: "El navegador ejecuta JavaScript del lado del cliente para responder a eventos y modificar la página. PHP se ejecuta habitualmente en el servidor.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"119–121"}
      },
      { id: "iaw-d30-017", pregunta: "¿Qué puerto se utiliza habitualmente para HTTPS?", respuestas: ["80","21","443","22"], correcta: 2,
        explicacion: "443 es el puerto habitual de HTTPS. HTTPS protege la comunicación entre el navegador y el servidor mediante TLS.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":24}
      },
      { id: "iaw-d30-018", pregunta: "¿Qué componente no se instala por defecto con XAMPP?", respuestas: ["Apache","phpMyAdmin","Python","MariaDB"], correcta: 2,
        explicacion: "El paquete descrito incluye Apache, MariaDB y PHP, además de herramientas como phpMyAdmin. Python puede instalarse por separado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":35}
      },
      { id: "iaw-d30-019", pregunta: "¿Dónde se encuentra por defecto httpd.conf en XAMPP para Windows?", respuestas: ["C:/xampp/apache/","C:/xampp/apache/bin","C:/xampp/apache/conf","C:/xampp/config"], correcta: 2,
        explicacion: "En la instalación de XAMPP descrita, httpd.conf está en C:/xampp/apache/conf. Allí se configuran el puerto y otros parámetros de Apache.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":46}
      },
      { id: "iaw-d30-020", pregunta: "¿Cuál es la función principal de un CMS como Joomla?", respuestas: ["Crear aplicaciones móviles","Desarrollar controladores","Gestionar y publicar contenido web","Administrar sistemas operativos"], correcta: 2,
        explicacion: "Un CMS permite crear, organizar, editar y publicar contenidos mediante una interfaz de administración. Joomla es un ejemplo.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"59–60"}
      },
      { id: "iaw-d30-021", pregunta: "¿Qué ventaja tiene un CMS frente a crear una web desde cero?", respuestas: ["Exige lenguajes de bajo nivel","Reduce siempre la escalabilidad","Facilita crear y editar contenido sin programar","No necesita servidor web"], correcta: 2,
        explicacion: "Un CMS ofrece formularios, menús y plantillas para actualizar una web. Para añadir un artículo no suele ser necesario escribir el código de la página.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":59}
      },
      { id: "iaw-d30-022", pregunta: "¿Qué elemento controla el acceso de usuarios en un CMS?", respuestas: ["Plugins","Bases de datos","Grupos y permisos","Temas visuales"], correcta: 2,
        explicacion: "Los grupos reúnen usuarios con permisos comunes. Joomla también utiliza niveles de acceso para decidir quién puede ver cada contenido.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"68–70"}
      },
      { id: "iaw-d30-023", pregunta: "¿Qué puede hacerse desde la administración de Joomla?", respuestas: ["Programar el navegador en Python","Modificar el código fuente del navegador","Publicar artículos y gestionar menús","Editar hojas de cálculo locales"], correcta: 2,
        explicacion: "La administración permite publicar artículos por categorías y crear menús con enlaces para que los lectores lleguen a ellos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"74–79"}
      },
      { id: "iaw-d30-024", pregunta: "¿Qué permite exportar e importar información en un CMS?", respuestas: ["Enviar datos al sistema operativo","Actualizar automáticamente cualquier componente","Transferir configuraciones o contenidos entre instalaciones","Eliminar virus"], correcta: 2,
        explicacion: "Una exportación o paquete de copia permite transportar contenidos y ajustes y restaurarlos en una instalación compatible.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":81}
      },
      { id: "iaw-d30-025", pregunta: "¿Cuál es el objetivo de personalizar la interfaz de un CMS?", respuestas: ["Mejorar la seguridad de red","Reducir el tamaño del servidor","Adaptar la apariencia visual al estilo del sitio","Actualizar automáticamente el contenido"], correcta: 2,
        explicacion: "Una plantilla y sus estilos determinan la apariencia de la interfaz. Modificarlos permite adaptar el sitio al diseño deseado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":72}
      },
      { id: "iaw-d30-026", pregunta: "¿Qué ventaja destaca en la ofimática web frente a la tradicional?", respuestas: ["Requiere una instalación local compleja","No se usa desde móviles","Permite colaborar en tiempo real","Solo funciona en Windows"], correcta: 2,
        explicacion: "Varios usuarios pueden editar un documento compartido y ver cambios de otros participantes sin enviar copias por separado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"87–88"}
      },
      { id: "iaw-d30-027", pregunta: "¿Cuál es una desventaja de la ofimática web?", respuestas: ["No funciona en navegadores","No permite compartir","Depende de una conexión a Internet","Exige equipos de gama alta"], correcta: 2,
        explicacion: "El servicio se ejecuta habitualmente en la nube y depende de la conexión para acceder y sincronizar cambios. Algunos servicios ofrecen un modo sin conexión limitado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"87–88"}
      },
      { id: "iaw-d30-028", pregunta: "¿Qué herramienta de hojas de cálculo forma parte de Google Workspace?", respuestas: ["LibreOffice Writer","Excel Online","Google Sheets","WordPad"], correcta: 2,
        explicacion: "Google Sheets, o Hojas de cálculo de Google, permite trabajar con celdas, fórmulas y datos compartidos desde el navegador.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"88–94"}
      },
      { id: "iaw-d30-029", pregunta: "¿Qué se busca al elaborar manuales de ofimática web?", respuestas: ["Reducir el uso de la nube","Evitar aplicaciones de pago","Guiar a los usuarios en el uso de las herramientas","Dar acceso sin conexión a la red"], correcta: 2,
        explicacion: "Un manual explica cómo realizar tareas y resolver dudas frecuentes. Las capturas y ejemplos ayudan a encontrar opciones y seguir los pasos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":102}
      },
      { id: "iaw-d30-030", pregunta: "¿Qué facilita integrar aplicaciones heterogéneas?", respuestas: ["Usar siempre el mismo sistema operativo","Instalarlas simultáneamente","Estandarizar formatos y API","Usar el mismo proveedor"], correcta: 2,
        explicacion: "Las API y los formatos comunes permiten que aplicaciones diferentes intercambien datos o integren documentos de forma compatible.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":100}
      },
      { id: "iaw-d30-031", pregunta: "¿Qué escenario se beneficia especialmente de la ofimática web?", respuestas: ["Edición profesional de vídeo 8K","Creación de videojuegos","Trabajo colaborativo en documentos","Diseño CAD intensivo"], correcta: 2,
        explicacion: "La edición colaborativa aprovecha que todos trabajan sobre el mismo documento y pueden ver y sincronizar las aportaciones de los demás.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"87–88"}
      },
      { id: "iaw-d30-032", pregunta: "¿Cuál es la función principal de HTML y otros lenguajes de marcas?", respuestas: ["Compilar programas","Ejecutar scripts del servidor","Representar la estructura del contenido","Almacenar contraseñas"], correcta: 2,
        explicacion: "Las etiquetas HTML describen la estructura del contenido, por ejemplo encabezados, párrafos, listas, tablas y enlaces.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":106}
      },
      { id: "iaw-d30-033", pregunta: "¿Qué permiten las hojas de estilo CSS?", respuestas: ["Ejecutar SQL","Traducir código a Java","Modificar la apariencia de documentos web","Diseñar aplicaciones de escritorio"], correcta: 2,
        explicacion: "Las reglas CSS se aplican a elementos mediante selectores y modifican aspectos visuales como márgenes, tamaños, colores y posiciones.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":110}
      },
      { id: "iaw-d30-034", pregunta: "¿Qué es el DOM?", respuestas: ["Un protocolo de transferencia","Una base de datos documental","Una estructura de objetos que representa una página web","Un lenguaje de programación"], correcta: 2,
        explicacion: "El DOM representa el documento como una jerarquía de nodos. Entre ellos están los elementos, sus atributos y el texto.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":120}
      },
      { id: "iaw-d30-035", pregunta: "¿Qué ventaja ofrece CSS frente a incluir todo el estilo dentro del HTML?", respuestas: ["Optimiza bases de datos","Solo funciona con JavaScript","Separa contenido y presentación","Elimina el uso de memoria RAM"], correcta: 2,
        explicacion: "Separar la estructura HTML de las reglas CSS facilita dar el mismo aspecto a varias páginas y cambiar su diseño desde una sola hoja de estilos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":110}
      },
      { id: "iaw-d30-036", pregunta: "¿Qué aporta una animación bien aplicada en una interfaz web?", respuestas: ["Reproducir siempre música","Generar código de servidor","Mejorar la experiencia visual del usuario","Eliminar el tráfico de red"], correcta: 2,
        explicacion: "Las animaciones pueden ilustrar una acción, dar feedback al usuario o llamar su atención sobre un elemento de la interfaz.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":115}
      },
      { id: "iaw-d30-037", pregunta: "¿Qué tecnología se usa habitualmente para animaciones ligeras en la Web?", respuestas: ["PHP","FTP","CSS o JavaScript","SQL"], correcta: 2,
        explicacion: "CSS permite animar estilos mediante transiciones y fotogramas clave. JavaScript resulta útil si la animación depende de eventos o de una lógica adicional.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":115}
      },
      { id: "iaw-d30-038", pregunta: "¿Dónde se ejecutan los scripts del lado del cliente?", respuestas: ["En el sistema operativo del servidor","En el servidor remoto","En el navegador del usuario","En la base de datos"], correcta: 2,
        explicacion: "El lado del cliente corresponde al navegador del usuario. El servidor ejecuta su código en la infraestructura que responde a las peticiones.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":119}
      },
      { id: "iaw-d30-039", pregunta: "¿Cuál es el lenguaje más común para programar en el lado del cliente?", respuestas: ["Python","Perl","JavaScript","PHP"], correcta: 2,
        explicacion: "JavaScript es el lenguaje principal que ejecutan los navegadores para añadir comportamiento dinámico a una página.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":121}
      },
      { id: "iaw-d30-040", pregunta: "¿Qué significa DOM en el contexto web?", respuestas: ["Un protocolo de cifrado","Una base de datos de imágenes","Modelo de objetos del documento","Un servidor de correo"], correcta: 2,
        explicacion: "DOM significa Modelo de Objetos del Documento. Define cómo se representa un documento y cómo puede accederse a sus nodos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":120}
      },
      { id: "iaw-d30-041", pregunta: "¿Qué ventaja aportan los scripts del cliente?", respuestas: ["Ejecutan bases de datos automáticamente","Eliminan las cookies","Pueden reducir la carga del servidor","Hacen seguras todas las contraseñas"], correcta: 2,
        explicacion: "Operaciones de interfaz y comprobaciones sencillas pueden ejecutarse en el navegador, lo que evita enviar algunas peticiones al servidor.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":119}
      },
      { id: "iaw-d30-042", pregunta: "¿Qué riesgo surge si una página interpreta como código los datos que debía mostrar como texto?", respuestas: ["Pérdida automática de conexión","Bloqueo de puertos","Ataques XSS","Saturación del DNS"], correcta: 2,
        explicacion: "El XSS se produce cuando una página interpreta como código datos que debían tratarse como texto. La codificación de salida y el uso de API seguras ayudan a prevenirlo.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":130}
      },
      { id: "iaw-d30-043", pregunta: "¿Qué función suele cumplir JavaScript en un formulario?", respuestas: ["Enviar datos por FTP","Cargar hojas de estilo","Validar campos antes de enviarlos","Definir rutas de red"], correcta: 2,
        explicacion: "JavaScript ayuda a detectar campos vacíos o formatos incorrectos antes del envío. El servidor debe validar de nuevo los datos recibidos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"128–129"}
      },
      { id: "iaw-d30-044", pregunta: "¿Cuál de estos lenguajes se ejecuta en el servidor?", respuestas: ["CSS","HTML","PHP","SVG"], correcta: 2,
        explicacion: "PHP procesa peticiones en el servidor. El navegador recibe el resultado generado, por ejemplo un documento HTML.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"133–135"}
      },
      { id: "iaw-d30-045", pregunta: "¿Cuál es una característica de PHP?", respuestas: ["Solo funciona en Linux","No accede a bases de datos","Permite generar contenido dinámico","Solo se ejecuta en navegadores móviles"], correcta: 2,
        explicacion: "PHP puede construir una respuesta a partir de datos de un formulario, una sesión o una consulta. Por eso el contenido puede variar entre peticiones.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":135}
      },
      { id: "iaw-d30-046", pregunta: "¿Para qué sirve el control de acceso en scripts de servidor?", respuestas: ["Crear animaciones","Aumentar el ancho de banda","Restringir el acceso a usuarios no autorizados","Cambiar el color de fondo"], correcta: 2,
        explicacion: "El control de acceso comprueba la identidad y los permisos para decidir si el usuario puede acceder al recurso solicitado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":142}
      },
      { id: "iaw-d30-047", pregunta: "¿Qué permite mantener el estado entre conexiones HTTP?", respuestas: ["CSS","HTML","Cookies o sesiones","FTP"], correcta: 2,
        explicacion: "HTTP trata las peticiones de forma independiente. Las cookies pueden guardar un identificador y la sesión conserva datos asociados a ese usuario.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":143}
      },
      { id: "iaw-d30-048", pregunta: "¿Qué elemento HTML se usa habitualmente para enviar datos del navegador al servidor?", respuestas: ["API","Base de datos","Formulario","Hoja de estilo"], correcta: 2,
        explicacion: "Un formulario reúne valores de controles como cajas de texto y los envía a la dirección indicada mediante GET o POST.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":144}
      },
      { id: "iaw-d30-049", pregunta: "¿Qué herramienta se usa comúnmente para editar código PHP?", respuestas: ["PowerPoint","Excel","Visual Studio Code","Firefox"], correcta: 2,
        explicacion: "Visual Studio Code permite editar PHP con resaltado, extensiones y herramientas de depuración. El código se ejecuta en un intérprete PHP.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":134}
      },
      { id: "iaw-d30-050", pregunta: "¿Qué lenguaje del lado del servidor puede conectarse a una base de datos?", respuestas: ["XML","HTML","PHP","CSS"], correcta: 2,
        explicacion: "PHP se conecta a un gestor mediante un controlador como MySQLi o PDO. Una vez conectado, puede ejecutar consultas y procesar su resultado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":148}
      },
      { id: "iaw-d30-051", pregunta: "¿Qué es ODBC?", respuestas: ["Un protocolo de cifrado","Un lenguaje de scripting","Una interfaz para acceder a bases de datos","Un formato comprimido"], correcta: 2,
        explicacion: "ODBC define una interfaz común. Cada controlador traduce las operaciones al formato que entiende su gestor de datos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":155}
      },
      { id: "iaw-d30-052", pregunta: "¿Qué permite hacer phpMyAdmin?", respuestas: ["Escribir CSS","Subir únicamente imágenes","Administrar bases de datos MySQL o MariaDB","Diseñar interfaces gráficas"], correcta: 2,
        explicacion: "phpMyAdmin es una interfaz web para administrar MySQL y MariaDB. Permite, por ejemplo, crear tablas y lanzar consultas.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":49}
      },
      { id: "iaw-d30-053", pregunta: "¿Cuál es el objetivo de ejecutar una consulta SQL desde PHP?", respuestas: ["Aplicar estilos","Generar cookies","Obtener o modificar datos de la base","Ejecutar scripts del cliente"], correcta: 2,
        explicacion: "PHP utiliza la conexión para enviar sentencias SQL al gestor. SELECT obtiene filas e INSERT, UPDATE y DELETE modifican datos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"149–150"}
      },
      { id: "iaw-d30-054", pregunta: "¿Qué se necesita para conectar PHP con una base de datos?", respuestas: ["Un archivo HTML","Una cuenta de Google","Parámetros como host, usuario y contraseña","Una hoja de estilos"], correcta: 2,
        explicacion: "El controlador necesita localizar el servidor y autenticarse. Normalmente se indican el anfitrión, el usuario, la contraseña y el nombre de la base.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":148}
      },
      { id: "iaw-d30-055", pregunta: "¿Qué puerto utiliza normalmente MySQL o MariaDB?", respuestas: ["80","443","3306","21"], correcta: 2,
        explicacion: "3306 es el puerto TCP predeterminado del servicio MySQL o MariaDB. Puede cambiarse en la configuración del servidor. Más información en el manual de MySQL 8.4, apartado «Server System Variables», variable port."
      },
      { id: "iaw-d30-056", pregunta: "¿Cuál fue el primer nombre del lenguaje Java?", respuestas: ["Python","Green Tea","Oak","C++"], correcta: 2,
        explicacion: "Oak fue el nombre original del lenguaje que posteriormente se publicó como Java. Más información en el prefacio de The Java Language Specification."
      },
      { id: "iaw-d30-057", pregunta: "¿Qué significa la A de LAMP?", respuestas: ["Algorithm","Android","Apache","Array"], correcta: 2,
        explicacion: "LAMP combina Linux, Apache, MySQL o MariaDB y PHP, Perl o Python. Apache desempeña el papel de servidor web.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":20}
      },
      { id: "iaw-d30-058", pregunta: "¿Qué significan las siglas DOM?", respuestas: ["Document Object Model","Data Object Manager","Digital Output Method","Dynamic Object Mapping"], correcta: 0,
        explicacion: "DOM significa Document Object Model. La estructura de objetos permite consultar o modificar componentes del documento.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":120}
      },
      { id: "iaw-d30-059", pregunta: "¿Qué significan las siglas SPA?", respuestas: ["Secure Page Access","Server Process Algorithm","Single-Page Application","Static Page Adapter"], correcta: 2,
        explicacion: "SPA significa Single-Page Application. Su interfaz cambia el contenido de una página inicial para gestionar las distintas vistas.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":8}
      },
      { id: "iaw-d30-060", pregunta: "Aunque el código principal resida en el servidor, ¿puede una aplicación web usar algo de espacio local?", respuestas: ["Sí, por ejemplo mediante caché, cookies o almacenamiento local","No, el navegador nunca guarda datos","No, porque solo usa HTML","Solo si el equipo no tiene Internet"], correcta: 0,
        explicacion: "Aunque el servicio principal esté en el servidor, el navegador puede almacenar recursos, cookies o datos de la aplicación para sesiones posteriores.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":9}
      },
      { id: "iaw-d30-061", pregunta: "¿Qué significa CSS?", respuestas: ["Cascading System Styles","Color Style System","Cascading Scripting Styles","Cascading Style Sheets"], correcta: 3,
        explicacion: "CSS significa Cascading Style Sheets. La cascada ayuda a decidir qué regla se aplica cuando varias afectan a un mismo elemento.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":110}
      },
      { id: "iaw-d30-062", pregunta: "¿Qué función de PHP establece una cookie?", respuestas: ["createCookie()","addCookie()","initializeCookie()","setcookie()"], correcta: 3,
        explicacion: "setcookie() prepara la cabecera con la que PHP pide al navegador almacenar una cookie. Suele llamarse antes de enviar el contenido de la página.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":143}
      },
      { id: "iaw-d30-063", pregunta: "¿Cuál de estos lenguajes se utiliza habitualmente con un intérprete, como CPython?", respuestas: ["Python","C++","Go","Rust"], correcta: 0,
        explicacion: "Python suele ejecutarse mediante un intérprete. Por ejemplo, CPython convierte primero el código en bytecode y después lo ejecuta.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"21–22"}
      },
      { id: "iaw-d30-064", pregunta: "¿Qué contenido puede crearse con un CMS?", respuestas: ["Solo enlaces","Artículos y páginas web","Solo imágenes","Solo texto sin formato"], correcta: 1,
        explicacion: "Un CMS puede asociar títulos, texto y medios a artículos y páginas, y publicarlos dentro de categorías y menús.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"74–76"}
      },
      { id: "iaw-d30-065", pregunta: "¿Qué CMS está especializado en comercio electrónico?", respuestas: ["MediaWiki","PrestaShop","Blogger","Moodle"], correcta: 1,
        explicacion: "PrestaShop está orientado al comercio electrónico y ofrece funciones como gestionar un catálogo y pedidos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":60}
      },
      { id: "iaw-d30-066", pregunta: "¿Cuál es el propósito de los scripts del lado del servidor?", respuestas: ["Guardar únicamente imágenes","Crear solo PDF","Generar páginas web dinámicas","Aumentar la velocidad física del navegador"], correcta: 2,
        explicacion: "El servidor ejecuta el script para construir una respuesta dinámica en función de la petición que recibe.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":22}
      },
      { id: "iaw-d30-067", pregunta: "¿Qué acción puede realizar PHP sobre una base de datos?", respuestas: ["Diseñar interfaces gráficas","Producir música","Crear tablas","Imprimir físicamente documentos"], correcta: 2,
        explicacion: "Si la cuenta está autorizada, PHP puede enviar una sentencia CREATE TABLE al gestor mediante la conexión.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"148–149"}
      },
      { id: "iaw-d30-068", pregunta: "¿Cómo se denomina el conjunto de archivos que registra accesos y errores de Apache?", respuestas: ["Recuperador","Monitor","Logs","Controlador"], correcta: 2,
        explicacion: "Los registros de Apache guardan peticiones en el log de acceso y fallos o avisos en el log de errores.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"55–56"}
      },
      { id: "iaw-d30-069", pregunta: "¿Qué aplicación de Google Workspace se utiliza para hojas de cálculo?", respuestas: ["Google Slides","Google Docs","Google Sheets","Google Drive"], correcta: 2,
        explicacion: "Google Sheets es la aplicación del paquete de Google destinada a crear y editar hojas de cálculo.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"88–94"}
      },
      { id: "iaw-d30-070", pregunta: "¿Cuál es la función principal de ODBC?", respuestas: ["Permitir que una aplicación se conecte a distintos tipos de bases de datos","Crear interfaces gráficas","Diseñar esquemas relacionales","Cifrar bases de datos"], correcta: 0,
        explicacion: "ODBC permite que una aplicación use una interfaz común con diferentes orígenes, siempre que tenga instalado el controlador apropiado.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":155}
      },
      { id: "iaw-d30-071", pregunta: "¿Cuál es la definición correcta de ODBC?", respuestas: ["Una interfaz estándar que conecta aplicaciones con bases de datos","Un programa de diseño gráfico","Un lenguaje orientado a objetos","Un sistema operativo para servidores"], correcta: 0,
        explicacion: "La interfaz ODBC separa el código de acceso a datos de los detalles específicos de cada gestor. El controlador se encarga de la comunicación.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":155}
      },
      { id: "iaw-d30-072", pregunta: "¿Qué significa W3C?", respuestas: ["World Wide Web Consortium","Wireless Web Communication","World Web Computer","Web 3.0 Consortium"], correcta: 0,
        explicacion: "El World Wide Web Consortium desarrolla y mantiene estándares relacionados con la Web, como CSS.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":14}
      },
      { id: "iaw-d30-073", pregunta: "¿Cuál no es una función común de un CMS?", respuestas: ["Recuperar datos borrados sin disponer de permisos","Editar contenido con facilidad","Crear páginas web","Configurar permisos de usuario"], correcta: 0,
        explicacion: "Un CMS administra la edición y publicación de contenidos. La recuperación de contenido eliminado depende de las copias disponibles y de los permisos de restauración.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":"59, 81"}
      },
      { id: "iaw-d30-074", pregunta: "¿Qué es Joomla?", respuestas: ["Un CMS","Un lenguaje de programación","Un sistema de correo","Un editor gráfico"], correcta: 0,
        explicacion: "Joomla es un gestor de contenidos web. Permite organizar artículos, menús, usuarios y plantillas.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":61}
      },
      { id: "iaw-d30-075", pregunta: "¿Qué es un CMS?", respuestas: ["Un sistema para crear y gestionar contenido web","Un lenguaje de programación","Un sistema operativo","Un antivirus"], correcta: 0,
        explicacion: "Un CMS reúne herramientas para crear, organizar y publicar contenidos web desde una interfaz administrativa.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":59}
      },
      { id: "iaw-d30-076", pregunta: "¿Qué ventaja ofrece un CMS?", respuestas: ["Permite crear contenido sin saber programar","Solo funciona en móviles","No requiere mantenimiento","Exige programación avanzada"], correcta: 0,
        explicacion: "Los editores y formularios de un CMS permiten publicar contenido sin tener que escribir código para cada página.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":59}
      },
      { id: "iaw-d30-077", pregunta: "¿Qué significan las siglas CMS?", respuestas: ["Content Management System","Creative Marketing Suite","Computer Management System","Central Media Server"], correcta: 0,
        explicacion: "CMS significa Content Management System, es decir, sistema gestor de contenidos.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":59}
      }
    ]
  });
})();

