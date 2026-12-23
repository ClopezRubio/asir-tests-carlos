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

(() => {
  "use strict";

  const data = window.ASIR_DATA;
  const bancosOriginales = [
    {
      "id": "iaw-asir-jaycee-original",
      "asignaturaId": "iaw",
      "titulo": "Implantación de aplicaciones web - ASIR · JayCee",
      "descripcion": "Banco original de Daypo con la clave de corrección de su autor.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de JayCee",
        "url": "https://www.daypo.com/implantacion-aplicaciones-web-asir.html"
      },
      "preguntas": [
        {"id": "iaw-asir-jaycee-original-001", "pregunta": "¿En qué consiste el modo pasivo en FTP?", "respuestas": ["Ambas partes negocian el inicio de la conexión.", "El servidor bloquea todas las conexiones entrantes.", "El cliente envía su dirección IP y puerto de entrada.", "El servidor es el que anuncia su dirección IP y abre un puerto propio."], "correcta": 3},
        {"id": "iaw-asir-jaycee-original-002", "pregunta": "¿Cuál es la diferencia entre una aplicación web y una aplicación de escritorio?", "respuestas": ["Una aplicación web requiere una conexión a Internet, mientras que una aplicación de escritorio no.", "Una aplicación web se ejecuta en un servidor, mientras que una aplicación de escritorio se ejecuta en el dispositivo del usuario", "Una aplicación web se ejecuta en un navegador web, mientras que una aplicación de escritorio se ejecuta en el sistema operativo del usuario.", "Todas las anteriores son correctas."], "correcta": 3},
        {"id": "iaw-asir-jaycee-original-003", "pregunta": "¿Por qué es importante realizar un análisis de requerimientos de software en la instalación de servidores de aplicaciones web?", "respuestas": [" Para diseñar la interfaz de usuario.", "Para determinar el costo total del proyecto.", "Para identificar el hardware necesario.", "Para asegurar la compatibilidad y funcionamiento de las aplicaciones web."], "correcta": 3},
        {"id": "iaw-asir-jaycee-original-004", "pregunta": "¿Cuál es la ubicación predeterminada del registro de errores (error.log) en una instalación típica de XAMPP?", "respuestas": ["C:\\xampp\\htdocs", "C:\\xampp\\apache\\logs", "C:\\ProgramFiles\\Apache\\ErrorLogs", "C:\\xampp\\mysql\\error_log"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-005", "pregunta": "¿Cuál de las siguientes opciones es una ventaja de los servidores basados en Unix/Linux?", "respuestas": ["Su alto nivel de integración con servicios en la nube.", "Existen distribuciones ligeras que alivian la carga del sistema sobre el hardware.", "Su alto nivel de integración con las aplicaciones de la pila LAMP.", "Su facilidad de configuración y administración."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-006", "pregunta": "¿Cuál de las siguientes opciones se utiliza para crear una variable en JavaScript?", "respuestas": ["set.", "create.", "var.", "make."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-007", "pregunta": "¿Qué tipo de fragmentos de código se utilizan para encapsular y reutilizar funcionalidades en JavaScript?", "respuestas": ["Variables.", "Operadores.", "Funciones.", "Condiciones."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-008", "pregunta": "¿Cuál de las siguientes afirmaciones describe correctamente la diferencia entre un \"manejador de evento\" y un \"escuchador de evento\" en JavaScript?", "respuestas": ["No hay diferencia técnica, ambos términos se refieren a lo mismo.", "El escuchador está pendiente de la detección, mientras que el manejador contiene el código que se ejecutará como respuesta.", "Un manejador de evento y un escuchador de evento son lo mismo, pero se utilizan términos diferentes en distintos navegadores.", "Un manejador de evento es más eficiente en la captura de eventos que un escuchador de evento."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-009", "pregunta": "¿Cuál es el protocolo más seguro para transmitir datos sensibles, como contraseñas, en una aplicación web desarrollada con PHP?", "respuestas": ["GET.", "POST.", "HTTPS.", "HTTP."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-010", "pregunta": "¿Cuál es el propósito principal de las cookies en PHP?", "respuestas": ["Almacenar contraseñas de usuario de forma segura.", "Mantener los datos de sesión en el lado del servidor.", "Conservar información de estado entre conexiones del usuario.", "Enviar correos electrónicos desde el servidor."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-011", "pregunta": "¿Cuál es una ventaja de usar procedimientos almacenados?", "respuestas": ["Cambiar el lenguaje de script.", "Reducir el número de transacciones entre el servidor y la base de datos.", "Eliminar la necesidad de consultas SQL.", "Aumentar el número de conexiones."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-012", "pregunta": "¿Qué es un conector en el contexto de las aplicaciones web?", "respuestas": ["Un servidor web.", "Un sistema operativo.", "Un componente de software para acceder a diferentes fuentes de datos.", "Un protocolo de seguridad."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-013", "pregunta": "¿Qué es ORM en el contexto de integración de bases de datos?", "respuestas": ["Un lenguaje de programación específico para bases de datos.", "Una técnica para reducir el número de transacciones entre el servidor y la base de datos", "Una capa de abstracción entre el código del lado del servidor y la base de datos que asigna tablas de la BD a modelos orientados a objetos.", "Una técnica que permite a los scripts reutilizar conexiones a la base de datos."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-014", "pregunta": "En una arquitectura cliente-servidor, ¿Qué tarea realiza el cliente?", "respuestas": ["Almacena la base de datos.", "Envía solicitudes al servidor .", "Procesa todas las transacciones.", "Aloja el contenido del sitio web."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-015", "pregunta": "¿Qué lenguaje de script se ejecuta principalmente en el navegador del cliente?", "respuestas": ["PHP.", "JavaScript.", "Ruby.", "Python."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-016", "pregunta": "El código escrito en lenguajes de script del servidor se ejecuta en:", "respuestas": ["El navegador del usuario.", "El servidor web.", "La base de datos.", "El protocolo HTTP."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-017", "pregunta": "Para conectarse a una base de datos desde un lenguaje de script del servidor, generalmente necesitas:", "respuestas": ["Un navegador actualizado.", "Credenciales de la base de datos.", "Un dominio y alojamiento.", "Una extensión de archivo html."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-018", "pregunta": "¿Qué es XAMPP?", "respuestas": ["Un lenguaje de marcas.", "Un programa que automatiza la instalación y configuración de los programas de la pila WAMP.", "Un gestor de contenidos.", "Una herramienta de creación de medios de instalación."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-019", "pregunta": "A la hora de realizar un comentario de más de una línea en JavaScript, ¿Qué debo escribir?", "respuestas": [";[mi texto]", "#[mi texto]", "/*[mi texto]*/", "//[mi texto]"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-020", "pregunta": "Señala qué afirmación es correcta sobre los lenguajes de script.", "respuestas": ["No existe ningún software que interprete y compile a la vez.", "Se utilizan para darle a un documento una estructura y formato determinados.", "Son un lenguaje de programación que se utiliza para la confección de guiones compuestos por conjuntos de instrucciones.", "Dos ejemplos son HTML y XML."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-021", "pregunta": "El código de una aplicación web puede ejecutarse en el lado del cliente, o en el del servidor web. La ejecución en el lado del servidor.", "respuestas": ["Reduce la carga de trabajo.", "Se realiza en un navegador del dispositivo del usuario.", "Puede generar documentos dinámicos atendiendo a las preferencias o las acciones del usuario.", "Nunca puede impactar en la velocidad de generación y carga de las páginas."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-022", "pregunta": "¿Cuál es la instrucción usada para devolver un valor en una función de JavaScript?", "respuestas": ["send.", "let.", "return.", "value."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-023", "pregunta": "¿Cuál de las siguientes funciones NO se emplea cuando trabajamos con base de datos desde código PHP?", "respuestas": ["REMOVE FROM.", "UPDATE.", "INSERT INTO.", "ALTER TABLE."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-024", "pregunta": "En una aplicación web para la gestión de una empresa, ¿En qué nivel situarías, típicamente, su base de datos dentro de una arquitectura de tres niveles?", "respuestas": ["En el tercer nivel.", "Es indiferente el nivel en el que se sitúe.", "En el primer nivel.", "En el segundo nivel."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-025", "pregunta": "PHP ofrece capacidades de POO. ¿Cómo llamamos a aquella característica que permite proteger los datos y métodos dentro de un objeto del acceso externo?", "respuestas": ["Encapsulación.", "Herencia.", "Interfaz.", "Polimorfismo."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-026", "pregunta": "¿Cuál es la función de la sentencia switch?", "respuestas": ["Ejecutar distintos bloques de código según diferentes condiciones.", "Ejecutar un bloque de código mientras se cumpla una condición.", "Ejecutar un bloque de código un número determinado de veces.", "Ejecutar un bloque de código sólo si se cumple una condición."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-027", "pregunta": "De los siguientes estándares W3C/IETF en los que se basa la Web, señala la opción falsa.", "respuestas": ["SOAP establece un conjunto estándar de elementos, organizados de forma jerárquica, que pueden formar parte de un documento HTML o XML", "DOM permite alterar de forma dinámica la estructura, estilo o contenido de los documentos usando un lenguaje de programación, como por ejemplo JavaScript.", "XML permite definir la gramática de lenguajes de marcas.", "URL es un estándar que utilizan los navegadores web para acceder a cualquier recurso en línea."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-028", "pregunta": "Dos de las formas de pasar los parámetros entre páginas PHP son:", "respuestas": ["Post y Get.", "Get y Put.", "Require e Include.", "Include e Into."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-029", "pregunta": "La interfaz de phpMyAdmin crea siempre una sentencia SQL para todas las operaciones que realizamos. ¿Qué estamos creando si la sentencia es la siguiente?\nCREATE TABLE 'examenes'.'ASIR' ('id_asig' INT NOT NULL AUTO_INCREMENT PRIMARY KEY ,\n'nombre_asig' VARCHAR(50) NOT NULL , 'num_est' INT(5) NOT NULL , 'sede' VARCHAR(50) NOT NULL ) ENGINE = InnoDB;", "respuestas": ["Una base de datos llamada ASIR con 4 tablas: id_asig, nombre_asig, num_est y sede.", "Una base de datos llamada examenes, con 4 tablas: id_asig, nombre_asig, num_est y sede.", "Una base de datos llamada examenes con una tabla, ASIR, que tiene 4 campos: id_asig, nombre_asig, num_est y sede.", "Una base de datos llamada ASIR con una tabla, examenes, que tiene 4 campos: id_asig, nombre_asig, num_est y sede."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-030", "pregunta": "De entre las siguientes, ¿Qué herramienta NO se emplea para editar código?", "respuestas": ["Notepad++.", "Visual Studio Code.", "Ruby on Rails.", "Eclipse."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-031", "pregunta": "En un entorno cliente-servidor, ¿Cuál de estas afirmaciones NO es cierta sobre el cliente?", "respuestas": ["Presentan una interfaz gráfica a los usuarios finales.", "Pueden establecer conexiones con varios servidores simultáneamente.", "Son nodos pasivos.", "Tras realizar la petición al servidor, quedan a la espera de la respuesta."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-032", "pregunta": "Habiendo definido previamente a, ¿Cuál de estas instrucciones está correctamente escrita en Javascript? const a = 0;", "respuestas": ["if (a==0) echo a;", "if (a==0): echo a;", "if (a=0) echo a;", "if (a=0) echo (a);"], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-033", "pregunta": "Sabiendo que a.b me devuelve la concatenación de a y b, ¿Cuál es el resultado de ejecutar el siguiente código?\n$mi_variable = 'PAC '; $Var = 1; //echo \"$mi_variable, $Var\"; echo $mi_variable.$Var;", "respuestas": [" Error, ya que no podemos concatenar un valor de cadena con uno numérico.", "PAC 1", "PAC", "PAC,1"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-034", "pregunta": "¿Qué función tiene el botón \"Reconstruir\" en la gestión de menús de Joomla!?", "respuestas": ["Eliminar menús.", "Reorganizar la lista de elementos del menú.", "Crear nuevos menús.", "Cambiar el nombre de los menús."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-035", "pregunta": "Juan es el administrador de un sitio web creado con Joomla!. Quiere añadir una nueva categoría llamada \"Noticias\" y, dentro de ella, un artículo titulado \"Nuevas funciones del sitio\". Luego, quiere destacar este artículo para que aparezca en un lugar preferente del sitio. Finalmente, decide hacer una copia de seguridad de todo el sitio. Pregunta: ¿Cuáles de los siguientes pasos debería seguir Juan?", "respuestas": ["Crear una categoría desde Contenido > Artículos, luego un artículo y finalmente usar Akeeba Backup Core para la copia de seguridad.", "Crear una categoría desde Contenido > Categorías, luego un artículo y finalmente usar Akeeba Backup Core para la copia de seguridad.", "Crear un artículo desde Contenido > Categorías, luego una categoría y usar Joomla! Backup para la copia de seguridad.", "Crear una categoría desde Sistema > Extensiones, luego un artículo y usar Akeeba Restore Core para la copia de seguridad."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-036", "pregunta": "¿Cuál es el principal propósito de un CMS?", "respuestas": ["Programación avanzada.", "Diseño gráfico.", "Creación y organización de sitios web.", "Creación de videojuegos."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-037", "pregunta": "¿Cuál es el principal beneficio de Wordpress sobre otros CMS?", "respuestas": ["Está orientado solo a blogs.", "Es difícil de instalar.", "Tiene un catálogo extenso de complementos.", "Es el más caro."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-038", "pregunta": "Elige la respuesta correcta: Supongamos que Juan quiere crear un sitio web para su tienda en línea. Ha escuchado sobre diferentes CMS y está considerando usar Joomla! o Wordpress. ¿Cuál debería elegir si quiere una amplia variedad de complementos y una fácil instalación y administración?", "respuestas": ["Ambos", "Ninguno", "Wordpress", "Joomla!"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-039", "pregunta": "¿Cuál de los siguientes CMS es ideal para la creación de bitácoras o blogs donde los contenidos se presentan ordenados cronológicamente?", "respuestas": ["Moodle.", "PHPBB.", "Blogger.", "Magento."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-040", "pregunta": "¿Cuál de las siguientes aplicaciones no pertenece a Google Workspace?", "respuestas": ["Documentos.", "Formularios.", "PowerPoint.", "Hojas de cálculo."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-041", "pregunta": "Un profesor desea compartir un documento con sus alumnos para que puedan editar y añadir contenido, pero no quiere que puedan eliminar lo que otros han escrito. ¿Qué opción debería elegir al compartir el documento en Google Docs?", "respuestas": ["Dar permisos de \"Lector\".", "Dar permisos de \"Comentador\".", "Dar permisos de \"Editor\" y revisar el historial de versiones regularmente.", "No compartir el documento."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-042", "pregunta": "¿Qué etiqueta HTML define el contenido principal de un documento?", "respuestas": ["<head>", "<title>", "<body>", "<footer>"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-043", "pregunta": "¿Cuál es la función principal del lenguaje HTML?", "respuestas": ["Almacenamiento de datos.", "Creación de animaciones 3D.", "Creación de páginas web.", "Transmisión de datos entre aplicaciones."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-044", "pregunta": "¿Qué es Akeeba Backup?", "respuestas": ["Una plantilla para instalar en Joomla! y modificar su apariencia.", "Una herramienta que permite la sindicación de contenidos en Joomla!.", "Una herramienta que permite crear copias del sitio que se pueden restaurar en cualquier servidor compatible con Joomla!.", "Un CMS similar a Joomla!."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-045", "pregunta": "¿Cuántas filas tiene la tabla que se genera con el siguiente bloque HTML?\n\n<table>\n<tr><th>Nombre 1ª columna</th>\n<th>Nombre 2ª columna</th> </tr> \n<tr> <td>Dato1a</td> \n<td>Dato 2a</td> </tr> \n<tr> <td>Dato 1b</td> \n<td>Dato 2b</td> </tr>\n</table>\n", "respuestas": ["No se genera ninguna tabla con el código anterior", "6", "3", "2"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-046", "pregunta": "Antes de instalar un CMS en nuestro servidor web...", "respuestas": ["Hay que configurar un servidor virtual especial en Apache.", "Debemos instalar un conjunto de plantillas CSS.", "Es necesario comprobar sus requisitos de hardware y software.", "Hay que actualizar Apache y PHP a sus últimas versiones."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-047", "pregunta": "En Documentos de Google aparecen dos desplegables predefinidos, ¿Cuáles son?", "respuestas": ["Estado del documento y Estado de la revisión.", "Estado del proyecto y Estado del documento.", "Estado del proyecto y Estado de la revisión.", "Ninguna de las anteriores."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-048", "pregunta": "¿Cuál de las siguientes etiquetas HTML define, para una tabla, sus encabezados de columna?", "respuestas": ["th", "thead", "td", "table"], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-049", "pregunta": "¿Cuál de los siguientes no es uno de los modos de edición que aparece a la derecha de la barra de herramientas de Documentos de Google?", "respuestas": ["Protegido.", "Edición.", "Visualización.", "Sugerencias."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-050", "pregunta": "En animación web, ¿Qué entendemos por capa?", "respuestas": ["Elementos transparentes que pueden superponerse unos a otros, y que contienen los objetos que intervienen en la animación.", "Son secuencias entera de una animación, que pueden formar parte de una animación mayor compuesta por diferentes escenas.", "Sirven para aportar interactividad a las animaciones, haciendo que estas reaccionen de una determinada manera ante las acciones\nde los usuarios.", "Son momentos de la animación en los que se produce algún tipo de cambio."], "correcta": 0},
        {"id": "iaw-asir-jaycee-original-051", "pregunta": "En árbol de grupos predefinido de Joomla!, los grupos principales son:", "respuestas": ["Invitados, Gestores, Registrados y Superusuarios.", "Invitados, Administradores, Registrados y Superusuarios.", "Invitados, Gestores, Autores y Superusuarios.", "Invitados, Editores, Autores y Superusuarios."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-052", "pregunta": "¿Cuáles no es un tipo de selector en CSS?", "respuestas": ["De atributo.", "De texto.", "De clase.", "De elemento."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-053", "pregunta": "¿Qué es la sindicación de contenidos?", "respuestas": ["Un mecanismo de un sindicato.", "Un mecanismo que permite recabar los nuevos contenidos de una web.", "Otra forma de referirse a los contenidos de un CMS.", "Un mecanismo de seguridad para evitar el plagio de contenidos."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-054", "pregunta": "A la hora de crear un artículo en Joomla!, ¿Cuál de los siguientes campos es obligatorios?", "respuestas": ["Destacados", "Alias", "Nivel de acceso", "Etiquetas"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-055", "pregunta": "¿Cuál de las siguientes etiquetas HTML se emplea para crear listas ordenadas?", "respuestas": ["ul", "ol", "span", "list"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-056", "pregunta": "¿Cuál de las siguientes es una características del formato svg?", "respuestas": ["Requiere del complemento Flash Player.", "Puede editarse con cualquier editor de imágenes vectoriales.", " Utiliza tipo de gráficos mapa de bits.", "Permite crear animaciones 3D."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-057", "pregunta": "¿Cuál de las siguientes no es una ventaja a la hora de trabajar con herramientas de ofimática web?", "respuestas": ["Los documentos están disponibles para editarlos de forma simultánea por varios usuarios.", "Requiere instalar las aplicaciones de forma local.", "Proporciona un alto nivel de compatibilidad y estabilidad.", "Alta disponibilidad."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-058", "pregunta": "A la hora de añadir un nuevo usuario en Joomla!, ¿Cuál de las siguientes pestañas NO aparece en la página de Detalles del nuevo usuario?", "respuestas": ["Configuración de accesibilidad.", "Permisos de usuario asignados.", "Detalles de la cuenta.", "Grupos de usuario asignados.\n"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-059", "pregunta": "De entre estos CMS, ¿Cuál es el recomendado en caso de que busquemos una instalación y administración sencillas?", "respuestas": ["Drupal", "Wordpress", "Plone", "Joomla!"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-060", "pregunta": "¿Cuál de las siguientes no es una ventaja de los CMS?", "respuestas": ["Automatizan la gestión de las bases de datos que almacenan los contenidos.", "Solo es posible que los empleen personas con grandes conocimientos sobre informática.", "Proporcionan plantillas de diseño mediante las cuales es posible cambiar todo el estilo visual del sitio.", "Facilitan las tareas de añadir y editar nuevos contenidos a los sitios web."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-061", "pregunta": "Para incluir un estilo en la cabecera (<head>) del documento HTML, ¿Qué etiqueta debemos emplear?\n", "respuestas": ["<st> </st>", "<style> </style> ", "<class> </class>", "<css> </css>"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-062", "pregunta": "¿Qué es CSS?", "respuestas": ["Protocolo seguro para la transmisión de datos en la web.", "Lenguaje de hojas de estilo que se utiliza para definir la presentación de los documentos HTML.", "Lenguaje de marcado para la estructura de páginas web.", "Protocolo de transferencia de archivos."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-063", "pregunta": "Si desea crear una nueva base de datos en MySQL utilizando PHP, ¿Qué sentencia SQL usaría?", "respuestas": ["BUILD DATABASE", "CREATE DATABASE", "INIT DATABASE", "NEW DATABASE"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-064", "pregunta": "¿Qué es un conector en el contexto de las aplicaciones web?", "respuestas": ["Un servidor web.", "Un componente de software para acceder a diferentes fuentes de datos.", "Un protocolo de seguridad.", "Un sistema operativo."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-065", "pregunta": "¿Qué tipo de selector CSS es .negrita?", "respuestas": ["De elemento", "De clase", "De atributo", "De ID"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-066", "pregunta": "Completa la frase siguiente: Antes de instalar un CMS en nuestro servidor web...", "respuestas": ["Debemos instalar un conjunto de plantillas CSS.", "Es necesario comprobar sus requisitos de hardware y software.", "Hay que configurar un servidor virtual especial en Apache.", "Hay que actualizar Apache y PHP a sus últimas versiones."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-067", "pregunta": "¿Cuál de estas opciones es una ventaja característica de las aplicaciones web?", "respuestas": ["No requieren de espacio de almacenamiento local.", "Todas las respuestas son correctas.", "Permiten trabajar a varios usuarios a la vez sobre un mismo documento.", "Están siempre actualizadas a la última versión disponible."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-068", "pregunta": "La integración de aplicaciones web de Google en una intranet...", "respuestas": ["Requiere exportar los documentos a un formato compatible.", "Se realiza mediante direcciones URL dentro de iframes.", "Puede realizarse si previamente se contrata el servicio.", "No puede realizarse."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-069", "pregunta": "Completa la frase siguiente: En una aplicación web, las comunicaciones entre el servidor y sus clientes...", "respuestas": ["Se realizan mediante CSS.", "Pueden realizarse mediante diversos protocolos, como CGI.", "Están limitadas al protocolo HTTP.", "Utilizan siempre interfaces de programación, como XHR."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-070", "pregunta": "¿Qué es FTP?", "respuestas": ["Protocolo seguro para la transmisión de datos en la web.", "Protocolo de transferencia de archivos.", "Lenguaje de marcado para la estructura de páginas web.", " Lenguaje de hojas de estilo que se utiliza para definir la presentación de los documentos HTML."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-071", "pregunta": "De entre las siguientes opciones, ¿Cuál de ellas caracteriza a la WWW?", "respuestas": ["Que es un protocolo elaborado por la W3C.", "Su protocolo de capa de aplicación, el HTTP.", "El uso de el lenguaje HTML para el intercambio de datos entre aplicaciones.", "Su protocolo de capa de transporte. el TCP."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-072", "pregunta": "¿Cuál de los siguientes lenguajes de programación no pertenece al lado del cliente?", "respuestas": ["JavaScript.", "Java.", "HTML.", "CSS."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-073", "pregunta": "¿Cuál de estas instrucciones sirve para declarar una variable con valor de cadena en JavaScript?", "respuestas": ["var", "Todas las anteriores son correctas", "let ", "const"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-074", "pregunta": "¿Para qué se utiliza typeMismatch en JavaScript?", "respuestas": ["typeMismatch no forma parte del lenguaje de JavaScript.", "Devuelve verdadero si la entrada no se adapta al tipo de dato requerido en un control de formulario.", "Devuelve verdadero si el tipo de datos especificado en un formulario no existe.", "Para devolver un mensaje con las restricciones no satisfechas por un control de formulario."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-075", "pregunta": "¿Cuál es el intérprete del lenguaje PHP?", "respuestas": ["Depende del IDE que usemos", "php.exe", "<?php.", "php.validate.executablePath"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-076", "pregunta": "¿Cuál es la función de la sentencia while?", "respuestas": ["Ejecutar un bloque de código un número determinado de veces.", "Ejecutar un bloque de código mientras se cumpla una condición.", "Ejecutar un bloque de código al menos una vez, y mientras se cumpla una condición.", "Ejecutar un bloque de código sólo si se cumple una condición."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-077", "pregunta": "¿Con qué instrucción se define una función de usuario?", "respuestas": ["return nombre_función($valor)", "function nombre_función(arg_1, arg_2, ...., arg_n)", "function suma($a, $b)", "function(a, b,...,n)"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-078", "pregunta": "¿Cuál de entre las siguientes opciones podemos utilizar para manejar, en un script PHP, las variables de sesión?", "respuestas": ["Una variable de sesión definida por el usuario.", " La matriz de superglobal $_SESSION.", "Una cookie de ID de sesión.", "No es posible manejar las variables de sesión desde PHP."], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-079", "pregunta": "Sabiendo que la sentencia para eliminar una tabla de la base de datos es DROP TABLE nombre_de_tabla, ¿Qué consulta eliminaría, en PHP, mitabla?", "respuestas": ["query($consulta) = \"DROP TABLE mitabla\";", "Ninguna es correcta.", "$consulta = \"DROP TABLE mitabla;\"", "$consulta = DROP TABLE mitabla;"], "correcta": 1},
        {"id": "iaw-asir-jaycee-original-080", "pregunta": "¿Qué significa HTML?", "respuestas": ["HyperText Main Language.", "HyperText Machine Language.", "HyperText Markup Language.", "HyperTool Markup Language."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-081", "pregunta": "¿Qué etiqueta HTML se usa para definir un párrafo?", "respuestas": ["<div>", "<section>", "<p>", "<text>"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-082", "pregunta": "¿Cuál de los siguientes no es un tipo de selector CSS?", "respuestas": ["Selector de ID", "Selector de atributo", "Selector de estado", "Selector de clase"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-083", "pregunta": "¿Cuál es una de las principales ventajas de las aplicaciones de ofimática web?", "respuestas": ["Son incompatibles con diferentes sistemas operativos.", "Requieren instalación local.", " Permiten el trabajo colaborativo en tiempo real.", "No ofrecen actualizaciones."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-084", "pregunta": "¿Qué selector CSS se usaría para aplicar estilos a todos los elementos de una clase específica?", "respuestas": ["*miClase", "#miClase", ".miClase", "miClase"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-085", "pregunta": "¿A qué formatos es posible exportar los documentos creados en Hojas de cálculo de Google?", "respuestas": ["CSH", "PPTX", "PDF, XLSX y CSV", "ODT"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-086", "pregunta": "¿Cuál es la etiqueta correcta para iniciar una lista desordenada en HTML?", "respuestas": ["<list>", "<ol>", "<ul>", "<li>"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-087", "pregunta": "¿Cuál es la función principal de ODBC?", "respuestas": ["Convertir scripts PHP en sentencias SQL.", "Cifrar datos para su almacenamiento en bases de datos.", "Permitir a los clientes realizar consultas al servidor y obtener los resultados.", "Proporcionar una interfaz de usuario para bases de datos."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-088", "pregunta": "¿Cuál es un popular servidor web de código abierto", "respuestas": ["Internet Explorer ", "Safari", "Apache", "Microsoft IIS"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-089", "pregunta": "En el contexto de la programación orientada a objetos (POO) en PHP, ¿Cuál de las siguientes afirmaciones es verdadera sobre elementos de POO?", "respuestas": ["Una clase es una instancia de un objeto.", "La herencia en PHP no permite crear nuevas clases basadas en otras ya existentes.", "Las clases abstractas no se pueden instanciar, pero pueden servir como plantillas para otras clases.", "La encapsulación en PHP no permite proteger datos y métodos dentro de un objeto del acceso externo."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-090", "pregunta": "HTTPS que diferencias hay con respecto a HTTP", "respuestas": ["Ninguna.", "Es una versión extendida.", "HTTPS es una extensión segura de este protocolo.", "HTTP es una versión mejorada."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-091", "pregunta": "Definición de CMS", "respuestas": ["Content Manager Systems.", "Content message Systems.", "Content Management Systems.", "Content Management Server."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-092", "pregunta": "¿Qué es Joomla!?", "respuestas": ["Ninguna es correcta.", "Basado en PHP, Java y Apache, es gratuito y de código cerrado.", "Basado en PHP, MySQL y Apache, es gratuito y de código abierto.", "Basado en Java, MySQL y Apache, es de pago y de código abierto."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-093", "pregunta": "¿Qué usaría php para usar mail?", "respuestas": ["Ninguna es correcta.", "MallerPHP.", "phpmailer.", "MasterMailer."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-094", "pregunta": "¿Qué no se debe almacenar en cookies?", "respuestas": ["Cualquier dato.", "Ninguna es correcta.", "Contraseñas.", "Información de cualquier tipo."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-095", "pregunta": "Función de la W3C", "respuestas": ["Conectar usuarios.", "Creación de base de datos.", "La creación de estándar y protocolos.", "Todas son correctas."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-096", "pregunta": "Motor de búsqueda en Google", "respuestas": [" WSUS", "Meet", "CSE (custom search engine)", "Wmic."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-097", "pregunta": "¿En qué lenguaje se basaba SVG?", "respuestas": ["CSS", "Java", "XML", "Phyton"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-098", "pregunta": "Desventaja que tenía los SWF", "respuestas": ["Problemas con la red.", "Menor capacidad.", "Problemas de compatibilidad y seguridad.", "Todas son correctas."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-099", "pregunta": "¿Qué significa ODBC?", "respuestas": ["Open Domain Base Custom", "Open Dynamic Base Center", "Open Data Base Connectivity", "Open Data Base Center"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-100", "pregunta": "¿Qué significa PHP?", "respuestas": ["Ninguna es correcta", "Procesado de hipertexto", "Preprocesado de hipertexto", "Procesador de mail"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-101", "pregunta": "¿Cuál es el significado de LAMP?", "respuestas": ["Ninguna es correcta", "Linux ASF MySQL PHP", "Linux Apache Mysql y PHP", "Linux Apache Mysql Python"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-102", "pregunta": "¿Cómo se crea una base de datos en php?", "respuestas": ["PhollyPhp", "phpcreate", "PhpMyAdmin", "Ninguna es correcta"], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-103", "pregunta": "¿Qué no se puede hacer en Javascript?", "respuestas": ["Ejecutar operaciones de red fuera del navegador.", "Acceder directamente al sistema de archivos.", "Todas son correctas.", "Acceder a hardware de bajo nivel."], "correcta": 2},
        {"id": "iaw-asir-jaycee-original-104", "pregunta": "¿Dónde se guardan las variables en PHP?", "respuestas": ["En el servidor.", "En la nube.", "En diferentes lugares dependiendo de su uso.", "En el navegador web."], "correcta": 2}
      ]
    },
    {
      "id": "iaw-ilerna-yomismo-original",
      "asignaturaId": "iaw",
      "titulo": "Ilerna - ASIR - Implantación de aplicaciones web · yomismo",
      "descripcion": "Banco original de Daypo con la clave de corrección de su autor.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de yomismo",
        "url": "https://www.daypo.com/ilerna-asir-implantacion-aplicaciones-web.html"
      },
      "preguntas": [
        {"id": "iaw-ilerna-yomismo-original-001", "pregunta": "¿Qué tipo de aplicación web ofrece páginas que permiten interactuar con ellas para obtener un resultado determinado?", "respuestas": ["Dinámica", "Estática", "Spa", "Multi-página"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-002", "pregunta": "¿En qué tipo de arquitectura cliente-servidor los servicios ofrecidos a los clientes pueden ser asumidos por diferentes servidores?", "respuestas": ["Arquitectura de tres niveles", "Arquitectura de dos niveles", "Arquitectura híbrida", "Arquitectura distribuida"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-003", "pregunta": "¿Cuáles son los servidores web de código abierto más populares?", "respuestas": ["Apache y Nginx", "Apache y Tomcat", "Filezilla y Nginx", "Solo Apache"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-004", "pregunta": "¿Qué sistema gestor de contenidos tiene como principal ventaja sobre el resto su gran facilidad de instalación y administración, y un extensísimo catálogo de complementos?", "respuestas": ["WordPress", "Joomla", "FreeCMS Editor", "Tiki"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-005", "pregunta": "¿Cómo se denominan las aplicaciones web que permiten a los usuarios sin grandes conocimientos informáticos crear sitios web y organizar sus contenidos de una forma rápida y sencilla?", "respuestas": ["Sistemas Gestores de Contenidos (CMS)", "Sistemas Creadores de Contenido (CCS)", "Sistemas Manipuladores de Contenido (CMS)", "Sistemas Gestores de Conocimiento (CMS)"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-006", "pregunta": "¿Cuál es el CMS más utilizado en la actualidad?", "respuestas": ["WordPress", "Joomla!", "Moodle", "Tiki"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-007", "pregunta": "¿En qué grupo se clasifican los sistemas gestores de contenidos WordPress, Joomla! o Drupal?", "respuestas": ["Propósito general", "Aprendizaje", "Comercio electrónico", "Blogs"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-008", "pregunta": "¿En cuántos grupos se pueden clasificar los sistemas gestores de contenidos?", "respuestas": ["En 6 grupos: Blogs, Wikis, Comercio electrónico, Aprendizaje, Foros y Propósito general.", "En 4 grupos: De propósito general, Aprendizaje, Foros y  Comercio electrónico.", "En 3 grupos: Propósito general,  Comercio electrónico y Aprendizaje.", "En 2 grupos: Libres y de código abierto, como Wordpress, y de Pago como PrestaShop."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-009", "pregunta": "¿Cuál es el CMS que ocupa la segunda posición en popularidad en la actualidad?", "respuestas": ["Joomla!", "Wordpress", "Drupal", "Tiki"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-010", "pregunta": "¿Cómo se denomina el procesador de textos de Google?", "respuestas": ["Documentos", "Word", "Docs", "Write"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-011", "pregunta": "¿Cómo se denomina la aplicación de Microsoft para llevar a cabo colaboraciones mediante reuniones?", "respuestas": ["Microsoft Teams", "Meets 365", "MS Zoom", "GoToMeeting"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-012", "pregunta": "¿Qué servicio de Google permite integrar un motor de búsqueda personalizado?", "respuestas": ["Custom Search Engine (CSE)", "Google Search Environment (GSE)", "Engine Custom Search (ECS)", "Capacitive Search Environment (CSE)"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-013", "pregunta": "¿Qué función PHP se utiliza para recorrer el resultado de una consulta SQL dentro de un documento HTML?", "respuestas": ["mysqli_fetch_array", "mysqli_query", "mysqli_connect", "mysqli_fetch_assoc"], "correcta": 3, "explicacion": "Nota del autor en Daypo — Tanto fetch_array como fetch_assoc son formas válidas para recorrer el resultado de una consulta. Las dos formas aparecen en el libro. Sin embargo, fetch_assoc aparece en los ejemplos de las pp 149 y 154."},
        {"id": "iaw-ilerna-yomismo-original-014", "pregunta": "¿Cuáles son las principales características del lenguaje PHP?", "respuestas": ["Dinámico, interpretado, embebible en HTML, soporta programación orientada a objetos", "Dinámico, interpretado, embebible en HTML pero no soporta programación orientada a objetos", "Estático, interpretado, embebible en HTML, soporta programación orientada a objetos", "Estático, interpretado, embebible en HTML, pero soporta programación orientada a objetos"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-015", "pregunta": "¿Qué matriz superglobal se utiliza en PHP para contener datos enviados a través de un formulario?", "respuestas": ["$_POST", "$_GET", "$_FILES", "$_REQUEST"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-016", "pregunta": "¿Cuál es la función de un conector en las aplicaciones web?", "respuestas": ["Acceder a diferentes fuentes de datos", "Encargarse del almacenamiento local en el cliente", "Conectar la aplicación con internet", "Establecer la comunicación entre varias aplicaciones web"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-017", "pregunta": "¿Cómo se denomina la técnica que ofrece una capa de abstracción entre el código del lado del servidor y la base de datos, asignando las tablas de la base de datos a modelos orientados a objetos?", "respuestas": ["ORM", "ODBC", "DOM", "ROM"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-018", "pregunta": "¿Cuál es la función de los Data Source Names (DSN) en ODBC?", "respuestas": ["Proporcionar una cadena para referenciar bases de datos y controladores de BBDD", "Almacenar los valores de conexión entre la BBDD y la aplicación web", "Realizar la comunicación entre la aplicación web y la BBDD", "Como su nombre indica, almacena los nombres de los orígenes de datos para usarlos cuando corresponda."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-019", "pregunta": "¿Qué lenguaje de marcas se utiliza para presentar documentos web en un navegador?", "respuestas": ["HTML", "XML", "CSS", "HTTP"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-020", "pregunta": "¿Cuáles son los formatos de archivo que se utilizan en animación web para gráficos?", "respuestas": ["SVG, SWF", "GIF, SGV", "Sólo CVG", "SWG, GIF"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-021", "pregunta": "¿Cuál es el formato propietario de imagen de Adobe para animaciones 3D y elementos multimedia que requiere el plugin Flash?", "respuestas": ["SWF", "SWG", "GIF", "SVG"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-022", "pregunta": "¿Cuál es el elemento imprescindible para lenguajes como JavaScript para proporcionarle la noción de documento web?", "respuestas": ["DOM", "CSS", "HTML", "ORM"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-023", "pregunta": "¿Cuál es la línea que se utiliza para enlazar un documento HTML con un archivo JavaScript?", "respuestas": ["<script src=\"archivo.js\"></script>", "<script src=\"archivo.js\"><script>", "<script src=archivo.js></script>", "<script “src=archivo.js\"></script>"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-024", "pregunta": "¿Cuáles son los bloques básicos que conforman la sintaxis del lenguaje JavaScript?", "respuestas": ["Comentarios, Variables, Operadores matemáticos, Condiciones, Funciones, Eventos.", "Variables,  Funciones, Procedimientos y Eventos.", "Comentarios, Variables, Funciones, Clases, Procedimientos y Eventos.", "Comentarios, Operadores matemáticos, Condicionales, Funciones, Eventos."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-025", "pregunta": "¿Cómo se denominan los archivos de texto que se pueden guardar en el ordenador del usuario y que sirven para conservar datos entre sesiones?", "respuestas": ["Cookies", "Archivos temporales.", "Session_files", "Web Token"], "correcta": 0, "explicacion": "Nota del autor en Daypo — Para administrar las cookies (archivos de texto que se pueden guardar en el ordenador del usuario, y que sirven para conservar datos entre sesiones), en PHP se cuenta con la función setcookie()."},
        {"id": "iaw-ilerna-yomismo-original-026", "pregunta": "¿El lenguaje PHP guarda los identificadores de sesión?", "respuestas": ["En la matriz superglobal $_SESSION", "En la matriz superglobal $_COOKIE", "En la matriz superglobal $_REQUEST", "En la matriz superglobal $_FILES"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-027", "pregunta": "¿Qué protocolo no seguro que se encarga de transmitir los hipermedios?", "respuestas": ["SMTP", "HTTP", "HTTPS", "FTP"], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-028", "pregunta": "¿Qué matriz superglobal contiene datos almacenados en las cookies del usuario?", "respuestas": ["$_COOKIE", "$_REQUEST", "$_FILES", "$_SESSION"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-029", "pregunta": "¿Cómo se llama la hoja de cálculos de Microsoft 365?", "respuestas": ["Excel", "Calc", "Sheets", "Spreadsheet"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-030", "pregunta": "En una arquitectura cliente-servidor 3 niveles ¿qué corresponde al nivel 2 y al nivel 3?", "respuestas": ["El nivel 2 corresponde al Servidor de Aplicaciones y el 3 al cliente", "El nivel 2 corresponde al Servidor de Datos y el nivel 3 al Servidor de Aplicaciones", "El nivel 2 corresponde al Servidor de Aplicaciones y el 3 al Servidor de Datos", "El nivel 2 corresponde al servidos de Datos y el 3 al cliente."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-031", "pregunta": "Un texto hipermedio es …", "respuestas": ["Un tipo de contenido digital que combina texto, imágenes, audio, video, enlaces y otros medios interactivos", "Un texto con un enlace a otra página web", "El texto que proporciona información extra a una imagen, un gráfico o un video.", "Hipermedio no existe. Se denomina hipertexto y es un texto con el que el lector puede interactuar."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-032", "pregunta": "Qué se usa para mostrar avisos en una ventana en JavaScript", "respuestas": ["alert(); Por ejemplo: alert(\"Hola mundo\");", "echo(); Por ejemplo: echo(\"Hola mundo\");", "print (); Por ejemplo: print(\"Hola mundo\");", "console.log ()  Por ejemplo: console.log(\"Hola mundo\");"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-033", "pregunta": "¿Con qué otro nombre se conoce a la lógica programada usada en una aplicación web?", "respuestas": ["Lógica de negocio", "Lógica de programación", "Lógica dinámica", "Lógica cliente-servidor"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-034", "pregunta": "En una estructura de cliente - servidor ¿qué corresponde con el primer nivel?", "respuestas": ["El primer nivel corresponde al cliente", "El primer nivel corresponde al servidor de aplicaciones", "El primer nivel corresponde al servidor de datos", "El primer nivel corresponde al servidor. El cliente es el nivel 0 ya que no lo podemos controlar."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-035", "pregunta": "¿Qué técnica es la recomendada para la captura de eventos, en JavaScript, para aquellos objetos que puedan activar un evento?", "respuestas": ["Utilizar el método addEventListener()", "Definir funciones de evento como onclick=\"miFuncion()\"", "Utilizar el método onEvent() del objeto document.", "Utilizar el método attachEvent()"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-036", "pregunta": "En una arquitectura cliente-servidor los servicios están?", "respuestas": ["comprimidos", "centralizados", "distribuidos", "descentralizados"], "correcta": 1, "explicacion": "Nota del autor en Daypo — Están centralizados porque son más fáciles de implementar y administrar."},
        {"id": "iaw-ilerna-yomismo-original-037", "pregunta": "En una arquitectura cliente-servidor las aplicaciones están?", "respuestas": ["comprimidos", "centralizados", "distribuidos", "descentralizados"], "correcta": 2, "explicacion": "Nota del autor en Daypo — Es distribuida porque las tareas que típicamente realizan las aplicaciones de escritorio, quedan repartidas entre una máquina donde se almacena el código (el servidor) y una o varias máquinas desde donde se realizan las peticiones desde una interfaz remota (los clientes)."},
        {"id": "iaw-ilerna-yomismo-original-038", "pregunta": "¿Cómo se denominan los lenguajes cuya sintaxis se basa en la identificación de diferentes elementos del documento mediante el uso de elementos delimitadores o marcas, como <p> o <h1>?", "respuestas": ["Lenguajes de script", "Lenguajes compilados", "Lenguajes de consulta", "Lenguajes de marcas"], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-039", "pregunta": "En una arquitectura de tres niveles, ¿a qué nivel corresponde el servidor de aplicaciones que verifica la identidad de un usuario y procesa transacciones en una aplicación de banca en línea?", "respuestas": ["Nivel de presentación.", "Nivel de lógica de negocio.", "Nivel de datos.", "Nivel de cliente."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-040", "pregunta": "¿Cuál es la función principal del cliente en el modelo de arquitectura cliente-servidor?", "respuestas": ["Esperar pasivamente las conexiones y procesar solicitudes.", "Almacenar y gestionar la base de datos central.", "Iniciar comunicaciones con los servidores y presentar una interfaz a los usuarios finales.", "Controlar el acceso a los recursos y priorizar las peticiones."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-041", "pregunta": "¿Qué tipo de aplicación web es phpBB?", "respuestas": ["Un blog para publicación periódica de contenidos.", "Un CMS de comercio electrónico para tiendas en línea.", "Una aplicación de foro para discusiones en línea organizadas por temas.", "Una wiki para la creación colaborativa de páginas de contenido."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-042", "pregunta": "¿Cuál de los siguientes NO es un tipo de aplicación web según la forma de presentación de los datos?", "respuestas": ["Estática.", "Dinámica.", "De servidor dedicado.", "De página única (SPA)."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-043", "pregunta": "¿Qué tecnología es fundamental para que una Aplicación de Página Única (SPA) pueda actualizar partes de la página sin necesidad de recargarla completamente?", "respuestas": ["HTML.", "CSS.", "AJAX.", "CGI."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-044", "pregunta": "¿Cuál es la organización responsable de desarrollar los protocolos y marcar las líneas de trabajo para la evolución a largo plazo de la World Wide Web (WWW)?", "respuestas": ["ISO (International Organization for Standardization).", "W3C (World Wide Web Consortium).", "IEEE (Institute of Electrical and Electronics Engineers).", "IETF (Internet Engineering Task Force)."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-045", "pregunta": "¿Qué se entiende por hipermedia en el contexto de la web?", "respuestas": ["Un tipo de servidor web optimizado para contenido multimedia.", "Un texto que incluye únicamente enlaces a otros textos.", "Nodos de datos que tradicionalmente contenían hipertextos y que ahora incluyen elementos multimedia como imágenes, vídeos y animaciones, así como fragmentos de código ejecutable.", "Un protocolo de transferencia de archivos multimedia."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-046", "pregunta": "¿En qué año fue creado el lenguaje PHP por Rasmus Lerdorf?", "respuestas": ["1990.", "1994.", "1998.", "2001."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-047", "pregunta": "Si se utiliza el servidor web de desarrollo embebido de PHP con el comando php -S localhost:8000, ¿qué puerto se está utilizando?", "respuestas": ["80.", "443.", "3306.", "8000."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-048", "pregunta": "¿Cómo se cambia el puerto de escucha por defecto del servidor web Apache?", "respuestas": ["Modificando la variable Port en el archivo php.ini.", "Editando la directiva Listen en el archivo de configuración httpd.conf.", "Cambiando la configuración del puerto en el panel de control de XAMPP únicamente.", "Ejecutando un comando PHP específico en la terminal."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-049", "pregunta": "¿Cuál es el puerto TCP por defecto utilizado por MariaDB (y MySQL) para las conexiones?", "respuestas": ["80.", "443.", "3306.", "8000."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-050", "pregunta": "¿Cómo se incrusta código PHP dentro de un documento HTML?", "respuestas": ["Usando las etiquetas <script type=\"text/php\">...</script>", "Mediante las etiquetas <?php  ...  ?>", "Con las etiquetas <phpcode> ... </phpcode>", "Utilizando comentarios HTML especiales ``."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-051", "pregunta": "¿Cuál es el propósito principal de la pila de software WAMP?", "respuestas": ["Permitir la ejecución de aplicaciones Java en Windows.", "Proporcionar un entorno de desarrollo web local en Windows, incluyendo Apache, MySQL y PHP.", "Ofrecer herramientas de diseño gráfico para desarrolladores web en Windows.", "Gestionar la seguridad de las conexiones de red en servidores Windows."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-052", "pregunta": "¿Qué representa la letra \"M\" en las pilas de software LAMP y WAMP?", "respuestas": ["Microsoft.", "Middleware.", "MariaDB.", "MySQL."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-053", "pregunta": "¿Para qué se utiliza la matriz superglobal $_SESSION en PHP?", "respuestas": ["Para acceder a los datos enviados mediante el método GET.", "Para recuperar información sobre los archivos subidos al servidor.", "Para almacenar y mantener información del usuario a través de múltiples páginas durante una sesión.", "Para acceder a las cookies almacenadas en el navegador del cliente."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-054", "pregunta": "¿Qué es un Sistema de Gestión de Contenidos (CMS)?", "respuestas": ["Un lenguaje de programación para crear interfaces de usuario.", "Una aplicación web que permite crear, editar y administrar contenidos de un sitio web sin necesidad de conocimientos avanzados de programación.", "Un tipo de base de datos optimizada para contenido multimedia.", "Un protocolo de red para la transferencia segura de contenidos."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-055", "pregunta": "¿Cuál de los siguientes CMS está especialmente orientado al comercio electrónico?", "respuestas": ["WordPress.", "Moodle.", "Magento.", "phpBB."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-056", "pregunta": "¿Cuál NO es una ventaja de usar WordPress como CMS?", "respuestas": ["Facilidad de uso y configuración.", "Requiere conocimientos avanzados de programación para tareas básicas.", "Amplia comunidad y gran cantidad de temas y plugins.", "Es adecuado para blogs, sitios corporativos y es \"SEO friendly\"."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-057", "pregunta": "¿Cuál de los siguientes es un lenguaje de script que se ejecuta principalmente en el lado del cliente (navegador web)?", "respuestas": ["PHP.", "Ruby on Rails.", "JavaScript.", "Python."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-058", "pregunta": "¿Cómo puede JavaScript en un navegador web detectar si se encuentra en un entorno de navegador?", "respuestas": ["Verificando la velocidad de la conexión a internet.", "Intentando acceder a archivos locales del sistema.", "Comprobando la existencia de objetos globales como window y document.", "Consultando una API específica del servidor."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-059", "pregunta": "En JavaScript, ¿qué es un \"escuchador de eventos\" (event listener)?", "respuestas": ["Una variable que almacena el último evento ocurrido.", "Una función que se ejecuta automáticamente cada pocos segundos.", "Un mecanismo que está pendiente de la detección de un evento específico (como un clic) para ejecutar un código como respuesta.", "Un comentario especial en el código que describe los eventos posibles."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-060", "pregunta": "¿Cuál es la principal diferencia entre los métodos HTTP GET y POST?", "respuestas": ["GET se usa para enviar datos y POST para recibirlos.", "GET es más seguro que POST porque cifra los datos.", "GET envía los datos en la URL, mientras que POST los envía en el cuerpo de la solicitud.", "POST solo puede enviar texto, mientras que GET puede enviar cualquier tipo de dato."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-061", "pregunta": "¿Qué significa SVG?", "respuestas": ["Static Vector Graphics.", "Scalable Vector Graphics.", "Scripted Visual Graphics.", "Standard Video Graphics."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-062", "pregunta": "¿Qué es ORM (Object-Relational Mapping)?", "respuestas": ["Un tipo de base de datos NoSQL.", "Un lenguaje de consulta específico para bases de datos orientadas a objetos.", "Una técnica que ofrece una capa de abstracción entre el código del lado del servidor y la base de datos, asignando tablas de la BD a modelos orientados a objetos.", "Un protocolo de seguridad para la conexión a bases de datos."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-063", "pregunta": "¿Qué significa ODBC y cuál es su propósito principal?", "respuestas": ["Object Database Connector; conectar bases de datos orientadas a objetos.", "Online Data Backup and Control; realizar copias de seguridad de datos en línea.", "Open Database Connectivity; permitir a las aplicaciones acceder a diversas bases de datos de manera estándar e independiente del SGBD.", "Optimized Data Buffer Cache; mejorar el rendimiento de las consultas a bases de datos."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-064", "pregunta": "¿Cuál de las siguientes aplicaciones es la solución de Microsoft para videollamadas y colaboración en equipo, comparable a Google Meet?", "respuestas": ["Microsoft Word.", "Microsoft OneDrive.", "Microsoft Teams.", "Microsoft Access."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-065", "pregunta": "¿Cómo se selecciona un elemento HTML específico que tiene el atributo id=\"encabezadoPrincipal\" utilizando CSS?", "respuestas": [".encabezadoPrincipal { ... }.", "*encabezadoPrincipal { ... }.", "#encabezadoPrincipal { ... }.", "element[id=encabezadoPrincipal] { ... }."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-066", "pregunta": "¿Cuál es una función principal de la organización IETF (Internet Engineering Task Force)?", "respuestas": ["Diseñar y fabricar hardware de red.", "Desarrollar y promover estándares de Internet, como TCP/IP.", "Regular el contenido publicado en la World Wide Web.", "Ofrecer certificaciones profesionales para administradores de sistemas."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-067", "pregunta": "De las siguientes aplicaciones de almacenamiento en la nube, ¿cuál de ellas ofrece la posibilidad de almacenamiento ilimitado en algunos de sus planes?", "respuestas": ["OneDrive.", "Dropbox.", "Google Drive.", "Todas las anteriores ofrecen almacenamiento ilimitado en sus planes de pago."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-068", "pregunta": "En CSS, ¿cuál es la diferencia fundamental entre padding y margin en el modelo de caja?", "respuestas": ["padding es el espacio fuera del borde, y margin es el espacio entre el borde y el contenido.", "padding es el espacio entre el contenido y el borde, mientras que margin es el espacio exterior al borde, separándolo de otros elementos.", "padding define el grosor del borde, y margin el color del contenido.", "padding solo se aplica a imágenes, y margin solo a texto."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-069", "pregunta": "¿Qué significa la \"C\" en CSS?", "respuestas": ["Computer.", "Content.", "Cascading (En cascada).", "Creative."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-070", "pregunta": "Según los apuntes, ¿cuántos grandes grupos principales de CMS se pueden identificar según el propósito al que van orientados?", "respuestas": ["3.", "4.", "5.", "6."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-071", "pregunta": "¿A qué tipo de CMS pertenecen Joomla! y WordPress según los apuntes?", "respuestas": ["Blogs exclusivamente.", "Comercio electrónico.", "Aprendizaje (LMS).", "Propósito general."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-072", "pregunta": "¿Cuál es el CMS más utilizado actualmente y cuál ocupa el segundo lugar en popularidad?", "respuestas": ["Más usado: Joomla!, Segundo: WordPress.", "Más usado: Drupal, Segundo: Joomla!.", "Más usado: WordPress, Segundo: Joomla!.", "Más usado: WordPress, Segundo: Drupal."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-073", "pregunta": "¿A qué tipo de CMS pertenecen plataformas como Canvas o Moodle?", "respuestas": ["CMS de propósito general.", "CMS para comercio electrónico.", "CMS educativos.", "CMS empresariales."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-074", "pregunta": "¿A qué suite de ofimática web pertenece la aplicación de hojas de cálculo Excel?", "respuestas": ["Google Workspace.", "Microsoft 365.", "LibreOffice Online.", "Apache OpenOffice Online."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-075", "pregunta": "¿Cuál es el servicio de almacenamiento en la nube proporcionado por Microsoft e integrado con Microsoft 365?", "respuestas": ["Google Drive.", "Dropbox.", "iCloud.", "OneDrive."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-076", "pregunta": "En las pilas de software para servidores web, ¿qué representa la letra \"A\" en LAMP?", "respuestas": ["Application.", "Apache.", "Admin.", "AJAX."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-077", "pregunta": "En las pilas de software para servidores web, ¿qué representa la letra \"W\" en WAMP?", "respuestas": ["Web.", "WordPress.", "Windows.", "Workstation."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-078", "pregunta": "En PHP, ¿cómo se denomina a las variables predefinidas que están disponibles en todos los ámbitos a lo largo de un script, como $_GET o $_SESSION?", "respuestas": ["Variables locales.", "Variables de entorno.", "Constantes globales.", "Matrices superglobales."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-079", "pregunta": "En PHP, ¿qué operador se utiliza para acceder a métodos y propiedades de un objeto?", "respuestas": [". (punto).", ":: (doble dos puntos).", "-> (flecha).", "=> (doble flecha)."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-080", "pregunta": "¿Qué etiquetas HTML se utilizan para crear una fila y una celda de datos dentro de una tabla, respectivamente?", "respuestas": ["Fila: <row>, Celda: <cell>.", "Fila: <tr>, Celda: <td>.", "Fila: <line>, Celda: <data>.", "Fila: <tf>, Celda: <tc>."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-081", "pregunta": "¿Cuál es una característica distintiva de la ejecución de los lenguajes de script?", "respuestas": ["Requieren un hardware especializado para su procesamiento.", "Solo pueden ejecutarse en el lado del cliente.", "Necesitan ser interpretados, línea tras línea, en tiempo de ejecución.", "Se compilan a código máquina antes de su ejecución."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-082", "pregunta": "¿Dónde se ejecutan principalmente los procedimientos almacenados en una arquitectura de base de datos?", "respuestas": ["En el navegador del cliente.", "En el servidor de aplicaciones.", "Directamente en el Sistema Gestor de Bases de Datos (SGBD) en el servidor de datos.", "En un servidor web intermedio."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-083", "pregunta": "¿En qué entorno está integrado y opera principalmente el DOM (Document Object Model)?", "respuestas": ["En el servidor de bases de datos.", "En el sistema operativo del servidor.", "En el navegador web del cliente.", "En el firmware del router."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-084", "pregunta": "Para una pequeña o mediana empresa con un sitio web que utiliza XAMPP, ¿cuál es el directorio por defecto donde Apache busca los archivos del sitio web (DocumentRoot)?", "respuestas": ["C:\\Apache\\web.", "C:\\xampp\\htdocs.", "C:\\Program Files\\Apache\\htdocs.", "C:\\Windows\\System32\\www."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-085", "pregunta": "¿Qué característica describe a una aplicación web \"de múltiples páginas\" respecto a su contenido?", "respuestas": ["Todo el contenido se carga en una única página HTML inicial.", "Los contenidos se dividen en diferentes páginas que pueden ser, a su vez, dinámicas o estáticas.", "Solo puede mostrar contenido estático distribuido en varias páginas.", "Siempre requiere AJAX para cargar nuevas páginas sin refrescar."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-086", "pregunta": "¿Cuál es la organización encargada de aprobar los estándares generales de Internet, mientras que el W3C se enfoca en los estándares específicos de la Web?", "respuestas": ["ISO (International Organization for Standardization).", "IEEE (Institute of Electrical and Electronics Engineers).", "IETF (Internet Engineering Task Force).", "ICANN (Internet Corporation for Assigned Names and Numbers)."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-087", "pregunta": "En el contexto de una instalación de servidor web en Windows para una pequeña o mediana empresa, si se prevé un alto volumen de peticiones concurrentes y bases de datos muy nutridas, ¿qué tipo de sistema operativo se suele preferir tradicionalmente en entornos empresariales de alta disponibilidad por su estabilidad y rendimiento?", "respuestas": ["macOS Server.", "Windows 10 Home.", "Una distribución de la familia Unix/Linux.", "Windows 10 Professional."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-088", "pregunta": "¿Cuál de las siguientes opciones describe una técnica para integrar una base de datos con scripts de servidor, que consiste en escribir bloques de sentencias SQL almacenados en la base de datos y ejecutarlos llamándolos por su nombre?", "respuestas": ["ORM (Object-Relational Mapping).", "Agrupación de conexiones (Connection Pooling).", "Procedimientos almacenados.", "Almacenamiento en caché (Caching)."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-089", "pregunta": "En el contexto de las aplicaciones web, ¿cómo se denomina comúnmente a la lógica programada que procesa las órdenes de los usuarios y maneja las reglas específicas de la operativa o tareas que realiza la aplicación?", "respuestas": ["Lógica de presentación.", "Lógica de cliente.", "Lógica de negocio.", "Lógica de datos."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-090", "pregunta": "En el contexto de la recepción de datos en un script PHP desde un formulario HTML, ¿para qué se utilizan principalmente las matrices superglobales $_GET y $_POST?", "respuestas": ["Para definir el estilo visual del formulario y sus campos.", "Para almacenar funciones de PHP que se ejecutarán en el servidor.", "Para acceder a los datos enviados por el cliente al servidor a través de la URL (GET) o en el cuerpo de la solicitud (POST).", "Para gestionar directamente las conexiones ODBC a la base de datos."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-091", "pregunta": "¿Cuál de las siguientes opciones describe una técnica de optimización para aplicaciones web que consiste en guardar temporalmente los datos a los que se accede con frecuencia para reducir el número de consultas directas a la base de datos?", "respuestas": ["ORM (Object-Relational Mapping).", "Procedimientos almacenados.", "Almacenamiento en caché (Caching).", "Agrupación de conexiones (Connection Pooling)."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-092", "pregunta": "¿Cómo se denomina la aplicación de procesamiento de textos equivalente a \"Word\" dentro de la suite de Google Workspace?", "respuestas": ["Google Writer.", "Google Docs (Documentos).", "Google Text.", "Google Pages."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-093", "pregunta": "¿Qué organización es la principal responsable de APROBAR los estándares de Internet, como los que definen los protocolos TCP/IP?", "respuestas": ["W3C (World Wide Web Consortium).", "IETF (Internet Engineering Task Force).", "IEEE (Institute of Electrical and Electronics Engineers).", "ISO (International Organization for Standardization)."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-094", "pregunta": "¿Cómo se denomina al conjunto de especificaciones que garantizan la utilización y el acceso universales a un servicio o conjunto de servicios dentro de la Red?", "respuestas": ["Protocolo de Comunicación.", "Estándar de Internet.", "Interfaz de Programación de Aplicaciones (API).", "Modelo de Referencia OSI."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-095", "pregunta": "En PHP, ¿qué matriz superglobal se utiliza para acceder a los datos enviados al script a través de parámetros en la URL?", "respuestas": ["$_POST.", "$_SESSION.", "$_FILES.", "$_GET."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-096", "pregunta": "¿Qué lenguaje se utiliza principalmente para definir la presentación y el estilo visual (colores, tipografía, espaciado) de documentos estructurados escritos en HTML o XML?", "respuestas": ["JavaScript.", "PHP.", "CSS (Cascading Style Sheets).", "SQL."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-097", "pregunta": "En el modelo de caja de CSS, ¿cómo se denomina al espacio opcional que se especifica para separar el borde de un elemento HTML de los límites de la página o de otros elementos adyacentes?", "respuestas": ["Padding (Relleno).", "Border (Borde).", "Content (Contenido).", "Margin (Margen)."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-098", "pregunta": "En PHP, ¿cuál de las siguientes instrucciones es comúnmente utilizada para mostrar o imprimir una cadena de caracteres (u otros valores) en la salida, por ejemplo, en una página web?", "respuestas": ["display().", "print.", "echo.", "render()."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-099", "pregunta": "¿A qué se refieren las siglas PHP en el contexto del desarrollo web?", "respuestas": ["Personal Home Page.", "Programming Hyperlinks Protocol.", "Hypertext Preprocessor (Preprocesador de Hipertexto).", "Procedural Hyperlink Parser."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-100", "pregunta": "En PHP, ¿qué palabra clave se utiliza para definir una función reutilizable de usuario?", "respuestas": ["def.", "method.", "procedure.", "function."], "correcta": 3},
        {"id": "iaw-ilerna-yomismo-original-101", "pregunta": "¿Cuál de las siguientes opciones enumera correctamente varias técnicas que se pueden emplear para integrar scripts de servidor (como PHP) con una base de datos?", "respuestas": ["Solo mediante el uso de archivos JSON y XML para el intercambio de datos.", "Exclusivamente a través de la API DOM y selectores CSS.", "Mediante consultas SQL directas, ORM (Object-Relational Mapping), procedimientos almacenados, agrupación de conexiones y almacenamiento en caché.", "Utilizando únicamente JavaScript del lado del cliente para acceder a la base de datos."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-102", "pregunta": "¿Qué sentencia SQL se utiliza comúnmente desde un script PHP para modificar o actualizar registros existentes en una tabla de una base de datos?", "respuestas": ["MODIFY.", "CHANGE.", "UPDATE.", "ALTER."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-103", "pregunta": "Desde un script PHP, ¿qué sentencia SQL se emplea para añadir nuevos registros a una tabla de una base de datos?", "respuestas": ["ADD RECORD.", "INSERT INTO.", "NEW ROW.", "CREATE DATA."], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-104", "pregunta": "En el contexto de ODBC (Open Database Connectivity), ¿cuál es la función principal de un DSN (Data Source Name)?", "respuestas": ["Cifrar los datos transferidos entre la aplicación y la base de datos.", "Almacenar una copia local de la base de datos para acceso offline.", "Proporcionar un nombre estandarizado que referencia a un anfitrión de base de datos y el controlador ODBC necesario para la conexión.", "Ejecutar consultas SQL complejas directamente desde el sistema operativo."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-105", "pregunta": "¿Cuál es el propósito principal de Drupal, similar a WordPress y Joomla?", "respuestas": ["Es un software de servidor de bases de datos.", "Es un lenguaje de programación para aplicaciones móviles.", "Es un Sistema de Gestión de Contenidos (CMS) de propósito general para crear y administrar sitios web.", "Es una herramienta de diseño gráfico para crear logotipos y banners."], "correcta": 2},
        {"id": "iaw-ilerna-yomismo-original-106", "pregunta": "¿Cuáles son los frameworks de php más usados?", "respuestas": ["Django, FastAPI , Flask", "symphony, laravel y codeigniter,", "React, Angular, Vue.js", "Flutter, React, Kotlin"], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-107", "pregunta": "¿Cómo se agregaría una imagen en php?", "respuestas": ["<image src=\"imagen.jpg\">", "<img src=\"imagen.jpg\" alt=\"Descripción de la imagen\">", "<image src=\"imagen.jpg\" alt=\"Descripción de la imagen\">", "<img>  src=\"imagen.jpg\" alt=\"Descripción de la imagen\" </img>"], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-108", "pregunta": "En una arquitectura cliente-servidor, ¿cómo es la distinción entre cliente y servidor, así como entre los distintos servidores?", "respuestas": ["Meramente lógica. Tanto cliente como los servidores pueden estar en la misma máquina.", "Meramente física. Cada uno de los tres niveles está separado físicamente para garantizar su seguridad.", "Mixta. Los servidores de aplicaciones y de datos pueden pertenecer a la misma máquina pero el cliente siempre debe ser una máquina diferente.", "No existe distinción entre cliente y servidor; ambos ejecutan el mismo tipo de procesos y roles simultáneamente."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-109", "pregunta": "¿Como se declaran las variables en Javascript?", "respuestas": ["let, const, var", "define, assign, set", "int, char, float", "Declare, Set, select"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-110", "pregunta": "En Documentos de Google aparecen dos desplegables predefinidos. ¿Cuáles son?", "respuestas": ["Estado del proyecto y estado de la revisión ", "Estado del proyecto y estado del documento", "Estado del documento y estado de la revisión", "Estado de la presentación y estado de la revisión"], "correcta": 0, "explicacion": "Nota del autor en Daypo — Página 96 del libro"},
        {"id": "iaw-ilerna-yomismo-original-111", "pregunta": "Desde un script PHP, ¿qué sentencia SQL se emplea para eliminar una tabla de una base de datos?", "respuestas": [" $consulta = \"DROP TABLE mitabla”;", " $consulta = \"DROP TABLE mitabla;”", "query($consulta) = \"DROP TABLE mitabla\";\n", "$consulta = DROP TABLE mitabla;"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-112", "pregunta": "En una instalación típica de XAMPP, ¿Qué puerto es el utilizado por defecto por Apache?", "respuestas": ["80", "3006", "21", "4043"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-113", "pregunta": "¿Cuál es la definición de Framework?", "respuestas": ["Es un conjunto de componentes de software que facilitan una forma estandarizada de desarrollar y estructurar el código de los programas.", "Es un lenguaje de programación usado para el desarrollo de páginas web.", "Es una biblioteca de funciones reutilizables que sólo se utiliza para el diseño gráfico y la interfaz de usuario.", "Es un entorno de desarrollo que proporciona servicios y recursos para automatizar la creación de páginas web"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-114", "pregunta": "¿Los servidores FTP pueden trabajar en dos modos?", "respuestas": ["Si. Activo, cuando el cliente envia su IP y puerto de entrada y queda a la espera de respuesta y Pasivo, cuando es el servidor el que anuncia su IP y abre un puerto propio.", "No. El servidor siempre espera que el cliente inicie la comunicación.", "No. El servidor siempre publica su IP y puerto de comunicación.", "Sí. En modo mixto, el servidor y el cliente negocian dinámicamente quién abre el puerto y quién espera la conexión."], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-115", "pregunta": "¿Cual era el nombre original del Javascript?", "respuestas": ["ECMAScript", "Mocha", "Oak", "Cup"], "correcta": 1},
        {"id": "iaw-ilerna-yomismo-original-116", "pregunta": "¿Conectar desde php con una base de datos,?", "respuestas": ["mysqli_connect(\"localhost\", \"usuario\", \"contraseña\", \"basedatos\")", "mysql_connect(\"localhost\", \"usuario\", \"contraseña\", \"basedatos\")", "mysql_open(\"localhost\", \"usuario\", \"contraseña\", \"basedatos\")", "mysqli_open(\"localhost\", \"usuario\", \"contraseña\", \"basedatos\")"], "correcta": 0},
        {"id": "iaw-ilerna-yomismo-original-117", "pregunta": "¿Qué lenguaje se desarrolló para el navegador Netscape Navigator con el fin de añadir interactividad a los sitios web?", "respuestas": ["Python", "JavaScript", "CSS", "HTML"], "correcta": 1}
      ]
    }
  ];
  for (const banco of bancosOriginales) {
    const indice = data.tests.findIndex((test) => test.id === banco.id);
    if (indice >= 0) data.tests[indice] = banco;
    else data.tests.push(banco);

    data.enlacesDaypo ??= [];
    const enlace = data.enlacesDaypo.find((item) => item.url === banco.fuente.url);
    if (enlace) {
      enlace.importado = true;
      enlace.preguntas = banco.preguntas.length;
    } else {
      data.enlacesDaypo.push({
        id: `daypo-${banco.id}`,
        asignaturaId: banco.asignaturaId,
        titulo: banco.titulo,
        preguntas: banco.preguntas.length,
        url: banco.fuente.url,
        importado: true
      });
    }
  }
})();
