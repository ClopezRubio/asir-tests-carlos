(() => {
  "use strict";

  const data = window.ASIR_DATA;
  if (!data) return;

  const test = {
  "id": "aso-asir-aso",
  "asignaturaId": "aso",
  "titulo": "ASIR · Administración de Sistemas Operativos",
  "descripcion": "Banco completo de Administración de Sistemas Operativos importado de Daypo, con sus 85 preguntas y corrección inmediata.",
  "actualizado": "14/12/2026",
  "fuente": {
    "nombre": "Daypo · ASIR - ASO",
    "url": "https://www.daypo.com/asir-aso.html"
  },
  "preguntas": [
    {
      "id": "aso-asir-aso-001",
      "pregunta": "¿Cuántas particiones podemos crear como máximo en un disco con sistema GPT?",
      "respuestas": [
        "Ilimitadas",
        "128",
        "64",
        "4"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-002",
      "pregunta": "¿Qué sistema de archivos de Windows está diseñado para manejar grandes volúmenes de datos en entornos empresariales?",
      "respuestas": [
        "NTFS",
        "ReFS",
        "FAT32",
        "exFAT"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-003",
      "pregunta": "¿Cuál es la función principal de la partición ESP en un sistema UEFI?",
      "respuestas": [
        "Actuar como almacenamiento secundario.",
        "Facilitar la compatibilidad con BIOS.",
        "Alojar el cargador de arranque.",
        "Almacenar datos del usuario."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-004",
      "pregunta": "¿En qué directorio de Linux se almacenan los archivos de configuración del sistema?",
      "respuestas": [
        "/home",
        "/var",
        "/bin",
        "/etc"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-005",
      "pregunta": "¿Cuál es el comando en Linux para listar el contenido de un directorio?",
      "respuestas": [
        "list",
        "dir",
        "ls",
        "show"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-006",
      "pregunta": "¿Cómo se denomina la carpeta personal del superusuario en Linux?",
      "respuestas": [
        "/home/root",
        "/root",
        "/admin",
        "/superuser"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-007",
      "pregunta": "¿Qué sistema de archivos es diseñado por Microsoft específicamente para memorias flash?",
      "respuestas": [
        "NTFS",
        "FAT32",
        "ReFS",
        "exFAT"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-008",
      "pregunta": "En Windows, ¿Dónde se almacena la configuración de arranque de BOOTMGR para sistemas con BIOS y UEFI?",
      "respuestas": [
        "ntldr",
        "winload.efi",
        "bcd",
        "winload.exe"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-009",
      "pregunta": "En qué directorio de Linux se encuentran los archivos ejecutables del usuario?",
      "respuestas": [
        "/bin",
        "/sbin",
        "/usr/local/bin",
        "/usr/bin"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-010",
      "pregunta": "¿Cuál es la función principal del directorio /home en Linux?",
      "respuestas": [
        "Alojar las carpetas personales de los usuarios",
        "Almacenar los archivos temporales del sistema",
        "Contener los ejecutables del sistema",
        "Guardar los archivos de log del sistema"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-011",
      "pregunta": "¿Qué comando se usa para copiar directorios en Linux?",
      "respuestas": [
        "cp -r",
        "mv",
        "ls -l",
        "rm -r"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-012",
      "pregunta": "¿Qué comando se utiliza en Linux para corregir errores en particiones de Linux?",
      "respuestas": [
        "lsblk",
        "mkfs",
        "mount",
        "fsck -a"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-013",
      "pregunta": "¿Cómo se muestra la versión del kernel de Linux en uso?",
      "respuestas": [
        "cat /proc/version",
        "kernel -info",
        "uname -r -v",
        "linux -v"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-014",
      "pregunta": "¿Cuál es el comando para listar todos los paquetes instalados en un sistema Linux usando apt?",
      "respuestas": [
        "apt-get list",
        "dpkg --list",
        "apt list --installed",
        "yum list installed"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-015",
      "pregunta": "¿Cuál es la unidad básica que utiliza el sistema operativo para asignar el uso de la CPU?",
      "respuestas": [
        "Proceso",
        "Hilo",
        "Servicio",
        "Programa"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-016",
      "pregunta": "¿Cómo se finaliza un proceso de forma forzada en Linux?",
      "respuestas": [
        "terminate -force [PID]",
        "kill -9 [PID]",
        "end [PID]",
        "stop -9 [PID]"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-017",
      "pregunta": "¿Qué instrucción en Linux abre un proceso con menor prioridad?",
      "respuestas": [
        "start /low",
        "nice -10 [process name]",
        "top [process name]",
        "start --priority=low"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-018",
      "pregunta": "¿Cómo se gestiona la carga de demonios en Linux sin tener en cuenta niveles de ejecución?",
      "respuestas": [
        "initD",
        "systemd",
        "system V",
        "upstart"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-019",
      "pregunta": "¿En qué consiste el comando ps -e | grep firefox en Linux?",
      "respuestas": [
        "Elimina el proceso de Firefox.",
        "Inicia el navegador Firefox.",
        "Muestra todos los procesos de Firefox en ejecución.",
        "Asigna mayor prioridad a los procesos de Firefox."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-020",
      "pregunta": "¿Cuál es el propósito de systemctl --failed?",
      "respuestas": [
        "Listar todos los servicios fallidos.",
        "Detener todos los servicios que presentan errores.",
        "Reiniciar servicios que han fallado.",
        "Mostrar todos los servicios activos."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-021",
      "pregunta": "¿Qué comando en PowerShell detiene un proceso específico?",
      "respuestas": [
        "Terminate-Process",
        "End-Process",
        "Kill-Process",
        "Stop-Process"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-022",
      "pregunta": "¿Qué comando en Linux muestra el árbol de procesos?",
      "respuestas": [
        "tree prcs",
        "pstree",
        "tree -h",
        "ps tree"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-023",
      "pregunta": "¿Qué función cumple killall nombreProceso en Linux?",
      "respuestas": [
        "Lista todos los procesos por nombre.",
        "Detiene todos los procesos con ese nombre",
        "Crea un nuevo proceso con ese nombre.",
        "Reiniciar todos los procesos con ese nombre."
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-024",
      "pregunta": "¿Qué nombre recibe el proceso que está en espera para ejecutarse en cuanto el procesador pueda asignarle los recursos necesarios?",
      "respuestas": [
        "Suspendido",
        "Preparado",
        "Bloqueado",
        "Esperando"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-025",
      "pregunta": "¿Cómo se llama el estado en el que el proceso no puede continuar con su ejecución hasta que un determinado recurso esté disponible y le sea asignado?",
      "respuestas": [
        "Bloqueado",
        "Esperando",
        "No disponible",
        "Preparado"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-026",
      "pregunta": "¿En qué consiste el algoritmo de planificación SJF?",
      "respuestas": [
        "Prioriza los procesos según una estimación del tiempo que tardarán en ejecutarse.",
        "Los procesos se programan según su orden de llegada.",
        "Los procesos se programan en función del nivel de prioridad asignado.",
        "Divide el tiempo total de CPU en varias porciones o cuantos de tiempo."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-027",
      "pregunta": "¿Qué es el PID de un proceso?",
      "respuestas": [
        "Es la porción de la memoria utilizada por el proceso.",
        "Es el identificador unívoco del proceso.",
        "Es el nivel de prioridad del proceso.",
        "Es el tamaño que ocupa el proceso en la memoria."
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-028",
      "pregunta": "¿Qué protocolo criptográfico se utiliza habitualmente para acceder y gestionar de forma segura un dispositivo remoto?",
      "respuestas": [
        "TLS",
        "SSL",
        "IPSec",
        "SSH"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-029",
      "pregunta": "¿Qué protocolo permite acceder y controlar el escritorio de un ordenador remoto de manera segura independientemente de la plataforma?",
      "respuestas": [
        "Telnet",
        "RDP",
        "SSH",
        "VNC"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-030",
      "pregunta": "¿Cuál es el puerto por defecto para el protocolo RDP?",
      "respuestas": [
        "5900",
        "22",
        "23",
        "3389"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-031",
      "pregunta": "¿Qué servicio de Windows permite administrar las actualizaciones de software dentro de un dominio?",
      "respuestas": [
        "DHCP",
        "Active Directory",
        "WSUS",
        "DNS"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-032",
      "pregunta": "¿Cuál es el comando para generar un par de claves RSA en Linux?",
      "respuestas": [
        "ssh-keygen",
        "generate-rsa-keys",
        "keygen-rsa",
        "rsa-genkey"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-033",
      "pregunta": "¿Qué protocolo de acceso remoto es considerado inseguro por enviar los datos en texto plano?",
      "respuestas": [
        "SSH",
        "VNC",
        "RDP",
        "Telnet"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-034",
      "pregunta": "De entre los siguientes, ¿cuál es un algoritmo de cifrado asimétrico?",
      "respuestas": [
        "TCP",
        "3DES",
        "AES",
        "ECC"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-035",
      "pregunta": "Señala la frase incorrecta sobre el protocolo TLS:",
      "respuestas": [
        "Es el antecesor de SSL.",
        "Emplea certificados digitales para verificar la identidad.",
        "Se utiliza, de manera universal, en navegadores.",
        "Emplea la criptografía para cifrar los datos en la capa de aplicación."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-036",
      "pregunta": "Cuál de las siguientes NO es una característica principal de un servidor de aplicaciones?",
      "respuestas": [
        "Amplificación de señal",
        "Caché de datos",
        "Equilibrio de carga",
        "Seguridad"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-037",
      "pregunta": "¿Cuál es una ventaja de utilizar Servicios de Escritorio Remoto (RDS)?",
      "respuestas": [
        "Dependencia de un solo dispositivo",
        "Integración con el Directorio Activo",
        "Costes de mantenimiento elevados",
        "Mayor consumo de ancho de banda"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-038",
      "pregunta": "¿Qué tipo de licencia se necesita para acceder a los servicios proporcionados por un servidor en una red?",
      "respuestas": [
        "Licencia de servidor",
        "CAL de dispositivo",
        "Licencia de software",
        "ML de dispositivo"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-039",
      "pregunta": "¿Qué función cumple el certificado SSL en la configuración de la puerta de enlace de Escritorio remoto?",
      "respuestas": [
        "Cifrar las comunicaciones entre clientes y servidores.",
        "Acelerar las conexiones de red.",
        "Incrementar la capacidad de almacenamiento.",
        "Reducir el consumo de energía."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-040",
      "pregunta": "¿Qué tipo de ML permite a cualquier usuario administrar cualquier OSE desde un dispositivo en particular?",
      "respuestas": [
        "CAL de usuario",
        "ML por usuario",
        "ML de dispositivo",
        "ML por OSE"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-041",
      "pregunta": "¿Cuál es el mínimo de servidores necesarios para desplegar de forma eficiente una granja de servidores de aplicaciones, sin contar el controlador de dominio?",
      "respuestas": [
        "3",
        "1",
        "4",
        "2"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-042",
      "pregunta": "¿Cómo se garantiza la alta disponibilidad en una granja de servidores de aplicaciones?",
      "respuestas": [
        "A través de la replicación de datos en tiempo real.",
        "Uso exclusivo de software de código abierto.",
        "Utilizando hardware propietario.",
        "Implementando estrictas políticas de seguridad."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-043",
      "pregunta": "¿Qué tipo de licencia es ideal para entornos donde los usuarios son itinerantes?",
      "respuestas": [
        "CAL de dispositivo",
        "ML de dispositivo",
        "ML por usuario",
        "CAL de usuario"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-044",
      "pregunta": "¿Qué protocolo utilizan normalmente los usuarios para conectarse a un servidor de aplicaciones?",
      "respuestas": [
        "SMTP",
        "SNMP",
        "FTP",
        "HTTP/HTTPS"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-045",
      "pregunta": "¿Qué protocolo de impresión es recomendado por su facilidad de implementación en servidores Unix?",
      "respuestas": [
        "SMB",
        "IPP",
        "LPD",
        "CUPS"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-046",
      "pregunta": "¿Qué puerto utiliza el protocolo IPP?",
      "respuestas": [
        "515",
        "139",
        "631",
        "445"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-047",
      "pregunta": "¿Cuál es el propósito principal de una impresora lógica?",
      "respuestas": [
        "Conectar impresoras en red sin drivers.",
        "Actuar como un servidor de impresión.",
        "Conectar directamente al ordenador.",
        "Representar una impresora física dentro del sistema."
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-048",
      "pregunta": "¿Qué opción permite administrar CUPS para aceptar trabajos de cualquier dirección?",
      "respuestas": [
        "--enable-anywhere",
        "--allow-all",
        "--accept-from-any",
        "--remote-any"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-049",
      "pregunta": "¿Cuál de los siguientes es un servicio de directorio popular?",
      "respuestas": [
        "SQL",
        "HTTP",
        "FTP",
        "LDAP"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-050",
      "pregunta": "¿Qué tipo de estructura utiliza LDAP para organizar la información?",
      "respuestas": [
        "Lineal.",
        "Malla.",
        "Árbol.",
        "Circular."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-051",
      "pregunta": "¿Cuál es la función de un controlador de dominio con rol de maestro de infraestructura?",
      "respuestas": [
        "Actualizar el esquema de los servicios de dominio del AD",
        "Asignar nombres de dominio y particiones del directorio",
        "Tiene preferencia en la replicación de los cambios de contraseña",
        "Actualizar las referencias de objeto en su dominio que apuntan a un objeto en otro dominio"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-052",
      "pregunta": "¿Cuál de las siguientes opciones NO es un filtro lógico utilizado en LDAP?",
      "respuestas": [
        "!",
        "|",
        "+",
        "&"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-053",
      "pregunta": "¿Qué operación LDAP permite iniciar una sesión nueva en el servidor?",
      "respuestas": [
        "Delete",
        "Add",
        "Search",
        "Bind"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-054",
      "pregunta": "¿Cuál es el propósito principal de las unidades organizativas en un Directorio Activo?",
      "respuestas": [
        "Almacenar políticas de red",
        "Definir las reglas de acceso a internet",
        "Agrupar objetos relacionados, como usuarios y dispositivos",
        "Configurar los parámetros del servidor físico"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-055",
      "pregunta": "¿Qué representa el \"bosque\" en un Directorio Activo?",
      "respuestas": [
        "Un protocolo de comunicación específico.",
        "Un tipo de política de seguridad.",
        "Una única base de datos que almacena toda la configuración de red.",
        "Un conjunto de árboles de dominio cuyos espacios de nombres no son contiguos."
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-056",
      "pregunta": "¿Qué permite el catálogo global en un Directorio Activo?",
      "respuestas": [
        "Buscar objetos en todo el bosque.",
        "Gestionar las configuraciones de red",
        "Almacenar todas las políticas de seguridad",
        "Controlar el acceso a internet"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-057",
      "pregunta": "¿Cuál es la función del maestro de esquema en un Directorio Activo?",
      "respuestas": [
        "Asignar identificadores relativos a los controladores de dominio",
        "Replicar datos entre los controladores de dominio",
        "Gestionar las contraseñas de los usuarios",
        "Actualizar el esquema de los servicios de dominio"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-058",
      "pregunta": "¿Qué representa el atributo \"cn\" en la nomenclatura LDAP?",
      "respuestas": [
        "Unidad organizativa.",
        "Componente de dominio.",
        "Nombre común.",
        "Identificador de usuario."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-059",
      "pregunta": "¿Cuál es el propósito de las listas de control de acceso (ACL) en un Directorio Activo?",
      "respuestas": [
        "Listar todos los usuarios y sus roles",
        "Establecer las políticas de replicación de datos",
        "Configurar la infraestructura de red",
        "Definir los permisos sobre los objetos del directorio"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-060",
      "pregunta": "¿Qué protocolo proporciona acceso remoto seguro a los dispositivos mediante una interfaz de línea de órdenes?",
      "respuestas": [
        "HTTP",
        "DHCP",
        "SSH",
        "DNS"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-061",
      "pregunta": "¿Qué servicio de Windows permite compartir carpetas ubicadas en diferentes servidores bajo un único espacio de nombres lógico?",
      "respuestas": [
        "NFS",
        "DFS",
        "iSCSI",
        "Samba"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-062",
      "pregunta": "¿Cuál de los siguientes NO es un desafío mencionado en los entornos de red heterogéneos?",
      "respuestas": [
        "Velocidad de conexión a Internet.",
        "Seguridad.",
        "Intercompatibilidad.",
        "Rendimiento."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-063",
      "pregunta": "¿Qué protocolo basado en SSH se utiliza para la transferencia segura de archivos?",
      "respuestas": [
        "SMTP",
        "POP3",
        "SFTP",
        "HTTP"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-064",
      "pregunta": "¿Qué estrategia permite el despliegue rápido de sistemas operativos y entornos de software incluso dentro de una misma máquina física?",
      "respuestas": [
        "Control de acceso.",
        "Virtualización.",
        "Cloud Computing.",
        "Uso de estándares."
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-065",
      "pregunta": "¿Cuál es el principal beneficio de integrar un directorio único en un escenario multisistema y multiplataforma?",
      "respuestas": [
        "Simplificar la configuración de hardware.",
        "Optimizar el rendimiento global de la red.",
        "Proporcionar una interfaz de usuario única.",
        "Garantizar la interoperabilidad de los sistemas."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-066",
      "pregunta": "¿Cuál es el propósito de la resolución inversa de nombres en DNS?",
      "respuestas": [
        "A partir del registro AAAA se obtiene el nombre del anfitrión.",
        "A partir del nombre de anfitrión se obtiene su dirección IP.",
        "El nombre de anfitrión se obtiene a partir del servidor de nombres.",
        "A partir de una dirección IP se obtiene el nombre del anfitrión."
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-067",
      "pregunta": "¿Qué opción de NFS permite la lectura y escritura en la carpeta especificada?",
      "respuestas": [
        "sync",
        "rw",
        "no_root_check",
        "no_root_squash"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-068",
      "pregunta": "¿Qué simboliza el punto (.) en una expresión regular?",
      "respuestas": [
        "Fin de una línea.",
        "El inicio de una línea.",
        "Cualquier carácter alfanumérico.",
        "Cualquier carácter excepto el de nueva línea."
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-069",
      "pregunta": "¿Cómo se llama a otro archivo batch en Windows?",
      "respuestas": [
        "BATCHRUN",
        "START",
        "CALL",
        "EXECUTE"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-070",
      "pregunta": "¿Cuál es el comando para añadir un comentario en un archivo batch?",
      "respuestas": [
        "/*",
        "//",
        "REM",
        "#"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-071",
      "pregunta": "¿Para qué se utiliza la directiva Set-ExecutionPolicy en PowerShell?",
      "respuestas": [
        "Para ejecutar la actualización de PowerShell",
        "Para instalar módulos",
        "Para modificar la política de ejecución",
        "Para definir variables de ejecución"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-072",
      "pregunta": "¿Cuál es la finalidad de la orden Get-Command en PowerShell?",
      "respuestas": [
        "Obtener una lista de todos los comandos disponibles.",
        "Crear un nuevo comando.",
        "Eliminar un comando existente.",
        "Ejecutar un comando específico."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-073",
      "pregunta": "¿Qué resultado obtenemos al ejecutar el comando echo $fecha en Bash?",
      "respuestas": [
        "Guarda la fecha actual en la variable fecha",
        "Inicializa la variable fecha sin asignarle un valor",
        "Muestra el valor de la variable fecha",
        "Compara la fecha actual con el valor de la variable"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-074",
      "pregunta": "¿Qué operador se utiliza en Bash para la ejecución de tareas en segundo plano?",
      "respuestas": [
        "&",
        "|",
        ";",
        "//"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-075",
      "pregunta": "¿Qué orden se utiliza en PowerShell para obtener un valor introducido por el usuario?",
      "respuestas": [
        "Get-input",
        "Read-input",
        "Read-host",
        "Input-read"
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-076",
      "pregunta": "¿Cuál es el propósito de la orden chmod +x script.sh en Linux?",
      "respuestas": [
        "Modificar los permisos de ejecución",
        "Cambiar el propietario del archivo",
        "Crear un enlace simbólico",
        "Comprimir el archivo"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-077",
      "pregunta": "¿Qué característica de Bash permite conectar la salida de una orden como entrada de otra?",
      "respuestas": [
        "Redirección",
        "Tuberías",
        "Ejecución en segundo plano",
        "Sustitución de órdenes"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-078",
      "pregunta": "¿Cuál es el propósito de la orden grep en Bash?",
      "respuestas": [
        "Ordenar el contenido de un archivo.",
        "Filtrar líneas que cumplan con un patrón específico.",
        "Editar archivos de texto.",
        "Cambiar los permisos de un archivo."
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-079",
      "pregunta": "¿Qué operador se utiliza en PowerShell para la concatenación de cadenas?",
      "respuestas": [
        ".",
        "+",
        ";",
        "#"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-080",
      "pregunta": "¿Cuál es el resultado de ejecutar el script calculoEdad.sh 2?",
      "respuestas": [
        "2 -le 18",
        "Eres menor de edad",
        "Eres mayor de edad",
        "No devuelve resultado"
      ],
      "correcta": 1
    },
    {
      "id": "aso-asir-aso-081",
      "pregunta": "¿Cuál es el resultado que mostrará el \"echo\" del siguiente código, sabiendo que ciencias=7 y letras=8?",
      "respuestas": [
        "El programa no se ejecuta, devuelve un error",
        "Nota media: 7,5",
        "Nota media: 8",
        "Nota media: 7"
      ],
      "correcta": 3
    },
    {
      "id": "aso-asir-aso-082",
      "pregunta": "El siguiente código está alojado en un archivo de nombre parimpar.sh. \nAl ejecutar la línea ./parimpar.sh 7 ¿Qué resultado se obtendría?",
      "respuestas": [
        "El resultado sería: Par",
        "El resultado sería: 3.5",
        "El resultado sería: Impar",
        "El programa no admite la inclusión de parámetros de entrada."
      ],
      "correcta": 2
    },
    {
      "id": "aso-asir-aso-083",
      "pregunta": "¿Cuál es la función del siguiente código en bash?",
      "respuestas": [
        "Crea un archivo nombre.txt con el contenido introducido para la variable Name.",
        "Crea un archivo Name.txt con el contenido \"Nombre\".",
        "Crea un archivo nombre.txt con el contenido \"Name\".",
        "Devuelve un error."
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-084",
      "pregunta": "¿Qué significan las siglas WSUS?",
      "respuestas": [
        "Windows Server Update Services",
        "Waiting Since Updates Started",
        "Windows Server Upgrade Services",
        "Windows Server Unexpected Shutdown"
      ],
      "correcta": 0
    },
    {
      "id": "aso-asir-aso-085",
      "pregunta": "¿Cuál es la definición de CUPS?",
      "respuestas": [
        "Centralized UNIX Printing System",
        "Common UNIX Printing System",
        "Centralized User Printing Server",
        "Common User Printing Server"
      ],
      "correcta": 1
    }
  ]
};
  const indice = data.tests.findIndex((item) => item.id === test.id);
  if (indice >= 0) data.tests[indice] = test;
  else data.tests.push(test);
})();

