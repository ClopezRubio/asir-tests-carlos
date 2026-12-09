window.ASIR_DATA = {
  asignaturas: [
    {
      id: "iso",
      codigo: "ISO",
      nombre: "Implantación de Sistemas Operativos",
      descripcion: "Instalación, dominios, servicios y administración de sistemas.",
      color: "#5b4cf0"
    },
    {
      id: "aso",
      codigo: "ASO",
      nombre: "Administración de Sistemas Operativos",
      descripcion: "Usuarios, procesos, almacenamiento y automatización.",
      color: "#087e8b"
    },
    {
      id: "fh",
      codigo: "FH",
      nombre: "Fundamentos de Hardware",
      descripcion: "Componentes, almacenamiento, mantenimiento y recuperación.",
      color: "#d97706"
    },
    {
      id: "gbd",
      codigo: "GBD",
      nombre: "Gestión de Bases de Datos",
      descripcion: "Modelos de datos, diseño relacional y lenguaje SQL.",
      color: "#0d9488"
    },
    {
      id: "asgbd",
      codigo: "ASGBD",
      nombre: "Administración de Sistemas Gestores de Bases de Datos",
      descripcion: "Instalación, configuración y administración de SGBD.",
      color: "#2563eb"
    },
    {
      id: "iaw",
      codigo: "IAW",
      nombre: "Implantación de Aplicaciones Web",
      descripcion: "Servidores web, PHP, despliegue y aplicaciones.",
      color: "#c2418c"
    }
  ],
  tests: [
    {
      id: "iso-examen-2026",
      asignaturaId: "iso",
      titulo: "Examen 2026 · Todas las RA",
      descripcion: "Primera importación depurada del test de ISO. Incluye preguntas sobre Linux, Windows, Active Directory, redes, licencias y almacenamiento.",
      fuente: {
        nombre: "Daypo · Rizeta",
        url: "https://www.daypo.com/implementacion-sistemas-operativos-iso-asir-ilerna-examen-2026.html#test"
      },
      actualizado: "9 noviembre 2026",
      preguntas: [
        {
          id: "iso-001",
          pregunta: "¿Qué instrucción de Linux se utiliza para modificar la prioridad de un proceso que ya está en ejecución?",
          respuestas: ["priority", "renice", "set-priority", "nice"],
          correcta: 1
        },
        {
          id: "iso-002",
          pregunta: "¿Qué ocurre cuando se establece una política de bloqueo de cuentas en un dominio?",
          respuestas: ["Las cuentas se eliminan automáticamente", "Se restablecen las contraseñas", "Las cuentas se bloquean tras un número definido de intentos fallidos", "Se desactivan los registros de inicio de sesión"],
          correcta: 2
        },
        {
          id: "iso-003",
          pregunta: "¿Qué tipo de licencia permite modificar y redistribuir el software bajo las mismas condiciones que el original?",
          respuestas: ["Licencia BSD", "Licencia por volumen", "Licencia OEM", "Licencia GPL"],
          correcta: 3
        },
        {
          id: "iso-004",
          pregunta: "¿Qué comando de Linux permite ver la lista de todos los procesos en ejecución?",
          respuestas: ["netstat", "top", "ls", "ps -e"],
          correcta: 3
        },
        {
          id: "iso-005",
          pregunta: "¿Qué instrucción de Linux envía una señal para forzar la terminación de un proceso?",
          respuestas: ["kill -9 PID", "stop PID", "exit PID", "terminate PID"],
          correcta: 0
        },
        {
          id: "iso-006",
          pregunta: "En una jerarquía de dominios, ¿qué es un subdominio?",
          respuestas: ["Un dominio sin controladores", "Un dominio desconectado de la red", "Un dominio que forma parte de otro dominio principal", "Un dominio exclusivo para usuarios remotos"],
          correcta: 2
        },
        {
          id: "iso-007",
          pregunta: "¿Cuál es la principal diferencia entre un grupo de trabajo y un dominio?",
          respuestas: ["El dominio solo funciona en redes locales", "Son iguales administrativamente", "El dominio centraliza el control de acceso", "El grupo de trabajo siempre es más seguro"],
          correcta: 2
        },
        {
          id: "iso-008",
          pregunta: "¿Qué protocolo se utiliza habitualmente para gestionar servicios de directorio en un dominio?",
          respuestas: ["IPX/SPX", "FTP", "HTTP", "LDAP"],
          correcta: 3
        },
        {
          id: "iso-009",
          pregunta: "¿Qué herramienta permite modificar las cuentas de equipo en Active Directory?",
          respuestas: ["Usuarios y Equipos de Active Directory (dsa.msc)", "Administrador de dispositivos", "Panel de control", "Administrador de tareas"],
          correcta: 0
        },
        {
          id: "iso-010",
          pregunta: "¿Cuál es el objetivo principal del proceso de arranque de un sistema operativo?",
          respuestas: ["Inicializar únicamente la BIOS", "Cargar el sistema operativo en memoria", "Ejecutar aplicaciones de usuario", "Comprobar la conexión de red"],
          correcta: 1
        },
        {
          id: "iso-011",
          pregunta: "¿Cómo se llama el almacén que contiene la configuración de arranque de Windows?",
          respuestas: ["system.cfg", "bootmgr", "grub.cfg", "BCD (Boot Configuration Data)"],
          correcta: 3
        },
        {
          id: "iso-012",
          pregunta: "¿Cuál es el nombre del proceso anfitrión de servicios en Windows?",
          respuestas: ["taskhost.exe", "svchost.exe", "services.exe", "processhost.exe"],
          correcta: 1
        },
        {
          id: "iso-013",
          pregunta: "¿Qué nombre recibe normalmente un servicio que se ejecuta en segundo plano en Linux?",
          respuestas: ["Contenedor", "Proceso", "Demonio", "Hilo"],
          correcta: 2
        },
        {
          id: "iso-014",
          pregunta: "¿Qué comando de Linux ofrece información general sobre el hardware conectado?",
          respuestas: ["lspci", "dmesg", "uname", "hwinfo"],
          correcta: 3
        },
        {
          id: "iso-015",
          pregunta: "¿Qué afirmación sobre las unidades organizativas (OU) de Active Directory es correcta?",
          respuestas: ["No pueden contener otros contenedores", "No permiten delegar administración", "Solo pueden contener usuarios", "Permiten organizar objetos y aplicar políticas de grupo"],
          correcta: 3
        },
        {
          id: "iso-016",
          pregunta: "¿Dónde se crean por defecto las cuentas de equipo en un dominio de Active Directory?",
          respuestas: ["En el contenedor Computers", "En Configuración avanzada", "En una OU elegida automáticamente", "En la papelera de reciclaje"],
          correcta: 0
        },
        {
          id: "iso-017",
          pregunta: "¿Desde qué complemento se utiliza el asistente para la delegación de control?",
          respuestas: ["Usuarios y Equipos de Active Directory", "Configuración del sistema", "Panel de control", "Administrador de tareas"],
          correcta: 0
        },
        {
          id: "iso-018",
          pregunta: "En monitorización del rendimiento, ¿qué significa el término umbral?",
          respuestas: ["Límite establecido para activar una alerta", "Promedio de uso de recursos", "Registro de eventos críticos", "Valor mínimo de una función"],
          correcta: 0
        },
        {
          id: "iso-019",
          pregunta: "¿Qué función tiene el Visor de eventos de Windows?",
          respuestas: ["Registrar y mostrar sucesos del sistema", "Gestionar usuarios y grupos", "Actualizar controladores", "Administrar el hardware"],
          correcta: 0
        },
        {
          id: "iso-020",
          pregunta: "¿Qué tipo de monitorización permite realizar un análisis estadístico a lo largo del tiempo?",
          respuestas: ["Monitorización puntual", "Análisis inmediato", "Monitorización continuada", "Monitorización manual"],
          correcta: 2
        },
        {
          id: "iso-021",
          pregunta: "¿Qué función cumple el Registro de Windows?",
          respuestas: ["Almacenar configuraciones y opciones del sistema y del software", "Actualizar todo el software", "Ejecutar todas las aplicaciones", "Sustituir al antivirus"],
          correcta: 0
        },
        {
          id: "iso-022",
          pregunta: "¿Qué es un token de acceso en Windows?",
          respuestas: ["Un mecanismo que contiene los permisos y privilegios de un usuario", "Un servicio de copias de seguridad", "El nombre visible del usuario", "Una política de longitud de contraseña"],
          correcta: 0
        },
        {
          id: "iso-023",
          pregunta: "¿Qué demonio de Linux permite recuperar el descubrimiento de recursos SMB desde Windows?",
          respuestas: ["wsdd", "smbd", "smbdiscovery", "wsddiscovery"],
          correcta: 0
        },
        {
          id: "iso-024",
          pregunta: "¿Qué significan las siglas GPO?",
          respuestas: ["Global Protocol Operations", "Group Policy Object", "Group Profile Options", "General Permission Order"],
          correcta: 1
        },
        {
          id: "iso-025",
          pregunta: "¿En qué archivo se configuran los servidores utilizados para las consultas DNS en Linux?",
          respuestas: ["/etc/hosts", "/etc/resolv.conf", "/etc/nsswitch.conf", "/etc/hostname"],
          correcta: 1
        },
        {
          id: "iso-026",
          pregunta: "¿Qué comando añade un usuario existente a la base de datos de Samba?",
          respuestas: ["sudo useradd usuario", "sudo smbpasswd -a usuario", "sudo smbadd -u usuario", "sudo adduser usuario"],
          correcta: 1
        },
        {
          id: "iso-027",
          pregunta: "¿Qué contienen las listas de control de acceso (ACL) de Windows?",
          respuestas: ["Contraseñas de usuario", "Entradas de control de acceso (ACE)", "Nombres de grupos de trabajo", "Configuraciones de red"],
          correcta: 1
        },
        {
          id: "iso-028",
          pregunta: "¿Dónde se encuentra el archivo hosts en Windows?",
          respuestas: ["C:\\Windows\\System32", "C:\\Windows\\System32\\drivers", "C:\\Windows\\hosts", "C:\\Windows\\System32\\drivers\\etc"],
          correcta: 3
        },
        {
          id: "iso-029",
          pregunta: "¿Qué afirmación sobre el token de acceso de Windows es verdadera?",
          respuestas: ["Se crea una sola vez al instalar Windows", "Se replica en cada proceso que ejecuta el usuario", "Contiene todos los usuarios del dominio", "Contiene el código del sistema operativo"],
          correcta: 1
        },
        {
          id: "iso-030",
          pregunta: "¿En qué anillo de protección se ejecutan normalmente las aplicaciones de usuario en Windows?",
          respuestas: ["Anillo 0", "Anillo 1", "Anillo 2", "Anillo 3"],
          correcta: 3
        },
        {
          id: "iso-031",
          pregunta: "En una instalación desatendida de Windows con UEFI, ¿qué tres particiones se consideran el mínimo habitual?",
          respuestas: ["EFI, MSR y Windows", "Dos EFI y una MSR", "MSR, Linux y Windows", "BIOS, MBR y Windows"],
          correcta: 0
        },
        {
          id: "iso-032",
          pregunta: "¿Cuál es el propósito de una cuenta de equipo de Windows en un dominio?",
          respuestas: ["Autenticar el equipo dentro del dominio", "Guardar perfiles móviles", "Gestionar permisos de usuarios locales", "Permitir el acceso como invitado"],
          correcta: 0
        },
        {
          id: "iso-033",
          pregunta: "¿Qué es Mercurial?",
          respuestas: ["Un sistema de control de versiones centralizado", "Un gestor exclusivo de repositorios remotos", "Un lenguaje de programación", "Un sistema de control de versiones distribuido"],
          correcta: 3
        },
        {
          id: "iso-034",
          pregunta: "¿Cómo se puede crear un recurso compartido mediante la interfaz de Windows?",
          respuestas: ["Desde Propiedades de la carpeta, en la pestaña Compartir", "Instalando obligatoriamente software de terceros", "Modificando únicamente el Registro", "Solo se puede hacer mediante CMD"],
          correcta: 0
        },
        {
          id: "iso-035",
          pregunta: "¿Qué componente debe estar instalado y configurado para que funcione WSUS?",
          respuestas: ["Internet Information Services (IIS)", "SQL Server en el mismo equipo obligatoriamente", "El servicio de impresión", "Un servidor Linux"],
          correcta: 0
        },
        {
          id: "iso-036",
          pregunta: "¿Es posible anidar una unidad organizativa dentro de otra en Active Directory?",
          respuestas: ["Sí, permite crear jerarquías y delegar administración", "No, una OU nunca puede contener otra", "Solo si pertenecen a dominios distintos", "Sí, pero genera un bucle"],
          correcta: 0
        },
        {
          id: "iso-037",
          pregunta: "¿Para qué se utiliza principalmente el directorio /etc de Linux?",
          respuestas: ["Para la configuración del sistema y las aplicaciones", "Para los archivos personales", "Para todos los binarios ejecutables", "Para los dispositivos físicos"],
          correcta: 0
        },
        {
          id: "iso-038",
          pregunta: "¿Con qué cuenta se ejecutan los scripts de inicio y apagado configurados en Windows?",
          respuestas: ["Sistema local", "Administrador del dominio", "Usuario que haya iniciado sesión", "Invitado"],
          correcta: 0
        },
        {
          id: "iso-039",
          pregunta: "¿Qué indica la variable %windir% de Windows?",
          respuestas: ["La ruta del directorio de instalación de Windows", "La carpeta Documentos", "La carpeta de descargas", "El visor de eventos"],
          correcta: 0
        },
        {
          id: "iso-040",
          pregunta: "¿Qué son los recursos compartidos que terminan en $ en Windows, como C$?",
          respuestas: ["Recursos compartidos ocultos", "Accesos directos", "Directorios temporales", "Carpetas públicas"],
          correcta: 0
        },
        {
          id: "iso-041",
          pregunta: "¿Qué comando elimina un directorio vacío tanto en Windows como en Linux?",
          respuestas: ["rmdir", "rm", "erase", "deldir"],
          correcta: 0
        },
        {
          id: "iso-042",
          pregunta: "¿Para qué se utiliza el demonio smbd?",
          respuestas: ["Dar acceso a archivos e impresoras mediante Samba", "Gestionar Apache", "Administrar usuarios locales", "Sincronizar la hora"],
          correcta: 0
        },
        {
          id: "iso-043",
          pregunta: "¿Cuál de estas opciones no es una variable de entorno estándar de Windows?",
          respuestas: ["%userdata%", "%windir%", "%temp%", "%userprofile%"],
          correcta: 0
        },
        {
          id: "iso-044",
          pregunta: "¿Cuáles de los siguientes son sistemas de control de versiones?",
          respuestas: ["Monotone", "Mercurial", "Git", "Todas las respuestas son correctas"],
          correcta: 3
        },
        {
          id: "iso-045",
          pregunta: "¿Para qué se utilizan las variables de entorno de Windows?",
          respuestas: ["Para facilitar el acceso a rutas y parámetros del sistema", "Para almacenar contraseñas", "Para sustituir el Registro", "Para registrar sucesos"],
          correcta: 0
        },
        {
          id: "iso-046",
          pregunta: "¿Cuál es una ventaja principal de una instalación desatendida?",
          respuestas: ["Ahorrar tiempo y recursos", "Obligar a configurar cada opción", "Instalar solo programas de terceros", "Evitar cualquier reinicio"],
          correcta: 0
        },
        {
          id: "iso-047",
          pregunta: "¿Qué caracteriza a un grupo de trabajo de Windows?",
          respuestas: ["No dispone de administración centralizada", "Gestiona usuarios desde un servidor central", "Necesita un controlador de dominio", "Solo permite cuentas de administrador"],
          correcta: 0
        },
        {
          id: "iso-048",
          pregunta: "¿Dónde debe instalarse UltraVNC Server?",
          respuestas: ["En los equipos que se quieren controlar", "Solo en el equipo controlador", "Únicamente en Windows Server", "En el router"],
          correcta: 0
        },
        {
          id: "iso-049",
          pregunta: "¿Dónde debe instalarse UltraVNC Viewer?",
          respuestas: ["En el equipo desde el que se realizará el control", "En todos los equipos controlados", "Solo en servidores", "Obligatoriamente en Linux"],
          correcta: 0
        },
        {
          id: "iso-050",
          pregunta: "¿Cuál es la principal desventaja de RAID 0?",
          respuestas: ["No ofrece redundancia y un fallo puede provocar la pérdida total", "Necesita al menos tres discos", "Reduce siempre el rendimiento", "Solo aprovecha la mitad de la capacidad"],
          correcta: 0
        },
        {
          id: "iso-051",
          pregunta: "¿Qué función desempeña un controlador de dominio?",
          respuestas: ["Administrar la autenticación y el acceso a recursos", "Actuar únicamente como antivirus", "Crear solo cuentas locales", "Sustituir a las copias de seguridad"],
          correcta: 0
        },
        {
          id: "iso-052",
          pregunta: "¿Qué implica una licencia de acceso de cliente (CAL)?",
          respuestas: ["Define los derechos de copia del programa", "Autoriza a un usuario o dispositivo a acceder a servicios de servidor", "Convierte el software en libre", "Es una lista de control de acceso"],
          correcta: 1
        },
        {
          id: "iso-053",
          pregunta: "¿Cuál es una función de WSUS?",
          respuestas: ["Distribuir actualizaciones a los equipos de la red", "Administrar Linux mediante SSH", "Crear usuarios finales", "Realizar copias de seguridad completas"],
          correcta: 0
        },
        {
          id: "iso-054",
          pregunta: "¿Qué herramienta se utiliza para gestionar los servicios de Windows?",
          respuestas: ["diskmgmt.msc", "services.msc", "taskmgr", "cmd"],
          correcta: 1
        },
        {
          id: "iso-055",
          pregunta: "¿Qué tipo de evento indica que hace falta una intervención inmediata durante la monitorización?",
          respuestas: ["Información", "Resumen", "Excepción", "Alerta"],
          correcta: 3
        },
        {
          id: "iso-056",
          pregunta: "En un entorno mixto de Windows y Linux, ¿cuál es la opción más adecuada para compartir recursos?",
          respuestas: ["FTP", "SMBv1", "Samba", "NFS exclusivamente"],
          correcta: 2
        },
        {
          id: "iso-057",
          pregunta: "¿Cuál es una ventaja de RAID 1?",
          respuestas: ["Duplica la capacidad disponible", "Permite recuperar los datos si falla uno de los discos", "Cuesta menos que RAID 0", "No utiliza redundancia"],
          correcta: 1
        },
        {
          id: "iso-058",
          pregunta: "¿Para qué se utiliza resize2fs después de modificar un volumen lógico?",
          respuestas: ["Eliminar el volumen", "Aumentar el volumen físico", "Cambiar el tipo de partición", "Redimensionar el sistema de archivos"],
          correcta: 3
        },
        {
          id: "iso-059",
          pregunta: "¿Cuál es la función del maestro de esquema de Active Directory?",
          respuestas: ["Crear contraseñas", "Actualizar y mantener el esquema del directorio", "Eliminar usuarios", "Crear copias de seguridad"],
          correcta: 1
        },
        {
          id: "iso-060",
          pregunta: "¿Qué efecto tiene una ACE de acceso denegado en una DACL?",
          respuestas: ["Invalida los permisos conflictivos aplicables a ese usuario", "Deshabilita temporalmente la cuenta", "Concede acceso total", "Aumenta los privilegios"],
          correcta: 0
        },
        { id: "iso-061", pregunta: "¿Qué comando de LVM se utiliza para crear un volumen lógico?", respuestas: ["mount", "lvcreate", "vgcreate", "pvdisplay"], correcta: 1 },
        { id: "iso-062", pregunta: "¿Dónde puede abrirse el Administrador de dispositivos de Windows?", respuestas: ["Desde el Panel de control", "Desde el editor de texto", "Desde Servicios exclusivamente", "Desde el Visor de eventos"], correcta: 0 },
        { id: "iso-063", pregunta: "¿Qué técnica ayuda a recuperar un sistema ante fallos de software?", respuestas: ["Implementar copias de seguridad", "Instalar varios navegadores", "Aumentar la frecuencia de la CPU", "Desactivar el registro de eventos"], correcta: 0 },
        { id: "iso-064", pregunta: "¿Qué se monitoriza para conocer la disponibilidad de recursos en tiempo real?", respuestas: ["El rendimiento del equipo", "Las instalaciones antiguas", "Solo los accesos no autorizados", "Los nombres de usuario"], correcta: 0 },
        { id: "iso-065", pregunta: "¿Qué dos categorías de OU pueden utilizarse para organizar un dominio?", respuestas: ["De cuentas y de recursos", "Manuales y automáticas", "Primarias y secundarias", "Estáticas y dinámicas"], correcta: 0 },
        { id: "iso-066", pregunta: "¿Qué herramienta permite automatizar instalaciones de Ubuntu mediante un archivo de respuestas?", respuestas: ["Kickstart", "GIMP", "VLC", "Brasero"], correcta: 0 },
        { id: "iso-067", pregunta: "¿Qué es una unidad organizativa en Active Directory?", respuestas: ["Un contenedor lógico para organizar y administrar objetos del dominio", "Una dirección IP de salida", "Un contenedor físico", "Un protocolo de transferencia"], correcta: 0 },
        { id: "iso-068", pregunta: "¿Qué significan las siglas WSDD?", respuestas: ["Web Services Dynamic Discovery", "Windows Service Domain Deployment", "Web System Data Distributor", "World Services Domain Deployment"], correcta: 0 },
        { id: "iso-069", pregunta: "¿Qué significan las siglas CPU?", respuestas: ["Central Processing Unit", "Controller Process Unit", "Control Processing United", "Central Program Utility"], correcta: 0 },
        { id: "iso-070", pregunta: "¿Qué herramienta permite configurar las directivas locales de seguridad de Windows?", respuestas: ["secpol.msc", "cmd.exe", "msconfig", "diskmgmt.msc"], correcta: 0 },
        { id: "iso-071", pregunta: "¿Cuál es el orden habitual de resolución de nombres en Windows?", respuestas: ["Caché y archivo hosts, DNS y, si falla, NetBIOS", "NetBIOS, DNS y caché", "Solo el archivo hosts", "DNS, DHCP y FTP"], correcta: 0 },
        { id: "iso-072", pregunta: "¿Qué producto suele requerir una licencia de servidor?", respuestas: ["Un servidor de bases de datos", "Un navegador web", "Un procesador de textos", "Una calculadora"], correcta: 0 },
        { id: "iso-073", pregunta: "¿Qué sucede cuando un usuario inicia sesión por primera vez con un perfil móvil?", respuestas: ["Se crea su carpeta en la ubicación de perfiles del servidor", "Debe crearla manualmente", "El perfil solo se conserva localmente", "Se eliminan sus documentos"], correcta: 0 },
        { id: "iso-074", pregunta: "¿A qué eventos pueden asociarse scripts mediante directivas de Windows?", respuestas: ["Inicio, apagado, inicio de sesión y cierre de sesión", "Solo a la instalación de programas", "Solo a la suspensión", "Únicamente al reinicio"], correcta: 0 },
        { id: "iso-075", pregunta: "¿Qué implica normalizar un nombre distinguido (DN) en Active Directory?", respuestas: ["Eliminar espacios innecesarios después de las comas", "Convertirlo siempre a mayúsculas", "Cambiar el dominio", "Eliminar usuarios duplicados"], correcta: 0 },
        { id: "iso-076", pregunta: "¿Qué protocolos puede utilizar Active Directory para la replicación?", respuestas: ["RPC sobre IP y SMTP", "FTP y HTTP", "POP3 e IMAP", "SMBv1 y Telnet"], correcta: 0 },
        { id: "iso-077", pregunta: "¿Desde dónde pueden restringirse los horarios de inicio de sesión de los usuarios de un dominio?", respuestas: ["Desde las propiedades de la cuenta o mediante directivas de grupo", "Desde el Administrador de tareas", "Desde el Explorador de archivos", "Desde el administrador de discos"], correcta: 0 },
        { id: "iso-078", pregunta: "¿Qué permite una licencia de administración (ML) por usuario?", respuestas: ["Administrar los entornos de sistema operativo del usuario desde distintos dispositivos", "Acceder a un único servidor desde un único equipo", "Instalar Windows sin licencia", "Sustituir todas las CAL del servidor"], correcta: 0 },
        { id: "iso-079", pregunta: "¿Qué archivo de Linux contiene la lista básica de cuentas de usuario?", respuestas: ["/etc/passwd", "/etc/shadow", "/etc/login.defs", "/etc/group"], correcta: 0 },
        { id: "iso-080", pregunta: "¿Qué ventaja ofrece NFS en una red formada completamente por equipos Linux?", respuestas: ["Integración nativa con permisos y enlaces simbólicos de Unix", "Compatibilidad superior con Windows", "No necesita red", "Cifra siempre el tráfico de forma automática"], correcta: 0 },
        { id: "iso-081", pregunta: "¿Qué unidad de ejecución planifica el sistema operativo para utilizar el procesador?", respuestas: ["Un hilo", "Un archivo", "Una carpeta", "Un controlador de dispositivo"], correcta: 0 },
        { id: "iso-082", pregunta: "¿Qué servicio mantiene una base de datos dinámica de concesiones de direcciones IP?", respuestas: ["DHCP", "DNS estático", "FTP", "HTTP"], correcta: 0 }
      ]
    },
    {
      id: "gbd-examen-2026",
      asignaturaId: "gbd",
      titulo: "Examen 2026 · Todas las RA",
      descripcion: "Banco depurado sobre modelo entidad-relación, diseño relacional, SQL, PL/pgSQL, transacciones y seguridad de bases de datos.",
      fuente: {
        nombre: "Daypo · Rizeta",
        url: "https://www.daypo.com/gestion-bases-datos-asir-ilerna-examen-2026.html"
      },
      actualizado: "17 noviembre 2026",
      preguntas: [
        { id: "gbd-001", pregunta: "¿Qué efecto tiene DELETE FROM empleados WHERE salario < 30000?", respuestas: ["Elimina toda la tabla", "Elimina las filas sin condición", "Elimina salarios mayores o iguales a 30000", "Elimina las filas cuyo salario es menor que 30000"], correcta: 3 },
        { id: "gbd-002", pregunta: "¿Qué es una entidad débil?", respuestas: ["Una entidad con cuatro relaciones", "Una entidad sin atributos", "Una entidad cuya existencia depende de otra", "Una entidad con una única ocurrencia"], correcta: 2 },
        { id: "gbd-003", pregunta: "¿Qué orden se utiliza para insertar registros en SQL?", respuestas: ["FROM", "INSERT", "SET", "BIGINT"], correcta: 1 },
        { id: "gbd-004", pregunta: "¿En qué consiste el control de acceso obligatorio?", respuestas: ["En permitir acceso completo al usuario autenticado", "En crear únicamente usuarios temporales", "En recuperar el servicio después de una caída", "En asignar niveles de seguridad a usuarios y objetos"], correcta: 3 },
        { id: "gbd-005", pregunta: "¿Qué es una vista en el modelo relacional?", respuestas: ["Una copia física de una tabla", "Un atributo calculado", "Una restricción de integridad", "Una representación lógica de datos de una o varias tablas"], correcta: 3 },
        { id: "gbd-006", pregunta: "¿Qué hace COMMIT en el lenguaje TCL?", respuestas: ["Guarda permanentemente los cambios de la transacción", "Guarda los cambios solo de forma temporal", "Deshace todos los cambios", "Cierra el SGBD"], correcta: 0 },
        { id: "gbd-007", pregunta: "¿Para qué se utiliza el lenguaje de control de datos (DCL)?", respuestas: ["Para otorgar y revocar permisos", "Para crear tablas", "Para controlar transacciones", "Para consultar y modificar filas"], correcta: 0 },
        { id: "gbd-008", pregunta: "¿Qué describe correctamente una base de datos?", respuestas: ["Un sistema operativo", "Un conjunto organizado de datos almacenados en soporte no volátil", "Un programa de diseño gráfico", "Una colección temporal en memoria RAM"], correcta: 1 },
        { id: "gbd-009", pregunta: "¿Qué significa DDL?", respuestas: ["Data Documentation Language", "Data Definition Language", "Data Distribution Logic", "Dynamic Data Link"], correcta: 1 },
        { id: "gbd-010", pregunta: "¿Qué lenguaje está asociado al control de transacciones?", respuestas: ["DDL", "TCL", "DCL", "HTML"], correcta: 1 },
        { id: "gbd-011", pregunta: "¿Cuál es la característica principal de un diccionario de datos off-line?", respuestas: ["Interviene dinámicamente en cada consulta", "No interviene en el uso dinámico de los datos", "Sustituye al compilador", "Almacena las filas de usuario"], correcta: 1 },
        { id: "gbd-012", pregunta: "¿Cuál es el objetivo principal del diseño lógico de una base de datos?", respuestas: ["Crear una interfaz gráfica", "Obtener tablas desde el modelo ER y normalizarlas", "Instalar físicamente el servidor", "Generar todas las consultas automáticamente"], correcta: 1 },
        { id: "gbd-013", pregunta: "¿Qué tipo de atributo puede tomar varios valores para una ocurrencia de entidad?", respuestas: ["Simple", "Multivaluado", "Obligatorio", "Derivado"], correcta: 1 },
        { id: "gbd-014", pregunta: "¿Qué asegura una restricción UNIQUE?", respuestas: ["Que los valores de una columna no se repitan", "Que no existan valores nulos", "Que se cumpla una expresión CHECK", "Que toda clave foránea tenga destino"], correcta: 0 },
        { id: "gbd-015", pregunta: "¿Cuál es la herramienta gráfica de administración asociada a PostgreSQL?", respuestas: ["SQL Admin", "MySQL Server", "pgAdmin", "Oracle GUI"], correcta: 2 },
        { id: "gbd-016", pregunta: "¿Qué hace INSERT INTO persona (dni, nombre) VALUES ('12345678X', 'Donald D. Chamberlin')?", respuestas: ["Actualiza una persona existente", "Inserta un nuevo registro con esos valores", "Elimina el registro indicado", "Crea la tabla persona"], correcta: 1 },
        { id: "gbd-017", pregunta: "¿Qué conserva un FULL OUTER JOIN?", respuestas: ["Solo las filas coincidentes", "Todas las filas de ambas tablas, coincidan o no", "Solo las filas de la tabla izquierda", "Solo las filas de la tabla derecha"], correcta: 1 },
        { id: "gbd-018", pregunta: "¿Qué propiedad ACID evita que una transacción quede a medias?", respuestas: ["Atomicidad", "Consistencia", "Durabilidad", "Aislamiento"], correcta: 0 },
        { id: "gbd-019", pregunta: "¿Qué hace ROUND(numero, decimales) en SQL?", respuestas: ["Redondea siempre hacia abajo", "Redondea al entero más cercano ignorando el segundo argumento", "Redondea con la cantidad de decimales indicada", "Recorta sin redondear"], correcta: 2 },
        { id: "gbd-020", pregunta: "¿Cuáles son las dos partes principales de una función?", respuestas: ["Declaración y retorno", "Cabecera y cuerpo", "Parámetros y variables", "Nombre y excepción"], correcta: 1 },
        { id: "gbd-021", pregunta: "¿Qué significa NO_DATA_FOUND al ejecutar un SELECT en PL/SQL o PL/pgSQL?", respuestas: ["Se obtuvieron demasiadas filas", "La consulta no encontró filas que cumplan el criterio", "La conexión se cerró", "Falta una columna"], correcta: 1 },
        { id: "gbd-022", pregunta: "¿Para qué se utiliza el lenguaje DML?", respuestas: ["Para administrar permisos", "Para controlar transacciones", "Para definir usuarios", "Para consultar y modificar los datos"], correcta: 3 },
        { id: "gbd-023", pregunta: "¿Qué órdenes son propias del lenguaje TCL?", respuestas: ["CREATE, ALTER y DROP", "INSERT, UPDATE y DELETE", "BEGIN, COMMIT, ROLLBACK y SAVEPOINT", "GRANT y REVOKE"], correcta: 2 },
        { id: "gbd-024", pregunta: "¿Qué caracteriza a un diccionario de datos on-line?", respuestas: ["Interviene en el uso dinámico de los datos", "Solo se consulta con el servidor apagado", "No contiene metadatos", "No interactúa con el SGBD"], correcta: 0 },
        { id: "gbd-025", pregunta: "¿Qué caracteriza normalmente a una amenaza intencionada?", respuestas: ["Es causada exclusivamente por tormentas", "El responsable actúa con intención de causar daño", "Nunca afecta a la integridad", "Solo se debe a fallos técnicos"], correcta: 1 },
        { id: "gbd-026", pregunta: "¿Qué persigue la seguridad de una base de datos?", respuestas: ["Permitir acceso sin autenticación", "Proteger confidencialidad, integridad y disponibilidad", "Eliminar las copias de seguridad", "Impedir cualquier consulta remota"], correcta: 1 },
        { id: "gbd-027", pregunta: "¿Qué es una relación reflexiva?", respuestas: ["Una relación en la que participa una única entidad", "Una relación entre cuatro entidades", "Una relación sin cardinalidad", "Una relación exclusivamente física"], correcta: 0 },
        { id: "gbd-028", pregunta: "¿Qué cláusula indica las columnas y valores que se modificarán en UPDATE?", respuestas: ["SELECT", "SET", "FROM", "FLOAT"], correcta: 1 },
        { id: "gbd-029", pregunta: "¿Desde qué año es aplicable el RGPD?", respuestas: ["2012", "2016", "2018", "2020"], correcta: 2 },
        { id: "gbd-030", pregunta: "¿Qué representa la cardinalidad de una entidad en una relación?", respuestas: ["El nombre de la relación", "Las participaciones mínima y máxima", "El número de atributos", "El grado total del esquema"], correcta: 1 },
        { id: "gbd-031", pregunta: "¿Qué operador se utiliza para asignar un valor a una variable en PL/pgSQL?", respuestas: [":=", ";=", "!=", "=>"], correcta: 0 },
        { id: "gbd-032", pregunta: "¿Para qué sirve un objeto SEQUENCE?", respuestas: ["Para generar números secuenciales", "Para generar solo números primos", "Para ordenar físicamente las tablas", "Para crear valores aleatorios"], correcta: 0 },
        { id: "gbd-033", pregunta: "¿Qué establece la integridad referencial?", respuestas: ["Que una clave foránea haga referencia a una clave existente", "Que toda columna sea UNIQUE", "Que no existan índices", "Que todas las tablas tengan el mismo número de filas"], correcta: 0 },
        { id: "gbd-034", pregunta: "¿Qué conceptos forman la tríada CIA de seguridad?", respuestas: ["Control, información y acceso", "Confidencialidad, integridad y disponibilidad", "Confidencialidad, identidad y autenticación", "Copia, integridad y auditoría"], correcta: 1 },
        { id: "gbd-035", pregunta: "¿Qué es un plan de ejecución?", respuestas: ["Una copia de la consulta", "La secuencia de operaciones elegida por el SGBD para ejecutar una consulta", "Una lista de usuarios", "Un registro de transacciones fallidas"], correcta: 1 },
        { id: "gbd-036", pregunta: "¿Desde qué fecha es aplicable el RGPD?", respuestas: ["9 de mayo de 2018", "25 de mayo de 2018", "7 de mayo de 2019", "25 de mayo de 1999"], correcta: 1 },
        { id: "gbd-037", pregunta: "¿Qué dos tipos de órdenes acepta el cliente psql?", respuestas: ["Órdenes SQL terminadas en punto y coma y metaórdenes que comienzan con una barra invertida", "Órdenes SQL que comienzan con barra invertida y comandos que terminan en dos puntos", "Solo órdenes SQL", "Solo comandos del sistema operativo"], correcta: 0 },
        { id: "gbd-038", pregunta: "¿Qué se obtiene al finalizar el diseño lógico?", respuestas: ["El modelo de red", "El modelo entidad-relación inicial", "El modelo relacional", "El hardware del servidor"], correcta: 2 },
        { id: "gbd-039", pregunta: "¿Qué hace la orden UPDATE?", respuestas: ["Borra una tabla", "Modifica registros existentes", "Crea una base de datos", "Confirma una transacción"], correcta: 1 },
        { id: "gbd-040", pregunta: "¿Qué caracteriza a una amenaza accidental?", respuestas: ["La intención deliberada", "Un error humano involuntario o un fallo técnico", "El robo planificado de datos", "La actuación exclusiva de administradores"], correcta: 1 },
        { id: "gbd-041", pregunta: "¿Qué tipo de dato de PostgreSQL almacena texto de longitud variable?", respuestas: ["INTEGER", "DATE", "BOOLEAN", "VARCHAR"], correcta: 3 },
        { id: "gbd-042", pregunta: "¿Cuál es el objetivo de la normalización?", respuestas: ["Aumentar redundancias", "Eliminar redundancias y anomalías", "Eliminar todas las tablas", "Convertir texto en números"], correcta: 1 },
        { id: "gbd-043", pregunta: "¿Qué cláusula filtra las filas afectadas por un UPDATE?", respuestas: ["SET", "BIGINT", "WHERE", "INTEGER"], correcta: 2 },
        { id: "gbd-044", pregunta: "¿Cuándo se encuentra una relación en primera forma normal?", respuestas: ["Cuando contiene atributos multivaluados", "Cuando todos sus valores son atómicos", "Cuando no tiene claves foráneas", "Cuando ninguna columna admite nulos"], correcta: 1 },
        { id: "gbd-045", pregunta: "¿Qué operador elimina las filas duplicadas de un resultado SELECT?", respuestas: ["DISTINCT", "WHERE", "SET", "BIGINT"], correcta: 0 },
        { id: "gbd-046", pregunta: "¿Para qué sirve ROLLBACK?", respuestas: ["Para confirmar cambios", "Para revertir los cambios de la transacción", "Para crear un punto de guardado", "Para cerrar la conexión"], correcta: 1 },
        { id: "gbd-047", pregunta: "¿Qué integridad impide valores nulos en una clave primaria?", respuestas: ["Integridad referencial", "Integridad física", "Integridad semántica", "Integridad de entidad"], correcta: 3 },
        { id: "gbd-048", pregunta: "¿Cuál es el propósito de INNER JOIN?", respuestas: ["Combinar las filas coincidentes de varias tablas", "Ordenar una tabla", "Agrupar valores", "Eliminar una columna"], correcta: 0 },
        { id: "gbd-049", pregunta: "¿Qué cláusula especifica las tablas de las que se obtiene la información?", respuestas: ["FROM", "SET", "UPDATE", "WHERE"], correcta: 0 },
        { id: "gbd-050", pregunta: "¿Qué hace ORDER BY?", respuestas: ["Filtra filas", "Ordena el resultado por una o varias columnas", "Agrupa las filas", "Elimina duplicados"], correcta: 1 },
        { id: "gbd-051", pregunta: "¿Qué operador devuelve las filas del primer resultado que no aparecen en el segundo?", respuestas: ["EXCEPT", "VARCHAR", "BIGINT", "UNIQUE"], correcta: 0 },
        { id: "gbd-052", pregunta: "¿Cuál es la primera fase para crear una base de datos?", respuestas: ["Diseño lógico", "Modelo relacional", "Recopilación de requisitos", "Diseño físico"], correcta: 2 },
        { id: "gbd-053", pregunta: "¿Qué modelo utiliza relaciones y fundamentos matemáticos para representar los datos?", respuestas: ["Jerárquico", "Orientado a objetos", "Relacional", "De red"], correcta: 2 },
        { id: "gbd-054", pregunta: "¿Qué representa el grado de una relación?", respuestas: ["La cardinalidad máxima", "El número de entidades que participan", "El número de atributos", "El nombre de la relación"], correcta: 1 },
        { id: "gbd-055", pregunta: "¿Cuál es la función esencial de una clave primaria?", respuestas: ["Admitir valores nulos", "Identificar de forma única cada fila", "Evitar todos los índices", "Sustituir las claves foráneas"], correcta: 1 },
        { id: "gbd-056", pregunta: "¿Para qué sirven las pruebas de integración?", respuestas: ["Para probar cada función aislada", "Para verificar que los componentes funcionan correctamente juntos", "Para medir solo la velocidad", "Para crear usuarios"], correcta: 1 },
        { id: "gbd-057", pregunta: "¿Qué afirmación sobre TRUNCATE es correcta?", respuestas: ["Permite utilizar WHERE", "Elimina rápidamente todas las filas de una tabla", "Siempre es más lento que DELETE", "Es una consulta SELECT"], correcta: 1 },
        { id: "gbd-058", pregunta: "¿Qué comando elimina una columna de una tabla existente?", respuestas: ["DROP COLUMN nombre", "REMOVE COLUMN nombre", "DELETE COLUMN nombre", "ALTER TABLE tabla DROP COLUMN nombre"], correcta: 3 },
        { id: "gbd-059", pregunta: "¿Qué consulta permite obtener clientes que no tienen pedidos?", respuestas: ["LEFT JOIN y WHERE id_pedido IS NULL", "INNER JOIN y WHERE id_pedido IS NULL", "CROSS JOIN sin condición", "RIGHT JOIN desde pedidos sin filtro"], correcta: 0 },
        { id: "gbd-060", pregunta: "¿Qué significa RETURNS VOID en una función PL/pgSQL?", respuestas: ["Devuelve un valor especial si falla", "Devuelve siempre NULL", "No devuelve ningún valor", "Devuelve una cadena vacía"], correcta: 2 },
        { id: "gbd-061", pregunta: "¿Cuál de estas NO es una cualidad deseable de una base de datos?", respuestas: ["Integridad", "Consistencia", "Redundancia controlada", "Obsolescencia"], correcta: 3 },
        { id: "gbd-062", pregunta: "¿Qué son los datos consolidados?", respuestas: ["El resultado de reunir entidades y atributos en un almacén de datos", "Datos almacenados únicamente en binario", "Datos temporales de una transacción", "Datos sin estructura"], correcta: 0 },
        { id: "gbd-063", pregunta: "¿Qué tres controles forman parte del principio de confidencialidad?", respuestas: ["Acceso global, discrecional y obligatorio", "Acceso abierto, híbrido y temporal", "Acceso local, remoto y físico", "Acceso público, privado y anónimo"], correcta: 0 },
        { id: "gbd-064", pregunta: "¿Qué bucle ejecuta instrucciones mientras su condición sea verdadera?", respuestas: ["WHILE", "CURSOR", "MOD", "EXCEPT"], correcta: 0 },
        { id: "gbd-065", pregunta: "¿Qué control de acceso gestiona las acciones del usuario después de autenticarse?", respuestas: ["Control de acceso discrecional", "Control de acceso físico", "Control de acceso abierto", "Control de acceso anónimo"], correcta: 0 },
        { id: "gbd-066", pregunta: "¿Qué convención se utiliza habitualmente para nombrar variables locales en funciones de acceso a datos?", respuestas: ["v_", "p_", "q_", "variable_"], correcta: 0 },
        { id: "gbd-067", pregunta: "¿Qué derecho permite oponerse al uso de los datos personales en determinadas circunstancias?", respuestas: ["Derecho de oposición", "Derecho de compilación", "Derecho de programación", "Derecho de indexación"], correcta: 0 },
        { id: "gbd-068", pregunta: "¿Qué convención se utiliza habitualmente para nombrar parámetros de una función?", respuestas: ["p_", "v_", "q_", "parameter_"], correcta: 0 },
        { id: "gbd-069", pregunta: "¿Qué aseguran las restricciones semánticas de una base de datos?", respuestas: ["Que los valores respeten las reglas de negocio", "Que todas las tablas tengan el mismo tamaño", "Que no existan claves primarias", "Que todos los campos sean de texto"], correcta: 0 },
        { id: "gbd-070", pregunta: "¿Qué afirmación NO corresponde al tratamiento de metadatos en una base de datos?", respuestas: ["Los datos se almacenan separados de toda descripción", "La documentación puede almacenarse junto a los datos", "Los datos pueden estar autodocumentados", "Los cambios de definición se reflejan en el sistema"], correcta: 0 },
        { id: "gbd-071", pregunta: "¿Qué modelo resulta menos eficiente si un cliente puede tener cuentas en varias sucursales?", respuestas: ["Modelo jerárquico", "Modelo relacional", "Modelo de red", "Modelo documental"], correcta: 0 },
        { id: "gbd-072", pregunta: "¿Qué afirmación sobre las palabras reservadas es correcta?", respuestas: ["Tienen un significado especial y suele recomendarse escribirlas en mayúsculas", "Pueden utilizarse libremente como nombres", "Solo almacenan datos", "Deben escribirse siempre en minúsculas"], correcta: 0 },
        { id: "gbd-073", pregunta: "¿Qué función del SGBD permite que varios usuarios modifiquen datos sin interferirse?", respuestas: ["Control de transacciones", "Definición de tipos", "Diseño gráfico", "Exportación de informes"], correcta: 0 },
        { id: "gbd-074", pregunta: "¿Qué función del SGBD facilita obtener datos concretos de varias tablas relacionadas?", respuestas: ["Función de consulta", "Función de instalación", "Función de copia física", "Función de diseño de formularios"], correcta: 0 },
        { id: "gbd-075", pregunta: "¿Qué representa mejor una estructura física de almacenamiento de una base de datos?", respuestas: ["Archivos y directorios", "Consultas y procedimientos", "Vistas y alias", "Usuarios y permisos"], correcta: 0 },
        { id: "gbd-076", pregunta: "¿Qué hace RETURN cuando devuelve un valor en una función PL/pgSQL?", respuestas: ["Termina la función y devuelve el valor indicado", "Inicia la función", "Declara los parámetros", "Crea una tabla temporal"], correcta: 0 },
        { id: "gbd-077", pregunta: "¿Para qué sirve SUBSTR?", respuestas: ["Para extraer una parte de una cadena", "Para calcular una suma", "Para sustituir una tabla", "Para ordenar filas"], correcta: 0 },
        { id: "gbd-078", pregunta: "¿Es obligatorio incluir DECLARE en una función PL/pgSQL?", respuestas: ["No, solo se utiliza cuando se necesitan variables locales", "Sí, en todas las funciones", "Solo si no hay parámetros", "Solo en funciones que devuelven texto"], correcta: 0 },
        { id: "gbd-079", pregunta: "¿Qué copia de seguridad contiene todos los cambios desde la última copia completa?", respuestas: ["Diferencial", "Incremental", "Completa", "Espejo"], correcta: 0 },
        { id: "gbd-080", pregunta: "¿Qué dificultad habitual aparece al migrar de SQL Server a MySQL?", respuestas: ["Las diferencias entre tipos de datos, que deben mapearse", "La imposibilidad de crear tablas", "La falta de archivos CSV", "La obligación de transferir un único registro"], correcta: 0 },
        { id: "gbd-081", pregunta: "¿Cómo deben tratarse en un CSV los campos de texto que contienen comas?", respuestas: ["Encerrándolos entre comillas dobles", "Eliminando todas las comas", "Convirtiéndolos en números", "Separándolos en varios archivos"], correcta: 0 },
        { id: "gbd-082", pregunta: "¿Cuál es la principal norma europea de protección de datos aplicable desde 2018?", respuestas: ["Reglamento (UE) 2016/679, RGPD", "Ley Orgánica 15/1999 exclusivamente", "PCI-DSS", "ISO 9001"], correcta: 0 },
        { id: "gbd-083", pregunta: "¿Qué comando de PostgreSQL permite generar una copia completa de una base de datos?", respuestas: ["pg_dump nombre_bd > copia.sql", "COPY DATABASE", "SAVE DATABASE", "BACKUP DATABASE"], correcta: 0 },
        { id: "gbd-084", pregunta: "¿Qué es una clave ajena o foránea?", respuestas: ["Una columna que relaciona una tabla con la clave de otra", "Una contraseña externa", "Una clave que no puede indexarse", "Una copia de la clave primaria de la misma fila"], correcta: 0 }
      ]
    },
    {
      id: "fh-examen-2026",
      asignaturaId: "fh",
      titulo: "Examen 2026 · Todas las RA",
      descripcion: "Banco depurado sobre arquitectura, componentes, almacenamiento, particiones, virtualización, CPD y prevención de riesgos.",
      fuente: {
        nombre: "Daypo · Rizeta",
        url: "https://www.daypo.com/fundamentos-hardware-asir-ilerna-examen-2026.html"
      },
      actualizado: "17 noviembre 2026",
      preguntas: [
        { id: "fh-001", pregunta: "¿Cuál es la principal diferencia entre la arquitectura Harvard y la arquitectura de von Neumann?", respuestas: ["Harvard utiliza memorias más lentas", "Von Neumann no utiliza buses", "Harvard separa la memoria de programa y la memoria de datos", "Von Neumann no puede ejecutar programas almacenados"], correcta: 2 },
        { id: "fh-002", pregunta: "¿Es compatible el conector USB Mini-B con USB 3.2?", respuestas: ["Sí, con todas sus velocidades", "Sí, pero solo con vídeo", "No, Mini-B pertenece a versiones USB anteriores", "Solo en equipos Apple"], correcta: 2 },
        { id: "fh-003", pregunta: "¿Cuál es la función principal de la unidad de control de la CPU?", respuestas: ["Dirigir la ejecución de las instrucciones", "Almacenar permanentemente los datos", "Generar la salida de vídeo", "Alimentar la memoria RAM"], correcta: 0 },
        { id: "fh-004", pregunta: "¿La velocidad de reloj determina por sí sola el ancho de banda de un bus?", respuestas: ["Sí, siempre", "No, también influyen el ancho del bus y las transferencias por ciclo", "Solo en USB", "Solo en buses serie"], correcta: 1 },
        { id: "fh-005", pregunta: "¿Qué tensiones proporciona normalmente una fuente ATX?", respuestas: ["Solo +12 V", "+12 V, -12 V, +5 V y +3,3 V", "+24 V y +48 V", "Una tensión variable elegida por la BIOS"], correcta: 1 },
        { id: "fh-006", pregunta: "¿Cómo se calcula aproximadamente la latencia real de una memoria a partir de su CL?", respuestas: ["CL multiplicado por la duración del ciclo de reloj", "CL dividido entre la capacidad", "tRAS más tRP en megabytes", "Frecuencia multiplicada por el voltaje"], correcta: 0 },
        { id: "fh-007", pregunta: "¿Qué función realizan los módulos reguladores de voltaje (VRM) de una placa base?", respuestas: ["Adaptan y estabilizan las tensiones para alimentar los componentes", "Fijan físicamente la CPU", "Almacenan la configuración UEFI", "Controlan los ventiladores exclusivamente"], correcta: 0 },
        { id: "fh-008", pregunta: "¿Qué es Bash?", respuestas: ["Una interfaz gráfica de Linux", "Un intérprete de órdenes utilizado habitualmente en Linux", "Un kernel", "Un sistema de archivos"], correcta: 1 },
        { id: "fh-009", pregunta: "¿Cuál es la definición correcta de software libre?", respuestas: ["Software necesariamente gratuito", "Software sin licencia", "Software que garantiza las libertades de uso, estudio, distribución y mejora", "Software que solo puede usar su autor"], correcta: 2 },
        { id: "fh-010", pregunta: "¿Qué es la ESP en un sistema UEFI?", respuestas: ["Una carpeta de Windows", "El esquema GPT completo", "La partición de sistema EFI que contiene cargadores de arranque", "El cargador de Windows exclusivamente"], correcta: 2 },
        { id: "fh-011", pregunta: "¿Qué permite hacer el esquema MBR con una de sus particiones primarias?", respuestas: ["Reemplazarla por una partición extendida", "Crear 128 particiones primarias", "Convertirla directamente en GPT sin cambios", "Crear particiones de más de 2 TiB"], correcta: 0 },
        { id: "fh-012", pregunta: "¿Qué solución de Linux permite desplegar clientes que arrancan por red sin disco?", respuestas: ["DRBL", "UEFI", "SFDK", "Apache"], correcta: 0 },
        { id: "fh-013", pregunta: "¿Qué debe hacerse antes de clonar un disco en otro de menor capacidad?", respuestas: ["Convertir el destino en cinta", "Ajustar las particiones de origen para que quepan en el destino", "Eliminar la tabla de particiones del origen", "Usar obligatoriamente dos discos idénticos"], correcta: 1 },
        { id: "fh-014", pregunta: "¿Qué nivel RAID soporta el fallo simultáneo de dos discos?", respuestas: ["RAID 0", "RAID 1", "RAID 5", "RAID 6"], correcta: 3 },
        { id: "fh-015", pregunta: "¿Cómo se denomina un SAI que solo entra en funcionamiento cuando se produce un corte?", respuestas: ["En línea", "De doble conversión", "Fuera de línea u off-line", "En paralelo permanente"], correcta: 2 },
        { id: "fh-016", pregunta: "¿Cuál de estas no es una obligación directa del trabajador respecto a los EPI?", respuestas: ["Comprobar que el fabricante les haya colocado el marcado CE", "Utilizarlos cuando corresponda", "Cuidarlos y conservarlos", "Informar de daños o anomalías"], correcta: 0 },
        { id: "fh-017", pregunta: "¿Qué es el overclocking?", respuestas: ["Reducir el consumo desactivando núcleos", "Aumentar la frecuencia de un componente para mejorar su rendimiento", "Instalar un sistema operativo más rápido", "Sustituir la refrigeración por software"], correcta: 1 },
        { id: "fh-018", pregunta: "¿Qué ventaja ofrecen los componentes conectables en caliente?", respuestas: ["Pueden sustituirse o añadirse sin apagar el sistema", "Nunca necesitan controladores", "Consumen menos en todos los casos", "No pueden fallar"], correcta: 0 },
        { id: "fh-019", pregunta: "¿Qué componente sincroniza las operaciones de la CPU?", respuestas: ["El acumulador", "El registro de estado", "El bus de direcciones", "El reloj"], correcta: 3 },
        { id: "fh-020", pregunta: "¿Qué es la memoria virtual?", respuestas: ["Una memoria ROM", "Una extensión de la RAM que utiliza almacenamiento secundario", "La caché L1", "La memoria de la tarjeta gráfica"], correcta: 1 },
        { id: "fh-021", pregunta: "¿Qué organismo internacional elabora convenios en materia laboral?", respuestas: ["La Agencia Europea de Ciberseguridad", "La Comisión Europea de Datos", "La Organización Internacional del Trabajo", "La Agencia Tributaria"], correcta: 2 },
        { id: "fh-022", pregunta: "¿Cómo se clasifica la memoria caché?", respuestas: ["Como memoria intermedia rápida", "Como almacenamiento óptico", "Como memoria no volátil de archivo", "Como periférico de entrada"], correcta: 0 },
        { id: "fh-023", pregunta: "¿Qué regula la Ley 31/1995, de 8 de noviembre?", respuestas: ["La jurisdicción social", "La prevención de riesgos laborales", "La protección de datos", "La propiedad intelectual"], correcta: 1 },
        { id: "fh-024", pregunta: "¿Qué elemento es habitual en un centro de proceso de datos?", respuestas: ["Equipos domésticos sin redundancia", "Fuentes de alimentación redundantes", "Impresoras personales", "Únicamente portátiles"], correcta: 1 },
        { id: "fh-025", pregunta: "¿Qué es un sistema operativo?", respuestas: ["Software que gestiona el hardware y los recursos del ordenador", "Un archivo de datos", "Un periférico", "Un lenguaje de marcado"], correcta: 0 },
        { id: "fh-026", pregunta: "¿Qué es un mainframe?", respuestas: ["Un servidor doméstico pequeño", "Un ordenador de gran capacidad orientado a procesar grandes cargas", "Un dispositivo USB", "Un programa de bases de datos"], correcta: 1 },
        { id: "fh-027", pregunta: "¿Qué adaptador de red cableada incorporan habitualmente los equipos de escritorio actuales?", respuestas: ["Adaptador 4G", "Adaptador Gigabit Ethernet", "Módem analógico", "Adaptador Token Ring"], correcta: 1 },
        { id: "fh-028", pregunta: "¿Qué modo de direccionamiento incluye el valor del operando directamente en la instrucción?", respuestas: ["Relativo", "Inmediato", "Indirecto", "Indexado"], correcta: 1 },
        { id: "fh-029", pregunta: "¿Qué norma regula específicamente la utilización de equipos de protección individual?", respuestas: ["Real Decreto 773/1997", "Ley de Seguridad Laboral de 1982", "Real Decreto 154/2015", "ISO 27001"], correcta: 0 },
        { id: "fh-030", pregunta: "¿Qué operaciones realiza la ALU?", respuestas: ["Operaciones aritméticas y lógicas", "Solo transferencias de memoria", "Únicamente operaciones gráficas", "Gestión de dispositivos USB"], correcta: 0 },
        { id: "fh-031", pregunta: "¿Qué es un entorno de desarrollo integrado (IDE)?", respuestas: ["Un sistema operativo", "Software que reúne editor, depurador, compilador y otras herramientas", "Un controlador de hardware", "Una prueba de integración"], correcta: 1 },
        { id: "fh-032", pregunta: "¿Qué caracteriza a la arquitectura de von Neumann?", respuestas: ["Utiliza memorias separadas para código y datos", "Almacena programas y datos en la misma memoria", "No permite programas almacenados", "Solo funciona con cintas perforadas"], correcta: 1 },
        { id: "fh-033", pregunta: "¿Qué es RAID?", respuestas: ["Un servicio en la nube", "Una memoria RAM", "Un sistema que combina varios discos para mejorar rendimiento o redundancia", "Un antivirus"], correcta: 2 },
        { id: "fh-034", pregunta: "¿Qué es el firmware?", respuestas: ["Software de bajo nivel que controla el hardware de un dispositivo", "Hardware que ejecuta aplicaciones", "Un sistema de archivos", "Una red inalámbrica"], correcta: 0 },
        { id: "fh-035", pregunta: "¿Qué es el chipset de una placa base?", respuestas: ["El procesador gráfico", "El conjunto de circuitos que coordina recursos y comunicaciones del sistema", "La memoria de almacenamiento", "La fuente de alimentación"], correcta: 1 },
        { id: "fh-036", pregunta: "¿Qué es la desfragmentación de un disco duro mecánico?", respuestas: ["Reorganizar fragmentos de archivos para mejorar el acceso", "Convertirlo en SSD", "Borrar todos sus datos", "Crear una imagen exacta"], correcta: 0 },
        { id: "fh-037", pregunta: "¿Qué es el bus ISA?", respuestas: ["Un bus moderno para móviles", "Un bus de expansión utilizado en los primeros PC", "Un protocolo de red", "Una interfaz de vídeo"], correcta: 1 },
        { id: "fh-038", pregunta: "¿Qué es NTFS?", respuestas: ["Un sistema de archivos utilizado principalmente por Windows", "Un protocolo de red", "Un sistema exclusivo de Linux", "Un formato limitado a archivos de 4 GB"], correcta: 0 },
        { id: "fh-039", pregunta: "En software, ¿qué es un puerto?", respuestas: ["Un almacén de datos", "Un punto lógico de comunicación entre procesos o servicios", "Un regulador de voltaje", "Una partición del disco"], correcta: 1 },
        { id: "fh-040", pregunta: "¿Qué es la virtualización?", respuestas: ["Ejecutar siempre directamente sobre el hardware", "Crear entornos virtuales que simulan sistemas informáticos", "Realizar únicamente copias remotas", "Dividir físicamente un procesador"], correcta: 1 },
        { id: "fh-041", pregunta: "¿Qué aparatos pertenecen a la categoría de intercambio de temperatura de los RAEE?", respuestas: ["Frigoríficos y congeladores", "Hornos y microondas", "Aspiradoras", "Lavadoras"], correcta: 0 },
        { id: "fh-042", pregunta: "¿Qué norma se utiliza para clasificar los niveles de disponibilidad de un CPD?", respuestas: ["ISO 9001", "RGPD", "TIA-942", "PCI-DSS"], correcta: 2 },
        { id: "fh-043", pregunta: "¿Qué debe ofrecer una solución de control remoto para entornos heterogéneos?", respuestas: ["Clientes solo para Windows", "Clientes para distintos sistemas y medidas de seguridad adecuadas", "Acceso sin autenticación", "Compatibilidad exclusiva con Android"], correcta: 1 },
        { id: "fh-044", pregunta: "¿Qué organismo controla el cumplimiento de la normativa de prevención de riesgos laborales en España?", respuestas: ["La Policía Nacional", "El Ministerio de Transparencia", "La Inspección de Trabajo y Seguridad Social", "El Registro Mercantil"], correcta: 2 },
        { id: "fh-045", pregunta: "¿Qué afirmación sobre MBR es correcta?", respuestas: ["Todas las particiones primarias están activas", "Utiliza obligatoriamente UEFI", "No permite cambiar el tamaño de particiones", "Una partición primaria puede sustituirse por una extendida"], correcta: 3 },
        { id: "fh-046", pregunta: "¿Qué es un clúster de computación?", respuestas: ["Un único equipo con varios discos", "Varios ordenadores que trabajan como un solo sistema", "Una red sin recursos compartidos", "Un periférico de almacenamiento"], correcta: 1 },
        { id: "fh-047", pregunta: "¿Qué es una imagen del sistema?", respuestas: ["Una copia exacta de las particiones necesarias para restaurar el sistema", "Una lista de programas", "Solo una copia de documentos", "Una captura de pantalla"], correcta: 0 },
        { id: "fh-048", pregunta: "¿Qué es un rack?", respuestas: ["Un armario con bastidores normalizados para instalar equipos", "Un software de gestión", "Una copia en la nube", "Un portátil de alto rendimiento"], correcta: 0 },
        { id: "fh-049", pregunta: "¿Qué salidas de vídeo son habituales en tarjetas gráficas modernas?", respuestas: ["RCA y componentes", "DVI y SCART", "VGA y S-Video", "HDMI y DisplayPort"], correcta: 3 },
        { id: "fh-050", pregunta: "¿Qué es PATA?", respuestas: ["Una interfaz paralela para discos y unidades ópticas", "Una conexión de vídeo", "Un protocolo de red", "Una variante de USB"], correcta: 0 },
        { id: "fh-051", pregunta: "¿Cuál es la función principal de SATA?", respuestas: ["Conectar impresoras", "Conectar unidades de almacenamiento mediante una interfaz serie", "Conectar monitores", "Crear redes locales"], correcta: 1 },
        { id: "fh-052", pregunta: "¿Para qué se utiliza principalmente SCSI?", respuestas: ["Para conexiones inalámbricas", "Para teclados PS/2", "Para discos y periféricos de alto rendimiento", "Para sustituir HDMI"], correcta: 2 },
        { id: "fh-053", pregunta: "¿Qué significan las siglas CPU?", respuestas: ["Central Processing Unit", "Central Processor Utility", "Control Processing Unit", "Computer Personal Unit"], correcta: 0 },
        { id: "fh-054", pregunta: "¿Qué significa CPD?", respuestas: ["Centro de Producción Digital", "Centro de Procesamiento de Datos", "Control de Protección de Datos", "Centro de Programación Distribuida"], correcta: 1 },
        { id: "fh-055", pregunta: "¿Qué hace un formato rápido?", respuestas: ["Sobrescribe todo el disco", "Crea las estructuras del sistema de archivos sin sobrescribir todos los datos", "Repara físicamente el disco", "Cifra automáticamente la partición"], correcta: 1 },
        { id: "fh-056", pregunta: "¿Cuántas particiones admite normalmente GPT en Windows sin ampliar la tabla?", respuestas: ["4", "16", "64", "128"], correcta: 3 },
        { id: "fh-057", pregunta: "¿Qué es la BIOS?", respuestas: ["Un sistema operativo completo", "Firmware que inicializa el hardware y participa en el arranque", "Un gestor de archivos", "Un regulador de energía"], correcta: 1 },
        { id: "fh-058", pregunta: "¿Qué sistema de archivos utiliza Apple en sus sistemas actuales?", respuestas: ["EXT4", "NTFS", "APFS", "ReFS"], correcta: 2 },
        { id: "fh-059", pregunta: "¿Qué permite exportar e importar una máquina virtual?", respuestas: ["Moverla a otro equipo o conservarla como copia", "Actualizar siempre su sistema operativo", "Convertirla en un equipo físico", "Eliminar su disco virtual"], correcta: 0 },
        { id: "fh-060", pregunta: "¿Cuántos discos se necesitan como mínimo para RAID 5?", respuestas: ["2", "3", "4", "5"], correcta: 1 },
        { id: "fh-061", pregunta: "¿Cuántos pines tiene el conector principal de alimentación ATX de una placa base moderna?", respuestas: ["24", "6", "8", "16"], correcta: 0 },
        { id: "fh-062", pregunta: "¿Qué es el direccionamiento indirecto?", respuestas: ["La instrucción obtiene la dirección efectiva mediante otra dirección o un registro", "El dato está incluido directamente en la instrucción", "La CPU no utiliza memoria", "El operando siempre está en la caché"], correcta: 0 },
        { id: "fh-063", pregunta: "¿Qué tipo de EPI se utiliza habitualmente en informática y telecomunicaciones?", respuestas: ["Parcial", "Integral", "General", "Colectivo"], correcta: 0 },
        { id: "fh-064", pregunta: "¿Cuál es una causa frecuente de los accidentes laborales?", respuestas: ["La falta de formación de los trabajadores", "El uso de documentación", "La supervisión preventiva", "El mantenimiento planificado"], correcta: 0 },
        { id: "fh-065", pregunta: "¿Qué es una enfermedad profesional?", respuestas: ["Una enfermedad causada por la actividad o el entorno laboral", "Una enfermedad hereditaria", "Una enfermedad que solo aparece fuera del trabajo", "Cualquier resfriado de un trabajador"], correcta: 0 },
        { id: "fh-066", pregunta: "¿Qué servidores necesita una empresa para filtrar tráfico y ofrecer escritorios virtuales remotos?", respuestas: ["Servidor proxy y servidor de escritorio remoto/virtualización", "Servidor web y servidor de imágenes", "Servidor de impresión y DNS", "Servidor de archivos únicamente"], correcta: 0 },
        { id: "fh-067", pregunta: "¿Qué trabajo influyó decisivamente en la evolución de las primeras máquinas programables?", respuestas: ["La máquina conceptual de Alan Turing de 1936", "El sistema operativo UNIX", "La arquitectura de Steve Jobs", "El lenguaje HTML"], correcta: 0 },
        { id: "fh-068", pregunta: "¿Para qué se desarrolló originalmente la interfaz PATA?", respuestas: ["Para conectar unidades de almacenamiento al bus ISA", "Para conectar tarjetas gráficas a AGP", "Para conectar impresoras", "Para conectar dispositivos USB"], correcta: 0 },
        { id: "fh-069", pregunta: "¿Cuál es la disponibilidad mínima aproximada de un CPD de nivel básico según TIA-942?", respuestas: ["99,67 %", "99,98 %", "99,56 %", "95 %"], correcta: 0 },
        { id: "fh-070", pregunta: "¿Qué sistemas de archivos puede ofrecer el asistente de nuevo volumen simple de Windows?", respuestas: ["NTFS, FAT32 y exFAT, según el tamaño y la versión", "Solo EXT4", "APFS y HFS+", "Únicamente FAT16"], correcta: 0 },
        { id: "fh-071", pregunta: "¿Qué intervalo de temperatura es adecuado para una sala con racks?", respuestas: ["21-23 °C", "30-35 °C", "5-10 °C", "40-45 °C"], correcta: 0 },
        { id: "fh-072", pregunta: "¿Cuál es la diferencia entre una partición primaria y una extendida en MBR?", respuestas: ["La primaria puede alojar un sistema de archivos; la extendida actúa como contenedor de particiones lógicas", "La extendida puede arrancar siempre y la primaria no", "La primaria solo almacena datos temporales", "No existe ninguna diferencia"], correcta: 0 },
        { id: "fh-073", pregunta: "¿Qué guarda una copia de seguridad incremental?", respuestas: ["Los archivos modificados desde la última copia, sea completa o incremental", "Todos los archivos desde la última copia completa", "Solo archivos eliminados", "Siempre el disco completo"], correcta: 0 },
        { id: "fh-074", pregunta: "¿Qué es una imagen de software?", respuestas: ["Una copia exacta de un sistema operativo y sus aplicaciones", "Una fotografía de la pantalla", "Una lista de licencias", "Un controlador gráfico"], correcta: 0 },
        { id: "fh-075", pregunta: "¿Qué tipos de obligaciones adquiere el trabajador respecto al uso de los EPI?", respuestas: ["Obligaciones propias y de carácter subsidiario", "Obligaciones públicas y transferibles", "Solo obligaciones del fabricante", "Ninguna obligación personal"], correcta: 0 },
        { id: "fh-076", pregunta: "¿Qué modo de una controladora SATA habilita funciones avanzadas como NCQ?", respuestas: ["AHCI o modo nativo", "IDE heredado", "VGA", "PATA paralelo"], correcta: 0 },
        { id: "fh-077", pregunta: "¿Qué es DHCP?", respuestas: ["Un protocolo que asigna automáticamente parámetros de red a los dispositivos", "Un protocolo para transferir archivos", "Un sistema de archivos", "Un estándar de vídeo"], correcta: 0 },
        { id: "fh-078", pregunta: "¿Qué es una instantánea de una máquina virtual?", respuestas: ["Una copia de su estado en un momento concreto", "Una copia completa del equipo anfitrión", "Una migración a un equipo físico", "Un tipo de RAID"], correcta: 0 },
        { id: "fh-079", pregunta: "¿Qué es la memoria VRAM?", respuestas: ["La memoria utilizada por la tarjeta gráfica", "La memoria de la BIOS", "La memoria de los dispositivos USB", "La memoria exclusiva del sistema operativo"], correcta: 0 },
        { id: "fh-080", pregunta: "¿Qué es el kernel?", respuestas: ["El núcleo del sistema operativo", "El gestor de arranque", "Un programa de ofimática", "Un tipo de memoria"], correcta: 0 },
        { id: "fh-081", pregunta: "¿Cuánta VRAM se recomienda como mínimo para manejar gráficos a 1080p con cierta soltura?", respuestas: ["4 GB", "100 MB", "256 MB", "512 MB"], correcta: 0 },
        { id: "fh-082", pregunta: "¿De qué trata el Convenio 155 de la Organización Internacional del Trabajo?", respuestas: ["De la seguridad y salud de los trabajadores y su entorno laboral", "De licencias de software", "De redes inalámbricas", "De comercio electrónico"], correcta: 0 },
        { id: "fh-083", pregunta: "¿Cuáles son objetivos de la Directiva 2012/19/UE sobre residuos electrónicos?", respuestas: ["Producción y consumo sostenibles, uso eficiente de recursos y mejor comportamiento ambiental", "Aumentar el consumo energético", "Eliminar la reutilización", "Sustituir la prevención laboral"], correcta: 0 },
        { id: "fh-084", pregunta: "¿Cuál es uno de los objetivos principales de la Directiva 2012/19/UE?", respuestas: ["Contribuir a una producción y un consumo sostenibles", "Regular las contraseñas de usuario", "Definir los niveles RAID", "Controlar los horarios laborales"], correcta: 0 },
        { id: "fh-085", pregunta: "¿Qué servidor gestiona credenciales y privilegios de acceso de una organización?", respuestas: ["Servidor de directorio", "Servidor web", "Servidor de impresión", "Servidor proxy"], correcta: 0 },
        { id: "fh-086", pregunta: "¿En qué unidad se mide la altura de un rack?", respuestas: ["Unidades U", "Vatios", "Píxeles", "Hercios"], correcta: 0 },
        { id: "fh-087", pregunta: "¿Qué característica distingue a PCI Express?", respuestas: ["Utiliza enlaces serie punto a punto", "Utiliza un bus paralelo compartido", "Solo admite una velocidad", "Es un conector de alimentación"], correcta: 0 },
        { id: "fh-088", pregunta: "¿Cómo se instalan habitualmente los programas en Linux?", respuestas: ["Desde repositorios de software mediante un gestor de paquetes", "Mediante el Registro de Windows", "Solo copiando ejecutables .exe", "Editando la BIOS"], correcta: 0 },
        { id: "fh-089", pregunta: "¿Qué copia de seguridad guarda todos los archivos seleccionados?", respuestas: ["Completa", "Incremental", "Diferencial", "Selectiva de cambios"], correcta: 0 },
        { id: "fh-090", pregunta: "¿Qué herramienta de Linux permite crear y restaurar imágenes de disco?", respuestas: ["Clonezilla", "BitLocker", "UFW", "Bash"], correcta: 0 },
        { id: "fh-091", pregunta: "¿Qué dispositivo mantiene temporalmente alimentados los equipos cuando se corta la corriente?", respuestas: ["SAI", "Conmutador", "Router", "Disipador"], correcta: 0 },
        { id: "fh-092", pregunta: "¿Qué componente del sistema operativo se ejecuta en modo privilegiado?", respuestas: ["El kernel", "La interfaz gráfica", "El explorador de archivos", "El procesador de textos"], correcta: 0 },
        { id: "fh-093", pregunta: "¿Qué ventaja principal ofrece un clúster de servidores?", respuestas: ["Alta disponibilidad del servicio", "Menor número de usuarios", "Ausencia total de administración", "Eliminación de la red"], correcta: 0 }
      ]
    }
  ]
};
