(() => {
  "use strict";

  const data = window.ASIR_DATA;
  if (!data) return;

  const test = {
  "id": "aso-asir-aso",
  "asignaturaId": "aso",
  "titulo": "ASIR · Administración de Sistemas Operativos",
  "descripcion": "Banco de 85 preguntas de Daypo, revisado con el manual de ILERNA (3.ª edición, marzo de 2026), con explicaciones y referencias.",
  "actualizado": "14/12/2026",
  "fuente": {
    "nombre": "Daypo · ASIR - ASO",
    "url": "https://www.daypo.com/asir-aso.html"
  },
  "preguntas": [
    {
      "id": "aso-asir-aso-001",
      "pregunta": "Según el esquema GPT de Windows descrito en el temario, ¿cuántas particiones se pueden crear como máximo?",
      "respuestas": [
        "Ilimitadas",
        "128",
        "64",
        "4"
      ],
      "correcta": 1,
      "explicacion": "En el esquema GPT que describe el libro se pueden crear hasta 128 particiones primarias sin tener que recurrir a la partición extendida de MBR.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 73
      }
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
      "correcta": 1,
      "explicacion": "ReFS es un sistema de archivos orientado a almacenamiento empresarial y servidores. Está pensado para gestionar grandes volúmenes de datos con mayor resistencia a errores.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "75–76"
      }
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
      "correcta": 2,
      "explicacion": "La ESP es una partición independiente desde la que el firmware UEFI localiza los archivos necesarios para iniciar el sistema operativo, incluido su cargador.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 75
      }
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
      "correcta": 3,
      "explicacion": "En /etc se guarda la configuración general del sistema y de sus servicios. Las configuraciones personales de cada usuario normalmente están en su carpeta personal.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 86
      }
    },
    {
      "id": "aso-asir-aso-005",
      "pregunta": "¿Qué comando de Bash utiliza el temario para listar el contenido de un directorio?",
      "respuestas": [
        "list",
        "cd",
        "ls",
        "show"
      ],
      "correcta": 2,
      "explicacion": "ls muestra las entradas de un directorio. Por ejemplo, ls /home lista su contenido; cd, por el contrario, cambia de directorio. La orden dir también existe en GNU/Linux, por lo que se ha sustituido esa opción ambigua de Daypo.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 89
      }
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
      "correcta": 1,
      "explicacion": "El usuario root tiene su propia carpeta personal, /root, fuera de /home, donde suelen estar las carpetas de los usuarios normales.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 86
      }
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
      "correcta": 3,
      "explicacion": "exFAT es una variante de FAT pensada principalmente para memorias flash. A diferencia de FAT32, admite archivos de más de 4 GiB.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 76
      }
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
      "correcta": 2,
      "explicacion": "BCD significa Boot Configuration Data. Es el almacén de configuración que consulta BOOTMGR antes de pasar el control al cargador de Windows. No es el propio ejecutable de arranque.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 79
      }
    },
    {
      "id": "aso-asir-aso-009",
      "pregunta": "¿En qué directorio de Linux se ubican los ejecutables de los paquetes de la distribución dentro de /usr?",
      "respuestas": [
        "/bin",
        "/sbin",
        "/usr/local/bin",
        "/usr/bin"
      ],
      "correcta": 3,
      "explicacion": "/usr/bin aloja los ejecutables de los paquetes distribuidos con el sistema. /usr/local/bin se reserva habitualmente para programas instalados localmente por el administrador.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 86
      }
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
      "correcta": 0,
      "explicacion": "/home reúne las carpetas personales de los usuarios ordinarios, con sus documentos y ajustes. Los registros suelen estar en /var/log.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 86
      }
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
      "correcta": 0,
      "explicacion": "La opción -r de cp hace una copia recursiva, incluyendo los archivos y subdirectorios de la carpeta de origen. mv mueve y rm elimina.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 89
      }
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
      "correcta": 3,
      "explicacion": "fsck comprueba el sistema de archivos; la opción -a solicita la reparación automática cuando está soportada. La partición debe desmontarse antes de repararla.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 89
      }
    },
    {
      "id": "aso-asir-aso-013",
      "pregunta": "¿Qué orden uname permite mostrar la versión del núcleo de Linux en uso?",
      "respuestas": [
        "cat /proc/version",
        "kernel -info",
        "uname -r -v",
        "linux -v"
      ],
      "correcta": 2,
      "explicacion": "uname -r muestra la versión de publicación del núcleo y -v aporta información sobre su compilación. Ambos parámetros se pueden combinar.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 94
      }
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
      "correcta": 2,
      "explicacion": "apt list --installed filtra el listado de APT para mostrar los paquetes instalados; apt list sin ese filtro incluye los disponibles.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 100
      }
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
      "correcta": 1,
      "explicacion": "El hilo representa una secuencia de ejecución que el planificador puede asignar a la CPU. Un proceso puede contener varios hilos que comparten recursos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 41
      }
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
      "correcta": 1,
      "explicacion": "kill -9 envía SIGKILL al PID indicado. Fuerza la terminación del proceso, a diferencia de SIGTERM (15), que permite una finalización ordenada.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 49
      }
    },
    {
      "id": "aso-asir-aso-017",
      "pregunta": "¿Qué instrucción en Linux abre un proceso con menor prioridad?",
      "respuestas": [
        "start /low",
        "nice -n 10 [nombre del proceso]",
        "top [process name]",
        "start --priority=low"
      ],
      "correcta": 1,
      "explicacion": "Un valor nice más alto implica menor prioridad de CPU. nice -n 10 es la sintaxis explícita para reducir la prioridad; el ejemplo nice -10 del libro utiliza una sintaxis equivalente antigua.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 49
      }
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
      "correcta": 1,
      "explicacion": "systemd organiza el arranque y los demonios mediante unidades y objetivos (targets), en lugar de depender de los niveles de ejecución tradicionales de SysV init.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 53
      }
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
      "correcta": 2,
      "explicacion": "ps -e lista los procesos del sistema. La tubería | pasa esa lista a grep, que conserva las líneas que contienen firefox.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 48
      }
    },
    {
      "id": "aso-asir-aso-020",
      "pregunta": "¿Cuál es el propósito de systemctl --failed?",
      "respuestas": [
        "Listar todas las unidades fallidas.",
        "Detener todos los servicios que presentan errores.",
        "Reiniciar servicios que han fallado.",
        "Mostrar todos los servicios activos."
      ],
      "correcta": 0,
      "explicacion": "systemctl --failed muestra las unidades de systemd que están en estado fallido. No las detiene ni las reinicia.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 54
      }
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
      "correcta": 3,
      "explicacion": "Stop-Process es el cmdlet que permite terminar procesos en PowerShell, por ejemplo mediante su identificador con -Id.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 45
      }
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
      "correcta": 1,
      "explicacion": "pstree representa los procesos mediante una estructura jerárquica, de modo que se pueden ver las relaciones entre padres e hijos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 48
      }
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
      "correcta": 1,
      "explicacion": "killall aplica la señal a los procesos que coinciden con el nombre indicado. kill, en cambio, suele dirigirse a un PID concreto.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 49
      }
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
      "correcta": 1,
      "explicacion": "Un proceso preparado puede ejecutarse y está esperando su turno para recibir CPU. Si tuviera que esperar por un recurso o evento, estaría bloqueado.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 40
      }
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
      "correcta": 0,
      "explicacion": "Un proceso bloqueado no puede avanzar hasta que llegue el recurso o evento que necesita. Después puede volver a la cola de preparados.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 40
      }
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
      "correcta": 0,
      "explicacion": "SJF (Shortest Job First) selecciona el trabajo que se estima que tardará menos. FCFS lo hace por orden de llegada y Round Robin reparte turnos de CPU.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 42
      }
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
      "correcta": 1,
      "explicacion": "El PID identifica de forma única a un proceso mientras existe. Permite consultar su estado o enviarle señales sin confundirlo con otras instancias.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 41
      }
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
      "correcta": 3,
      "explicacion": "SSH establece una conexión cifrada y autenticada para manejar equipos remotos. Telnet ofrece acceso similar, pero no protege los datos transmitidos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 107
      }
    },
    {
      "id": "aso-asir-aso-029",
      "pregunta": "¿Qué protocolo de escritorio remoto multiplataforma utiliza normalmente el puerto 5900?",
      "respuestas": [
        "Telnet",
        "RDP",
        "SSH",
        "VNC"
      ],
      "correcta": 3,
      "explicacion": "VNC permite controlar gráficamente equipos de distintas plataformas mediante un cliente y un servidor. La seguridad depende de que se configure el cifrado o un túnel seguro.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "107–108"
      }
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
      "correcta": 3,
      "explicacion": "RDP utiliza de forma predeterminada el puerto 3389. SSH suele utilizar el 22, Telnet el 23 y VNC el 5900.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 108
      }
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
      "correcta": 2,
      "explicacion": "WSUS centraliza la distribución y aprobación de actualizaciones de Microsoft en los equipos administrados, evitando gestionar cada máquina individualmente.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 122
      }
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
      "correcta": 0,
      "explicacion": "ssh-keygen genera pares de claves para la autenticación SSH. Para solicitar explícitamente RSA se puede ejecutar ssh-keygen -t rsa.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 112
      }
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
      "correcta": 3,
      "explicacion": "Telnet envía los datos y las credenciales sin cifrar, de modo que pueden ser interceptados. SSH es la alternativa segura para administración remota.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 108
      }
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
      "correcta": 3,
      "explicacion": "ECC utiliza criptografía de clave pública basada en curvas elípticas. AES y 3DES son simétricos; TCP es un protocolo de transporte.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 109
      }
    },
    {
      "id": "aso-asir-aso-035",
      "pregunta": "Señala la frase incorrecta sobre el protocolo TLS:",
      "respuestas": [
        "Es el antecesor de SSL.",
        "Emplea certificados digitales para verificar la identidad.",
        "Se utiliza, de manera universal, en navegadores.",
        "Utiliza criptografía para proteger los datos durante su transmisión."
      ],
      "correcta": 0,
      "explicacion": "TLS apareció después de SSL y lo reemplazó. Por eso es incorrecto decir que TLS fue su antecesor.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 109
      }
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
      "correcta": 0,
      "explicacion": "Un servidor de aplicaciones puede almacenar datos en caché, repartir carga y aplicar controles de seguridad. Amplificar señales es una tarea de dispositivos de comunicaciones.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 134
      }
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
      "correcta": 1,
      "explicacion": "RDS puede integrarse con Active Directory para centralizar cuentas, permisos y aplicaciones disponibles para los usuarios del dominio.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 137
      }
    },
    {
      "id": "aso-asir-aso-038",
      "pregunta": "¿Qué tipo de licencia CAL permite que varios usuarios accedan a los servicios del servidor desde un mismo equipo?",
      "respuestas": [
        "Licencia de servidor",
        "CAL de dispositivo",
        "Licencia de software",
        "ML de dispositivo"
      ],
      "correcta": 1,
      "explicacion": "Una CAL de dispositivo autoriza el acceso desde un equipo concreto a varios usuarios. Si se quiere licenciar a una persona que usa varios equipos, se elige una CAL de usuario.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 139
      }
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
      "correcta": 0,
      "explicacion": "El certificado permite autenticar la puerta de enlace y establecer una conexión cifrada con los clientes. Su nombre debe coincidir con el nombre DNS completo del servidor.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 144
      }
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
      "correcta": 2,
      "explicacion": "La ML de dispositivo concede derechos de administración de entornos de sistema operativo (OSE) desde un equipo, independientemente de quién lo utilice.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 139
      }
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
      "correcta": 0,
      "explicacion": "En el modelo de granja del libro se distribuyen los roles principales entre tres servidores: host de sesión, agente de conexión y puerta de enlace/acceso web. No se cuenta el controlador de dominio.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 154
      }
    },
    {
      "id": "aso-asir-aso-042",
      "pregunta": "¿Cómo se garantiza la alta disponibilidad en una granja de servidores de aplicaciones?",
      "respuestas": [
        "Redirigiendo las conexiones a otros servidores si uno falla.",
        "Uso exclusivo de software de código abierto.",
        "Utilizando hardware propietario.",
        "Implementando estrictas políticas de seguridad."
      ],
      "correcta": 0,
      "explicacion": "Si un servidor falla o está en mantenimiento, el agente de conexión dirige nuevas conexiones hacia otros servidores disponibles. Así se evita depender de un único host.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 153
      }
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
      "correcta": 3,
      "explicacion": "La CAL de usuario está asociada a la persona, no a un equipo concreto. Es apropiada cuando un usuario necesita conectarse desde distintos dispositivos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 139
      }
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
      "correcta": 3,
      "explicacion": "Los servidores de aplicaciones del modelo web proporcionan acceso mediante HTTP o su variante cifrada HTTPS. SMTP se utiliza para correo, FTP para archivos y SNMP para gestión de red.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 134
      }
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
      "correcta": 2,
      "explicacion": "LPD (Line Printer Daemon) es un protocolo clásico de impresión que el libro destaca por su sencillez de implementación en Unix.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 158
      }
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
      "correcta": 2,
      "explicacion": "IPP utiliza normalmente TCP 631 para enviar y gestionar trabajos de impresión. LPD emplea el 515 y SMB suele utilizar el 445.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 159
      }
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
      "correcta": 3,
      "explicacion": "Una impresora lógica es la representación virtual de una impresora física. Permite definir colas, configuraciones o reglas de acceso diferentes para un mismo dispositivo.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 161
      }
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
      "correcta": 3,
      "explicacion": "cupsctl --remote-any habilita la recepción de trabajos desde cualquier dirección. --remote-admin, en cambio, habilita la administración remota.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 175
      }
    },
    {
      "id": "aso-asir-aso-049",
      "pregunta": "¿Cuál de los siguientes es un protocolo popular de acceso a servicios de directorio?",
      "respuestas": [
        "SQL",
        "HTTP",
        "FTP",
        "LDAP"
      ],
      "correcta": 3,
      "explicacion": "LDAP permite consultar y modificar información de un directorio, por ejemplo sus cuentas, grupos y recursos. SQL, HTTP y FTP tienen otros propósitos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 8
      }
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
      "correcta": 2,
      "explicacion": "LDAP organiza las entradas en un árbol jerárquico. Los nodos tienen nombres que permiten identificar su posición dentro de esa jerarquía.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 10
      }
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
      "correcta": 3,
      "explicacion": "El maestro de infraestructura mantiene actualizadas las referencias a objetos de otros dominios. Actualizar el esquema y administrar los nombres de dominio son funciones de otros roles FSMO.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 16
      }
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
      "correcta": 2,
      "explicacion": "Los filtros lógicos LDAP son AND (&), OR (|) y NOT (!). El símbolo + no corresponde a ninguno de esos operadores.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 28
      }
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
      "correcta": 3,
      "explicacion": "Bind permite establecer la identidad de una sesión LDAP, normalmente mediante autenticación. Search busca entradas, Add añade y Delete elimina.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 13
      }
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
      "correcta": 2,
      "explicacion": "Las OU agrupan objetos del dominio de forma lógica. Facilitan delegar su administración y gestionar configuraciones y permisos sobre grupos de objetos.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 18
      }
    },
    {
      "id": "aso-asir-aso-055",
      "pregunta": "¿Qué representa el \"bosque\" en un Directorio Activo?",
      "respuestas": [
        "Un protocolo de comunicación específico.",
        "Un tipo de política de seguridad.",
        "Una única base de datos que almacena toda la configuración de red.",
        "Una estructura que puede reunir varios árboles de dominio con espacios de nombres no contiguos."
      ],
      "correcta": 3,
      "explicacion": "Un bosque es la estructura superior de Active Directory: puede reunir varios árboles de dominios con espacios de nombres distintos, compartiendo un esquema y relaciones de confianza.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "18–19"
      }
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
      "correcta": 0,
      "explicacion": "El catálogo global conserva información sobre objetos de los dominios del bosque y permite encontrarlos sin conocer previamente el dominio al que pertenecen.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 19
      }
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
      "correcta": 3,
      "explicacion": "El maestro de esquema es el rol FSMO autorizado para modificar las definiciones de clases y atributos del directorio. Existe uno por bosque.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 16
      }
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
      "correcta": 2,
      "explicacion": "cn es la abreviatura de Common Name (nombre común). ou identifica una unidad organizativa, dc un componente de dominio y uid un identificador de usuario.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "9–12"
      }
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
      "correcta": 3,
      "explicacion": "Una ACL establece qué usuarios o grupos tienen permisos sobre un objeto, por ejemplo de lectura o modificación. No es el inventario de usuarios.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 32
      }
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
      "correcta": 2,
      "explicacion": "SSH proporciona una consola remota segura para administrar dispositivos. HTTP, DHCP y DNS tienen funciones diferentes.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 191
      }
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
      "correcta": 1,
      "explicacion": "DFS permite presentar carpetas de distintos servidores mediante una ruta lógica común. Los usuarios no necesitan saber en qué servidor físico está cada recurso.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 213
      }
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
      "correcta": 0,
      "explicacion": "El libro señala dificultades de compatibilidad, seguridad, rendimiento, experiencia de usuario, administración y escalabilidad. No incluye la velocidad de Internet como reto independiente en esa enumeración.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 187
      }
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
      "correcta": 2,
      "explicacion": "SFTP transfiere archivos a través de una conexión SSH. SMTP y POP3 son protocolos de correo y HTTP se utiliza para recursos web.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 191
      }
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
      "correcta": 1,
      "explicacion": "La virtualización y los contenedores permiten desplegar entornos de software de manera rápida y aprovechar una misma máquina física para alojar varios sistemas aislados.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 190
      }
    },
    {
      "id": "aso-asir-aso-065",
      "pregunta": "¿Cuál es el principal beneficio de integrar un directorio único en un escenario multisistema y multiplataforma?",
      "respuestas": [
        "Simplificar la configuración de hardware.",
        "Optimizar el rendimiento global de la red.",
        "Implementar un punto de entrada único a la red.",
        "Garantizar la interoperabilidad de los sistemas."
      ],
      "correcta": 2,
      "explicacion": "El directorio único centraliza la autenticación y el acceso a los recursos de la red. El solucionario (pág. 271) confirma que el beneficio principal es contar con un punto de entrada único, no una interfaz gráfica común.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "191, 271"
      }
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
      "correcta": 3,
      "explicacion": "La resolución inversa parte de una IP y busca su nombre mediante registros PTR. La resolución directa hace lo contrario, normalmente con A o AAAA.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 195
      }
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
      "correcta": 1,
      "explicacion": "rw autoriza operaciones de lectura y escritura sobre el recurso exportado. sync controla cuándo se confirman las escrituras y no_root_squash afecta al tratamiento de root.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 210
      }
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
      "correcta": 3,
      "explicacion": "En las expresiones regulares, el punto suele representar un carácter cualquiera salvo el salto de línea. ^ y $ representan posiciones de inicio y fin.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 241
      }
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
      "correcta": 2,
      "explicacion": "CALL ejecuta otro archivo .bat o una etiqueta del mismo archivo y permite volver al punto desde el que se llamó.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 237
      }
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
      "correcta": 2,
      "explicacion": "REM introduce un comentario en batch. El intérprete no ejecuta ese texto como una orden.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 237
      }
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
      "correcta": 2,
      "explicacion": "Set-ExecutionPolicy modifica la política que determina las condiciones en las que PowerShell permite ejecutar scripts. RemoteSigned es un ejemplo de política.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 251
      }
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
      "correcta": 0,
      "explicacion": "Get-Command descubre órdenes disponibles, incluidos cmdlets y funciones. Se pueden utilizar filtros para limitar la búsqueda.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 251
      }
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
      "correcta": 2,
      "explicacion": "El prefijo $ expande el valor de la variable fecha, y echo lo muestra en la salida estándar. No asigna un valor nuevo a la variable.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "243–244"
      }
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
      "correcta": 0,
      "explicacion": "Colocar & al final de una orden permite iniciarla en segundo plano y seguir utilizando la terminal. | sirve para conectar dos órdenes.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 239
      }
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
      "correcta": 2,
      "explicacion": "Read-Host solicita texto al usuario a través de la consola y devuelve el valor introducido. Write-Host realiza la operación de salida.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 252
      }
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
      "correcta": 0,
      "explicacion": "chmod +x añade el permiso de ejecución del archivo. Esto permite ejecutar directamente un script que tenga indicado su intérprete.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 243
      }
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
      "correcta": 1,
      "explicacion": "La tubería | conecta la salida estándar de una orden con la entrada estándar de otra. Permite encadenar herramientas, como ps y grep.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 238
      }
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
      "correcta": 1,
      "explicacion": "grep selecciona las líneas que coinciden con el patrón indicado, incluidos patrones expresados mediante expresiones regulares.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 246
      }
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
      "correcta": 1,
      "explicacion": "En PowerShell, + también concatena cadenas: 'hola' + ' mundo' produce 'hola mundo'. Con números realiza una suma.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 253
      }
    },
    {
      "id": "aso-asir-aso-080",
      "pregunta": "¿Cuál es el resultado de ejecutar el script calculoEdad.sh 2? (Código de práctica reconstruido)",
      "respuestas": [
        "2 -le 18",
        "Eres menor de edad",
        "Eres mayor de edad",
        "No devuelve resultado"
      ],
      "correcta": 1,
      "codigo": "#!/bin/bash\nif [ \"$1\" -lt 18 ]; then\n  echo \"Eres menor de edad\"\nelse\n  echo \"Eres mayor de edad\"\nfi",
      "explicacion": "$1 recibe el primer argumento del script, que vale 2. Como 2 es menor que 18, la condición es verdadera y se imprime el mensaje de menor de edad.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "245–248"
      }
    },
    {
      "id": "aso-asir-aso-081",
      "pregunta": "¿Qué mostrará echo si ciencias=7 y letras=8? (Código de práctica reconstruido)",
      "respuestas": [
        "El programa no se ejecuta, devuelve un error",
        "Nota media: 7,5",
        "Nota media: 8",
        "Nota media: 7"
      ],
      "correcta": 3,
      "codigo": "media=$(((ciencias + letras) / 2))\necho \"Nota media: $media\"",
      "explicacion": "La expansión aritmética $((...)) de Bash opera con enteros. (7 + 8) / 2 da 7 porque la división descarta la parte fraccionaria.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 247
      }
    },
    {
      "id": "aso-asir-aso-082",
      "pregunta": "Al ejecutar ./parimpar.sh 7, ¿qué resultado se obtiene? (Código de práctica reconstruido)",
      "respuestas": [
        "El resultado sería: Par",
        "El resultado sería: 3.5",
        "El resultado sería: Impar",
        "El programa no admite la inclusión de parámetros de entrada."
      ],
      "correcta": 2,
      "codigo": "#!/bin/bash\nif (( $1 % 2 == 0 )); then\n  echo \"Par\"\nelse\n  echo \"Impar\"\nfi",
      "explicacion": "El operador % calcula el resto de una división. Al dividir 7 entre 2 queda resto 1, así que no se cumple la condición de paridad.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": "247–248"
      }
    },
    {
      "id": "aso-asir-aso-083",
      "pregunta": "¿Cuál es la función del siguiente código Bash? (Código de práctica reconstruido)",
      "respuestas": [
        "Crea un archivo nombre.txt con el contenido introducido para la variable Name.",
        "Crea un archivo Name.txt con el contenido \"Nombre\".",
        "Crea un archivo nombre.txt con el contenido \"Name\".",
        "Devuelve un error."
      ],
      "correcta": 0,
      "codigo": "read -p \"Nombre: \" Name\necho \"$Name\" > nombre.txt",
      "explicacion": "read guarda el texto introducido en la variable Name. echo lo expande y > redirige la salida a nombre.txt, creando el archivo o sobrescribiendo su contenido anterior.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 246
      }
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
      "correcta": 0,
      "explicacion": "Windows Server Update Services es la herramienta de Microsoft para administrar actualizaciones de equipos Windows desde un servidor central.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 122
      }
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
      "correcta": 1,
      "explicacion": "CUPS significa Common UNIX Printing System. Es un sistema de impresión que gestiona impresoras, colas y trabajos en sistemas tipo Unix.",
      "referencia": {
        "libro": "Administración de Sistemas Operativos",
        "edicion": "3.ª ed. (marzo de 2026)",
        "pagina": 162
      }
    }
  ]
};
  const practicas = [
    {
      "id": "aso-preparacion-examen",
      "asignaturaId": "aso",
      "complementaria": true,
      "titulo": "Preparación examen ASO · JIL",
      "descripcion": "Practica órdenes de Linux, Bash y PowerShell, gestión de procesos y servicios de red.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de JIL",
        "url": "https://www.daypo.com/preparacion-examen-aso.html"
      },
      "preguntas": [
        {
          "id": "aso-preparacion-examen-001",
          "pregunta": "Un script guarda el usuario actual con printf '%s\\n' \"$usuario\" >> registro.txt. El archivo ya contiene dos usuarios. ¿Qué pasa al ejecutarlo?",
          "respuestas": [
            "El archivo se sustituye por completo",
            "Se añade literalmente el texto $usuario",
            "Se imprime el valor en pantalla y se conserva el archivo",
            "Se añade al final una línea con el valor de usuario"
          ],
          "correcta": 3,
          "explicacion": "La redirección >> añade al final y crea el archivo si todavía no existe. Las comillas dobles permiten expandir la variable."
        },
        {
          "id": "aso-preparacion-examen-002",
          "pregunta": "Un alumno quiere ver el nombre del kernel y después su versión de lanzamiento. ¿Qué orden le muestra ambos datos?",
          "respuestas": [
            "uname -m",
            "lsb_release -sc",
            "whoami",
            "uname -sr"
          ],
          "correcta": 3,
          "explicacion": "En uname, -s muestra el nombre del kernel y -r el release del kernel. El nombre de la distribución es un dato distinto."
        },
        {
          "id": "aso-preparacion-examen-003",
          "pregunta": "¿Qué comando muestra las líneas de inventario.txt que empiezan exactamente por PC-?",
          "respuestas": [
            "grep 'PC-$' inventario.txt",
            "grep '^PC-' inventario.txt",
            "grep '^PC-$' inventario.txt",
            "grep -v 'PC-' inventario.txt"
          ],
          "correcta": 1,
          "explicacion": "El ancla ^ obliga a que PC- aparezca al inicio de la línea. Con $ al final del patrón buscarías un sufijo o una coincidencia de línea completa."
        },
        {
          "id": "aso-preparacion-examen-004",
          "pregunta": "La salida de ps -e es larga. ¿Para qué sirve pasarla por grep nginx?",
          "respuestas": [
            "Para mostrar solo la ruta del ejecutable de nginx",
            "Para pedirle a ps que cambie la prioridad de nginx",
            "Para mostrar únicamente las líneas que contienen nginx",
            "Para cerrar los procesos que coincidan"
          ],
          "correcta": 2,
          "explicacion": "La tubería entrega el texto de ps a grep, que lo filtra por patrón. La salida puede contener cualquier línea con nginx, incluida la del propio grep."
        },
        {
          "id": "aso-preparacion-examen-005",
          "pregunta": "Un script tiene permisos de ejecución y quieres retirarlos únicamente al propietario. ¿Cuál es la orden?",
          "respuestas": [
            "chmod g-x copia.sh",
            "chmod u+x copia.sh",
            "chmod u-w copia.sh",
            "chmod u-x copia.sh"
          ],
          "correcta": 3,
          "explicacion": "u selecciona al propietario. -x retira el permiso de ejecución y +x lo añadiría."
        },
        {
          "id": "aso-preparacion-examen-006",
          "pregunta": "Quieres copiar una carpeta con su contenido y conservar, entre otros atributos, los tiempos de modificación. ¿Qué orden GNU encaja?",
          "respuestas": [
            "rm -r origen destino",
            "cp -t origen destino",
            "mv origen destino",
            "cp -a origen destino"
          ],
          "correcta": 3,
          "explicacion": "En GNU cp, -a recorre el árbol y procura conservar sus atributos, incluidos los tiempos de modificación."
        },
        {
          "id": "aso-preparacion-examen-007",
          "pregunta": "¿Qué resultado devuelve 7 / 2 dentro de una expansión aritmética Bash como $((7 / 2))?",
          "respuestas": [
            "3.5",
            "0",
            "3",
            "4"
          ],
          "correcta": 2,
          "explicacion": "La aritmética de Bash usa enteros. Al dividir 7 entre 2, la parte fraccionaria se descarta."
        },
        {
          "id": "aso-preparacion-examen-008",
          "pregunta": "Un script debe tratar el 10 como un valor válido dentro de un límite de 10. ¿Qué prueba numérica usarías?",
          "respuestas": [
            "[ \"$valor\" -le 10 ]",
            "[ \"$valor\" -lt 10 ]",
            "[ \"$valor\" -eq 11 ]",
            "[ \"$valor\" -ge 10 ]"
          ],
          "correcta": 0,
          "explicacion": "-le significa menor o igual y acepta el propio límite. -lt compara únicamente si el valor es menor."
        },
        {
          "id": "aso-preparacion-examen-009",
          "pregunta": "¿Qué hace Bash con ./informe.sh & cuando lo lanzas desde una terminal interactiva?",
          "respuestas": [
            "Espera a que termine antes de mostrar el prompt",
            "Inicia el script en segundo plano y permite seguir usando la terminal",
            "Ejecuta el script solo si tuvo éxito la orden anterior",
            "Envía la salida del script a un archivo llamado &"
          ],
          "correcta": 1,
          "explicacion": "Un & final ejecuta la lista de forma asíncrona. La terminal vuelve a estar disponible sin esperar a que el script termine."
        },
        {
          "id": "aso-preparacion-examen-010",
          "pregunta": "¿Qué expresión se usa en un script Batch para invocar un segundo .bat y continuar después con el primero?",
          "respuestas": [
            "CLS utilidades.bat",
            "REM utilidades.bat",
            "ECHO utilidades.bat",
            "CALL utilidades.bat"
          ],
          "correcta": 3,
          "explicacion": "CALL permite ejecutar otro archivo por lotes y devolver el control al que lo llamó."
        },
        {
          "id": "aso-preparacion-examen-011",
          "pregunta": "¿Qué instrucción puedes poner al principio de una línea de un .bat para documentar un paso?",
          "respuestas": [
            "SET Copiar los registros",
            "ECHO Copiar los registros",
            "PAUSE Copiar los registros",
            "REM Copiar los registros"
          ],
          "correcta": 3,
          "explicacion": "REM introduce un comentario de Batch. ECHO, en cambio, muestra texto en la consola."
        },
        {
          "id": "aso-preparacion-examen-012",
          "pregunta": "¿Qué cmdlet devuelve información sobre el comando Get-Process sin ejecutarlo?",
          "respuestas": [
            "Read-Host Get-Process",
            "Get-Process Get-Command",
            "Stop-Process Get-Process",
            "Get-Command Get-Process"
          ],
          "correcta": 3,
          "explicacion": "Get-Command obtiene información sobre los comandos disponibles. Al pasarle un nombre, busca el comando correspondiente."
        },
        {
          "id": "aso-preparacion-examen-013",
          "pregunta": "¿Qué cmdlet usarías para pedir un nombre por consola y almacenarlo luego en una variable de PowerShell?",
          "respuestas": [
            "Read-Host",
            "Write-Output",
            "Get-Content",
            "Get-Host"
          ],
          "correcta": 0,
          "explicacion": "Read-Host lee la entrada que teclea el usuario. Get-Host describe el programa anfitrión de la sesión."
        },
        {
          "id": "aso-preparacion-examen-014",
          "pregunta": "En un equipo de prácticas quieres aplicar la política de ejecución solo a la sesión actual de PowerShell. ¿Qué ámbito se indica?",
          "respuestas": [
            "Process",
            "LocalMachine",
            "CurrentUser",
            "AllUsers"
          ],
          "correcta": 0,
          "explicacion": "El ámbito Process afecta a la sesión actual. CurrentUser y LocalMachine guardan la configuración para el usuario o el equipo."
        },
        {
          "id": "aso-preparacion-examen-015",
          "pregunta": "¿Cuál es la forma habitual de pedir a un proceso en Linux que termine limpiamente si su PID es 1234?",
          "respuestas": [
            "kill -KILL 1234",
            "kill -CONT 1234",
            "kill -STOP 1234",
            "kill -TERM 1234"
          ],
          "correcta": 3,
          "explicacion": "SIGTERM permite al proceso gestionar su cierre y liberar recursos. SIGKILL lo termina de forma inmediata."
        },
        {
          "id": "aso-preparacion-examen-016",
          "pregunta": "¿Cómo comprobarías si cups.service está activo en este momento?",
          "respuestas": [
            "systemctl daemon-reload",
            "systemctl enable cups.service",
            "systemctl list-unit-files",
            "systemctl status cups.service"
          ],
          "correcta": 3,
          "explicacion": "systemctl status muestra el estado actual y detalles del servicio. enable prepara el arranque en sesiones futuras."
        },
        {
          "id": "aso-preparacion-examen-017",
          "pregunta": "¿Qué harías para configurar un servicio de systemd para el arranque y activarlo en el acto?",
          "respuestas": [
            "systemctl status servicio.service",
            "systemctl disable --now servicio.service",
            "systemctl stop servicio.service",
            "systemctl enable --now servicio.service"
          ],
          "correcta": 3,
          "explicacion": "enable lo habilita para el arranque y --now también lo inicia. start por sí solo cubriría la activación inmediata."
        },
        {
          "id": "aso-preparacion-examen-018",
          "pregunta": "¿Dónde configuraría un usuario Linux una tarea cron periódica para su propia cuenta?",
          "respuestas": [
            "En su tabla, con crontab -e",
            "En el historial de Bash",
            "En /etc/hosts",
            "En la salida de crontab -l"
          ],
          "correcta": 0,
          "explicacion": "crontab -e abre el editor para cambiar la tabla del usuario. crontab -l solo muestra su contenido."
        },
        {
          "id": "aso-preparacion-examen-019",
          "pregunta": "¿Qué nombre tiene el estado de un proceso con todo lo necesario para continuar salvo tiempo de CPU?",
          "respuestas": [
            "Terminado",
            "Preparado",
            "Bloqueado",
            "Zombi"
          ],
          "correcta": 1,
          "explicacion": "Un proceso preparado espera que el planificador le asigne CPU. Un proceso bloqueado espera algún evento o recurso adicional."
        },
        {
          "id": "aso-preparacion-examen-020",
          "pregunta": "¿Con qué puerto TCP se asocia por defecto un URI ipp:// de una impresora de red?",
          "respuestas": [
            "631",
            "445",
            "515",
            "3389"
          ],
          "correcta": 0,
          "explicacion": "IPP utiliza el puerto 631 por defecto. El 515 corresponde a LPD, mientras que 445 se utiliza para SMB."
        },
        {
          "id": "aso-preparacion-examen-021",
          "pregunta": "Tras enviar un trabajo a CUPS, ¿qué orden te permite consultar la información sobre los trabajos en cola?",
          "respuestas": [
            "lpstat -o",
            "cancel trabajo",
            "cupsctl --remote-admin",
            "lpr documento.pdf"
          ],
          "correcta": 0,
          "explicacion": "lpstat -o muestra trabajos de impresión. lpr envía trabajos y cancel los cancela."
        },
        {
          "id": "aso-preparacion-examen-022",
          "pregunta": "¿Qué archivo del servidor NFS indica los directorios exportados y a qué clientes se permite usarlos?",
          "respuestas": [
            "/etc/fstab",
            "/etc/exports",
            "/etc/hosts",
            "/etc/printcap"
          ],
          "correcta": 1,
          "explicacion": "/etc/exports describe los recursos exportados por el servidor NFS. /etc/fstab declara sistemas de archivos que se quiere montar en el equipo."
        },
        {
          "id": "aso-preparacion-examen-023",
          "pregunta": "¿Qué operación DNS realiza un administrador si ya tiene la IP de una máquina y quiere localizar su nombre?",
          "respuestas": [
            "Una consulta directa de registros A",
            "Una consulta inversa de registros PTR",
            "Una búsqueda de registros MX",
            "Una transferencia de zona AXFR"
          ],
          "correcta": 1,
          "explicacion": "Una consulta inversa busca el nombre asociado a una IP mediante PTR. Una consulta directa A devuelve una IPv4 a partir de un nombre."
        },
        {
          "id": "aso-preparacion-examen-024",
          "pregunta": "En cn=Lucia Perez,ou=Personal,dc=centro,dc=lan, ¿qué representa Personal?",
          "respuestas": [
            "Un puerto del servidor LDAP",
            "Una unidad organizativa",
            "Un componente del dominio DNS",
            "Un nombre común de la entrada"
          ],
          "correcta": 1,
          "explicacion": "El atributo ou identifica una unidad organizativa. cn es el nombre común y dc representa un componente de dominio."
        },
        {
          "id": "aso-preparacion-examen-025",
          "pregunta": "¿Qué opción permite acceder por navegador al asistente web de CUPS en el mismo servidor usando su puerto habitual?",
          "respuestas": [
            "http://localhost:3389",
            "http://localhost:445",
            "http://localhost:515",
            "http://localhost:631"
          ],
          "correcta": 3,
          "explicacion": "La interfaz de gestión local de CUPS usa el mismo servicio que atiende IPP en el puerto 631."
        },
        {
          "id": "aso-preparacion-examen-026",
          "pregunta": "¿Qué se guarda en el almacén BCD de Windows?",
          "respuestas": [
            "Los controladores de impresora",
            "Las variables del entorno Bash",
            "Las cuentas de Active Directory",
            "Entradas y parámetros de arranque"
          ],
          "correcta": 3,
          "explicacion": "Boot Configuration Data almacena las entradas y parámetros que usa el gestor de arranque de Windows."
        },
        {
          "id": "aso-preparacion-examen-027",
          "pregunta": "¿Qué comprueba grep -x 'AB.1' codigos.txt con las reglas habituales de expresiones regulares?",
          "respuestas": [
            "La línea debe terminar en AB.1 sin importar qué haya delante",
            "La línea completa debe tener AB, un carácter cualquiera y 1",
            "La línea puede contener cualquier cadena que empiece por AB",
            "La línea solo puede contener literalmente AB.1"
          ],
          "correcta": 1,
          "explicacion": "-x exige que coincida la línea completa. El punto sin escapar coincide con un carácter cualquiera dentro de la línea."
        },
        {
          "id": "aso-preparacion-examen-028",
          "pregunta": "¿En qué caso puede un usuario normalmente encontrar la configuración de su aplicación en ~/.config?",
          "respuestas": [
            "Cuando el archivo es el ejecutable principal de /usr/bin",
            "Cuando el archivo necesita restaurarse desde el arranque",
            "Cuando la aplicación sigue la ubicación por defecto de XDG_CONFIG_HOME",
            "Cuando la configuración se aplica a todos los usuarios de /etc"
          ],
          "correcta": 2,
          "explicacion": "Si la variable XDG_CONFIG_HOME está sin definir o vacía, la ubicación por defecto es $HOME/.config para la configuración de usuario."
        },
        {
          "id": "aso-preparacion-examen-029",
          "pregunta": "¿Para qué se usa WSUS dentro de una red administrada?",
          "respuestas": [
            "Para gestionar permisos NTFS de cada carpeta",
            "Para aprobar y distribuir actualizaciones de Microsoft a los equipos gestionados",
            "Para publicar impresoras locales mediante IPP",
            "Para entregar direcciones por DHCP"
          ],
          "correcta": 1,
          "explicacion": "WSUS permite centralizar la distribución de actualizaciones y decidir cuáles se aprueban para los equipos."
        },
        {
          "id": "aso-preparacion-examen-030",
          "pregunta": "Un script de limpieza debe borrar su directorio temporal al salir, incluso si termina antes de lo esperado. ¿Qué mecanismo Bash permite registrar esa acción de salida?",
          "respuestas": [
            "trap con la condición EXIT",
            "set -x con la condición TRACE",
            "grep con la señal EXIT",
            "cron con el estado STOP"
          ],
          "correcta": 0,
          "explicacion": "trap permite ejecutar una acción cuando se produce la condición EXIT del shell. Sirve para tareas de limpieza al acabar."
        }
      ]
    },
    {
      "id": "aso-administracion-asir",
      "asignaturaId": "aso",
      "complementaria": true,
      "titulo": "Administración de Sistemas Operativos - ASIR · JayCee",
      "descripcion": "Practica Active Directory, LDAP, Escritorio remoto y administración de Windows y Linux.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de JayCee",
        "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html"
      },
      "preguntas": [
        {
          "id": "aso-administracion-asir-001",
          "pregunta": "¿Qué ventaja ofrece una unidad organizativa de Active Directory a un centro que tiene equipos de alumnado y profesorado en el mismo dominio?",
          "respuestas": [
            "Convertir cada cuenta en un controlador de dominio",
            "Aplicar políticas o delegar administración a grupos de objetos distintos",
            "Dar una dirección IP diferente a cada equipo por DNS",
            "Transformar cada equipo en un dominio independiente"
          ],
          "correcta": 1,
          "explicacion": "Una OU organiza objetos de un dominio y facilita aplicar directivas de grupo o delegar tareas sobre esa parte del directorio."
        },
        {
          "id": "aso-administracion-asir-002",
          "pregunta": "¿Qué propiedad define a los dominios que forman parte de un mismo bosque de Active Directory?",
          "respuestas": [
            "Usan siempre un solo dominio con un solo controlador",
            "Comparten obligatoriamente el mismo nombre DNS",
            "Se ejecutan en un único servidor físico",
            "Comparten esquema y catálogo global del bosque"
          ],
          "correcta": 3,
          "explicacion": "El bosque es el ámbito donde se comparten el esquema y el catálogo global. Puede incluir varios dominios y árboles DNS."
        },
        {
          "id": "aso-administracion-asir-003",
          "pregunta": "¿Qué objeto de Active Directory representa normalmente una ubicación física conectada por una red bien comunicada?",
          "respuestas": [
            "Una clase de esquema",
            "Un sitio",
            "Un ámbito DHCP",
            "Una unidad organizativa"
          ],
          "correcta": 1,
          "explicacion": "Los sitios describen la topología física mediante subredes. Influyen, por ejemplo, en qué controlador de dominio usa un cliente y en la replicación."
        },
        {
          "id": "aso-administracion-asir-004",
          "pregunta": "Un administrador necesita crear una nueva clase de objeto en un bosque de Active Directory. ¿Qué rol FSMO gestiona el cambio?",
          "respuestas": [
            "Emulador PDC",
            "Maestro de nombres de dominio",
            "Maestro de esquema",
            "Maestro RID"
          ],
          "correcta": 2,
          "explicacion": "El maestro de esquema controla las modificaciones del esquema del bosque, que define las clases y atributos del directorio."
        },
        {
          "id": "aso-administracion-asir-005",
          "pregunta": "Dos controladores de dominio crean cuentas al mismo tiempo. ¿Qué rol FSMO asigna los bloques RID usados para evitar colisiones dentro del dominio?",
          "respuestas": [
            "Maestro de nombres de dominio",
            "Maestro de infraestructura",
            "Maestro de esquema",
            "Maestro RID"
          ],
          "correcta": 3,
          "explicacion": "El maestro RID entrega bloques de identificadores relativos a los controladores y estos los usan al construir los SID de objetos nuevos."
        },
        {
          "id": "aso-administracion-asir-006",
          "pregunta": "¿Qué rol FSMO se encarga de actualizar referencias a objetos de otros dominios cuando cambian?",
          "respuestas": [
            "Maestro de esquema",
            "Maestro de nombres de dominio",
            "Maestro de infraestructura",
            "Maestro RID"
          ],
          "correcta": 2,
          "explicacion": "El maestro de infraestructura mantiene actualizadas las referencias entre dominios, por ejemplo cuando cambia el nombre de un objeto referenciado."
        },
        {
          "id": "aso-administracion-asir-007",
          "pregunta": "¿Qué utilizarías en Active Directory para buscar a una persona en un dominio del bosque cuyo nombre exacto desconoces?",
          "respuestas": [
            "El registro SRV de cualquier servicio DHCP",
            "El almacén de certificados local",
            "La ACL de una impresora",
            "El catálogo global"
          ],
          "correcta": 3,
          "explicacion": "El catálogo global contiene una copia parcial de los objetos de todos los dominios del bosque y permite buscarlos sin seleccionar primero su dominio."
        },
        {
          "id": "aso-administracion-asir-008",
          "pregunta": "En una red con varios dispositivos conectados a un servicio de Windows Server, ¿qué licencia encaja con una persona que usa portátil, sobremesa y tableta para acceder?",
          "respuestas": [
            "CAL de dispositivo asignada al sobremesa",
            "CAL de usuario",
            "CAL de dispositivo asignada al portátil",
            "Solo una licencia de Windows para la tableta"
          ],
          "correcta": 1,
          "explicacion": "Una CAL de usuario se asigna a una persona y cubre el acceso desde sus distintos dispositivos. Una CAL de dispositivo cubre a los usuarios que acceden desde ese equipo."
        },
        {
          "id": "aso-administracion-asir-009",
          "pregunta": "¿Qué archivo de texto usarías para describir un conjunto de entradas y cambios que luego vas a importar en un directorio LDAP?",
          "respuestas": [
            "LDIF",
            "INI de arranque",
            "JSON Web Token",
            "BCD"
          ],
          "correcta": 0,
          "explicacion": "LDIF es un formato de intercambio para representar entradas y modificaciones de un directorio LDAP."
        },
        {
          "id": "aso-administracion-asir-010",
          "pregunta": "¿Qué significa el operador ! en un filtro LDAP válido?",
          "respuestas": [
            "Combina filtros con un OR",
            "Coincide con cualquier cadena",
            "Combina dos filtros con un AND",
            "Niega el filtro que contiene"
          ],
          "correcta": 3,
          "explicacion": "El operador ! es una negación. LDAP usa & para AND, | para OR y * en las coincidencias que admiten comodín."
        },
        {
          "id": "aso-administracion-asir-011",
          "pregunta": "¿Qué comando de OpenLDAP aplicarías para crear varias entradas nuevas a partir de un archivo LDIF?",
          "respuestas": [
            "ldapsearch",
            "ldapcompare",
            "ldapadd",
            "ldapwhoami"
          ],
          "correcta": 2,
          "explicacion": "ldapadd aplica operaciones de adición al directorio. ldapsearch sirve para consultar entradas que ya existen."
        },
        {
          "id": "aso-administracion-asir-012",
          "pregunta": "¿Qué rol de RDS permite a los clientes conectarse desde fuera de la red corporativa a través de HTTPS?",
          "respuestas": [
            "Host de sesión de Escritorio remoto",
            "Catálogo global",
            "Puerta de enlace de Escritorio remoto",
            "Servidor de licencias de Escritorio remoto"
          ],
          "correcta": 2,
          "explicacion": "La puerta de enlace de RDS canaliza las conexiones remotas por HTTPS y aplica las políticas de acceso correspondientes."
        },
        {
          "id": "aso-administracion-asir-013",
          "pregunta": "¿Qué componente de RDS ayuda a devolver a un usuario a su sesión previa en una granja?",
          "respuestas": [
            "Agente de conexión a Escritorio remoto",
            "Servidor DHCP",
            "Servidor de licencias de Escritorio remoto",
            "CUPS"
          ],
          "correcta": 0,
          "explicacion": "El agente de conexión conoce la distribución de las sesiones y dirige al usuario al host que mantiene su sesión existente."
        },
        {
          "id": "aso-administracion-asir-014",
          "pregunta": "¿Qué recurso del cliente puede abrir directamente una RemoteApp que se ha publicado con RDS?",
          "respuestas": [
            "Una imagen .iso del servidor",
            "Un archivo .ldif exportado del dominio",
            "Un archivo /etc/exports",
            "Un archivo .rdp configurado para esa aplicación"
          ],
          "correcta": 3,
          "explicacion": "Un archivo .rdp puede guardar los parámetros de conexión y qué RemoteApp hay que iniciar en el servidor."
        },
        {
          "id": "aso-administracion-asir-015",
          "pregunta": "¿Qué responsabilidad tiene el Host de sesión de Escritorio remoto en un despliegue RDS?",
          "respuestas": [
            "Actuar siempre como puerta de enlace HTTPS",
            "Resolver los nombres de dominio de Internet",
            "Autorizar y emitir todas las licencias RDS",
            "Ejecutar los escritorios y aplicaciones de las sesiones de los usuarios"
          ],
          "correcta": 3,
          "explicacion": "El host de sesión aporta los recursos de cómputo para ejecutar las aplicaciones y escritorios a los que se conectan los usuarios."
        },
        {
          "id": "aso-administracion-asir-016",
          "pregunta": "¿Por qué una aplicación web con sesiones locales puede necesitar replicarlas entre nodos de un clúster?",
          "respuestas": [
            "Para que el navegador elimine las cookies al cambiar de nodo",
            "Para convertir peticiones HTTP en trabajos IPP",
            "Para que el DNS deje de resolver el nombre público",
            "Para mantener el estado de usuario cuando otro nodo atienda la petición"
          ],
          "correcta": 3,
          "explicacion": "Si el estado se comparte entre nodos, otro servidor puede recuperar la sesión cuando el primero deja de atender al cliente."
        },
        {
          "id": "aso-administracion-asir-017",
          "pregunta": "¿Qué recurso ahorra un pool de conexiones al recibir muchas peticiones sucesivas a la base de datos?",
          "respuestas": [
            "La memoria de las cuentas de los usuarios de LDAP",
            "Las lecturas de los certificados de impresora",
            "La apertura y cierre de una conexión nueva por cada petición",
            "El espacio de los registros DNS inversos"
          ],
          "correcta": 2,
          "explicacion": "Al reutilizar conexiones existentes, se evita repetir la negociación y el establecimiento de la conexión cada vez."
        },
        {
          "id": "aso-administracion-asir-018",
          "pregunta": "¿Qué proporciona un espacio de nombres DFS al usuario que abre una carpeta compartida?",
          "respuestas": [
            "Una copia de seguridad automática de cualquier archivo al cerrar sesión",
            "Una tabla de particiones compatible con todos los sistemas",
            "Una ruta lógica única que puede dirigirlo a recursos en servidores distintos",
            "Un escritorio remoto que ejecuta programas del servidor"
          ],
          "correcta": 2,
          "explicacion": "DFS Namespaces ofrece un árbol lógico de carpetas. Los destinos físicos pueden repartirse por distintos servidores SMB."
        },
        {
          "id": "aso-administracion-asir-019",
          "pregunta": "¿Qué arquitectura de sistema de archivos utiliza Linux para presentar una interfaz común a aplicaciones que acceden a ext4 y a NFS?",
          "respuestas": [
            "VFS",
            "UEFI",
            "BCD",
            "MBR"
          ],
          "correcta": 0,
          "explicacion": "La capa Virtual File System expone operaciones de archivo comunes y las enlaza con la implementación del sistema de archivos correspondiente."
        },
        {
          "id": "aso-administracion-asir-020",
          "pregunta": "En una exportación NFS, ¿qué permite la opción rw a clientes que además tienen los permisos de archivo adecuados?",
          "respuestas": [
            "Únicamente ejecutar",
            "Leer y escribir",
            "Únicamente leer",
            "Reiniciar el servicio desde el cliente"
          ],
          "correcta": 1,
          "explicacion": "rw permite solicitudes de lectura y escritura sobre la exportación. Los permisos del sistema de archivos siguen aplicándose."
        },
        {
          "id": "aso-administracion-asir-021",
          "pregunta": "¿En qué consiste el journaling de un sistema de archivos como ext4 en su modo habitual?",
          "respuestas": [
            "Impide cualquier pérdida de los últimos datos de usuario",
            "Mantiene un registro de cambios que ayuda a recuperar la coherencia tras una interrupción",
            "Cifra automáticamente todos los archivos escritos",
            "Duplica cada archivo fuera del disco del equipo"
          ],
          "correcta": 1,
          "explicacion": "El diario permite recuperar operaciones pendientes o incompletas tras un fallo. Su alcance depende del modo de journaling."
        },
        {
          "id": "aso-administracion-asir-022",
          "pregunta": "¿Qué característica justificaría elegir NTFS en vez de FAT32 para un volumen Windows que contiene datos compartidos entre varios usuarios?",
          "respuestas": [
            "Necesitar archivos individuales de menos de 4 GB",
            "Poder aplicar listas de control de acceso a archivos y carpetas",
            "Compartir los archivos a través de IPP",
            "Gestionar el orden de arranque de UEFI"
          ],
          "correcta": 1,
          "explicacion": "NTFS permite permisos granulares con ACL. FAT32 carece de ese modelo de permisos por archivo y carpeta."
        },
        {
          "id": "aso-administracion-asir-023",
          "pregunta": "Si el firmware UEFI necesita cargar un gestor durante el arranque, ¿qué papel tiene la partición ESP?",
          "respuestas": [
            "Almacenar el registro de eventos del sistema operativo",
            "Contener la tabla de permisos de todas las cuentas",
            "Guardar la memoria de intercambio del sistema",
            "Contener aplicaciones EFI, incluido el gestor de arranque"
          ],
          "correcta": 3,
          "explicacion": "UEFI puede localizar en la ESP los ejecutables EFI que necesita para iniciar el gestor de arranque."
        },
        {
          "id": "aso-administracion-asir-024",
          "pregunta": "En el esquema MBR clásico, ¿cómo se consigue superar el límite de cuatro particiones primarias sin convertir el disco a GPT?",
          "respuestas": [
            "Asignando una letra nueva desde el Administrador de discos",
            "Formateando las cuatro primarias con NTFS",
            "Usando una entrada para una partición extendida con particiones lógicas",
            "Haciendo activa cada una de las particiones en orden"
          ],
          "correcta": 2,
          "explicacion": "MBR contiene hasta cuatro entradas de partición. Una de ellas puede apuntar a una extendida que contiene particiones lógicas."
        },
        {
          "id": "aso-administracion-asir-025",
          "pregunta": "¿Qué comando permite listar archivos de unidad y mostrar si están habilitados, aunque las unidades no estén cargadas ahora?",
          "respuestas": [
            "systemctl is-active",
            "systemctl get-default",
            "systemctl list-unit-files",
            "systemctl list-units --state=running"
          ],
          "correcta": 2,
          "explicacion": "list-unit-files enumera los archivos de unidad junto a su estado de habilitación. list-units se centra en las unidades cargadas."
        },
        {
          "id": "aso-administracion-asir-026",
          "pregunta": "¿Qué comando señala las unidades de systemd que han quedado en estado fallido?",
          "respuestas": [
            "systemctl daemon-reload",
            "systemctl get-default",
            "systemctl --failed",
            "systemctl --user"
          ],
          "correcta": 2,
          "explicacion": "--failed limita el listado de unidades a las que están en estado failed, para saber cuáles necesitan revisión."
        },
        {
          "id": "aso-administracion-asir-027",
          "pregunta": "¿Cómo se cambia únicamente el objetivo por defecto del próximo arranque a la interfaz gráfica en systemd?",
          "respuestas": [
            "systemctl isolate graphical.target",
            "systemctl get-default",
            "systemctl set-default graphical.target",
            "systemctl stop graphical.target"
          ],
          "correcta": 2,
          "explicacion": "set-default cambia la configuración del objetivo por defecto. isolate intenta cambiar al objetivo en la sesión que está en marcha."
        },
        {
          "id": "aso-administracion-asir-028",
          "pregunta": "¿Qué herramienta está pensada para señalar errores y problemas comunes de un script Bash antes de ejecutarlo?",
          "respuestas": [
            "ldd",
            "ShellCheck",
            "lpstat",
            "systemd-analyze"
          ],
          "correcta": 1,
          "explicacion": "ShellCheck analiza el código de scripts de shell y señala construcciones problemáticas, por ejemplo expansiones sin comillas."
        },
        {
          "id": "aso-administracion-asir-029",
          "pregunta": "¿Qué instrucción de PowerShell carga los comandos del módulo ActiveDirectory en la sesión?",
          "respuestas": [
            "Get-Help ActiveDirectory",
            "Get-Module -ListAvailable ActiveDirectory",
            "Remove-Module ActiveDirectory",
            "Import-Module ActiveDirectory"
          ],
          "correcta": 3,
          "explicacion": "Import-Module importa un módulo a la sesión actual. Get-Module -ListAvailable permite buscar módulos instalados."
        },
        {
          "id": "aso-administracion-asir-030",
          "pregunta": "¿Qué expresión de PowerShell devuelve los nombres de los procesos a partir de los objetos de Get-Process?",
          "respuestas": [
            "Get-Process | Select-Object -ExpandProperty ProcessName",
            "Get-Process | Start-Process ProcessName",
            "Get-Process | Format-Table -Property Path",
            "Get-Process | Read-Host ProcessName"
          ],
          "correcta": 0,
          "explicacion": "Los procesos viajan como objetos por la tubería. Select-Object -ExpandProperty extrae el valor de la propiedad ProcessName."
        },
        {
          "id": "aso-administracion-asir-031",
          "pregunta": "¿Qué comando de PowerShell crea una cuenta nueva en AD cuando el módulo está disponible y el operador tiene permisos?",
          "respuestas": [
            "New-LocalUser",
            "Get-ADUser",
            "New-ADComputer",
            "New-ADUser"
          ],
          "correcta": 3,
          "explicacion": "New-ADUser crea usuarios del directorio. New-LocalUser crea una cuenta en el sistema local."
        },
        {
          "id": "aso-administracion-asir-032",
          "pregunta": "¿Qué utilidad de CUPS permite añadir una impresora existente llamada laser a la clase aula?",
          "respuestas": [
            "cancel aula",
            "lpstat -c aula",
            "cupsctl --share-printers",
            "lpadmin -p laser -c aula"
          ],
          "correcta": 3,
          "explicacion": "lpadmin modifica la configuración de las colas. -p selecciona la impresora y -c la añade a la clase indicada."
        },
        {
          "id": "aso-administracion-asir-033",
          "pregunta": "¿Con qué herramienta cambiarías una GPO que configura la ubicación del servicio de actualizaciones WSUS en un dominio?",
          "respuestas": [
            "Monitor de rendimiento (perfmon.msc)",
            "Visor de eventos (eventvwr.msc)",
            "Administración de directivas de grupo (gpmc.msc)",
            "Administración de discos (diskmgmt.msc)"
          ],
          "correcta": 2,
          "explicacion": "GPMC sirve para administrar y editar las GPO del dominio. gpmc.msc inicia la consola."
        },
        {
          "id": "aso-administracion-asir-034",
          "pregunta": "¿Qué herramienta de Windows permite buscar e instalar paquetes desde la línea de comandos con órdenes como search e install?",
          "respuestas": [
            "robocopy",
            "winget",
            "pnputil",
            "diskpart"
          ],
          "correcta": 1,
          "explicacion": "winget es el cliente de Windows Package Manager. Administra paquetes de aplicaciones desde los orígenes permitidos."
        },
        {
          "id": "aso-administracion-asir-035",
          "pregunta": "¿Cuál es el puerto por defecto del servicio RDP cuando te conectas directamente a un equipo Windows?",
          "respuestas": [
            "631",
            "3389",
            "515",
            "443"
          ],
          "correcta": 1,
          "explicacion": "El servicio RDP directo usa por defecto el puerto 3389. En un despliegue con RD Gateway, el cliente puede acceder a la puerta de enlace por HTTPS."
        }
      ]
    },
    {
      "id": "aso-administracion-marta",
      "asignaturaId": "aso",
      "complementaria": true,
      "titulo": "Administración de Sistemas Operativos · Marta",
      "descripcion": "Practica impresión, Batch, PowerShell, scripts de Bash y servicios de directorio.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de Marta",
        "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html"
      },
      "preguntas": [
        {
          "id": "aso-administracion-marta-001",
          "pregunta": "Ves ipp://impresoras.centro.lan/ipp/print y quieres saber qué puerto usa al no indicarlo el URI. ¿Cuál es?",
          "respuestas": [
            "631",
            "9100",
            "445",
            "3389"
          ],
          "correcta": 0,
          "explicacion": "IPP usa por defecto 631. El 9100 se asocia frecuentemente a impresión directa por socket."
        },
        {
          "id": "aso-administracion-marta-002",
          "pregunta": "En un .bat, CALL registro.bat aparece justo antes de ECHO Terminado. ¿Qué debería ocurrir si el segundo archivo devuelve el control normalmente?",
          "respuestas": [
            "Se muestra Terminado antes de ejecutar registro.bat",
            "Solo se imprime la ruta de registro.bat",
            "Se trata CALL como comentario y se omite registro.bat",
            "Se ejecuta registro.bat y después se muestra Terminado"
          ],
          "correcta": 3,
          "explicacion": "CALL vuelve al archivo invocador tras ejecutar el segundo .bat, de modo que puede continuar por ECHO."
        },
        {
          "id": "aso-administracion-marta-003",
          "pregunta": "Estás escribiendo en Batch una nota interna que el intérprete debe ignorar. ¿Qué prefijo de comando utilizarías?",
          "respuestas": [
            "CALL",
            "REM",
            "EXIT",
            "ECHO"
          ],
          "correcta": 1,
          "explicacion": "REM documenta el archivo. ECHO generaría una salida, CALL invocaría otro comando o script y EXIT terminaría la ejecución."
        },
        {
          "id": "aso-administracion-marta-004",
          "pregunta": "Si quieres probar un cambio en la política de ejecución de PowerShell que desaparezca al cerrar la sesión, ¿qué comando y ámbito encajan?",
          "respuestas": [
            "Set-ExecutionPolicy -Scope LocalMachine -ExecutionPolicy RemoteSigned",
            "Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned",
            "Get-Command Set-ExecutionPolicy",
            "Get-ExecutionPolicy -Scope Process"
          ],
          "correcta": 1,
          "explicacion": "Set-ExecutionPolicy cambia la política y el ámbito Process limita el cambio a la sesión actual. Las directivas de grupo pueden tener precedencia."
        },
        {
          "id": "aso-administracion-marta-005",
          "pregunta": "¿Qué hace $equipo = Read-Host 'Equipo'?",
          "respuestas": [
            "Devuelve todos los nombres de equipo del dominio",
            "Guarda la ruta del ejecutable de PowerShell",
            "Pide el nombre por consola y asigna la entrada a equipo",
            "Muestra el valor que ya tenía equipo sin pedir entrada"
          ],
          "correcta": 2,
          "explicacion": "Read-Host muestra el mensaje y devuelve lo que se escribe en la consola, que se guarda en la variable."
        },
        {
          "id": "aso-administracion-marta-006",
          "pregunta": "En PowerShell, ¿qué produce 'Aula ' + 7?",
          "respuestas": [
            "El entero 7",
            "Un error porque + solo puede sumar enteros",
            "La cadena Aula 7",
            "Una matriz con dos elementos"
          ],
          "correcta": 2,
          "explicacion": "La operación empieza con una cadena, así que + concatena una representación del segundo operando al primer texto."
        },
        {
          "id": "aso-administracion-marta-007",
          "pregunta": "¿Qué operador podrías usar para unir dos matrices en PowerShell sin modificar los elementos de cada una?",
          "respuestas": [
            "&",
            "|",
            "+",
            "-eq"
          ],
          "correcta": 2,
          "explicacion": "+ concatena las matrices y crea un nuevo resultado que contiene los elementos de ambas."
        },
        {
          "id": "aso-administracion-marta-008",
          "pregunta": "En Bash, una orden ya imprime lo que necesitas, pero quieres filtrar esa salida antes de verla. ¿Qué símbolo entrega la salida estándar al filtro?",
          "respuestas": [
            "&",
            ";",
            "|",
            ">>"
          ],
          "correcta": 2,
          "explicacion": "| conecta la salida estándar de la primera orden con la entrada estándar de la siguiente."
        },
        {
          "id": "aso-administracion-marta-009",
          "pregunta": "Quieres que el grupo pueda ejecutar practica.sh y mantener el resto de permisos. ¿Qué orden corresponde?",
          "respuestas": [
            "chmod g+x practica.sh",
            "chmod o+x practica.sh",
            "chmod g-x practica.sh",
            "chmod u+x practica.sh"
          ],
          "correcta": 0,
          "explicacion": "g identifica el grupo y +x suma permiso de ejecución. El modo simbólico deja intactos los permisos que no se mencionan."
        },
        {
          "id": "aso-administracion-marta-010",
          "pregunta": "pstree muestra un shell bajo un proceso de terminal. ¿Qué relación representa la posición en el árbol?",
          "respuestas": [
            "Que pertenece a un grupo LDAP diferente",
            "Que consume menos memoria que la terminal",
            "Que el shell desciende del proceso de terminal",
            "Que el shell tiene una prioridad inferior a la terminal"
          ],
          "correcta": 2,
          "explicacion": "pstree presenta la jerarquía de parentesco entre procesos. La posición en el listado no ordena por consumo ni prioridad."
        },
        {
          "id": "aso-administracion-marta-011",
          "pregunta": "¿Qué componente ejecutable de un proceso puede ser planificado de forma independiente para usar CPU?",
          "respuestas": [
            "Un hilo",
            "Una lista de control de acceso",
            "Una partición",
            "Una tubería"
          ],
          "correcta": 0,
          "explicacion": "Los hilos son unidades planificables de ejecución. Los hilos de un mismo proceso normalmente comparten parte de sus recursos."
        },
        {
          "id": "aso-administracion-marta-012",
          "pregunta": "Una aplicación queda congelada. Has probado SIGTERM y decides usar kill -9 con su PID. ¿Qué diferencia cabe esperar?",
          "respuestas": [
            "El proceso no puede interceptar la señal para guardar su estado antes de salir",
            "El proceso se reinicia automáticamente por recibir esa señal",
            "El proceso recibe una pausa temporal sin terminar",
            "El proceso sigue activo en segundo plano"
          ],
          "correcta": 0,
          "explicacion": "9 corresponde a SIGKILL. El núcleo termina el proceso sin darle un manejador de cierre para esa señal."
        },
        {
          "id": "aso-administracion-marta-013",
          "pregunta": "¿Qué canal elegirías para administrar de forma segura una consola remota de un servidor Linux?",
          "respuestas": [
            "LPD",
            "TFTP",
            "Telnet",
            "SSH"
          ],
          "correcta": 3,
          "explicacion": "SSH establece una sesión remota cifrada y autentica al servidor. Telnet transmite la sesión sin ese cifrado."
        },
        {
          "id": "aso-administracion-marta-014",
          "pregunta": "Un equipo devuelve host.centro.lan en la zona inversa al consultar su dirección IPv4. ¿Qué tipo de registro se ha devuelto?",
          "respuestas": [
            "MX",
            "PTR",
            "TXT",
            "AAAA"
          ],
          "correcta": 1,
          "explicacion": "PTR relaciona la dirección consultada en la zona inversa con un nombre de dominio."
        },
        {
          "id": "aso-administracion-marta-015",
          "pregunta": "¿Qué indica cn=Impresora Norte al inicio de un DN LDAP?",
          "respuestas": [
            "Que el nombre describe obligatoriamente una unidad organizativa",
            "Que Impresora Norte es un componente del dominio DNS",
            "Que el atributo de nombre común se llama Impresora Norte",
            "Que el servidor de impresión escucha en ese puerto"
          ],
          "correcta": 2,
          "explicacion": "cn significa common name. El atributo para unidad organizativa es ou y los componentes de dominio suelen escribirse con dc."
        },
        {
          "id": "aso-administracion-marta-016",
          "pregunta": "¿Qué opción necesita el operador LDAP AND para combinar «cuenta habilitada» y «departamento correcto» en un solo filtro?",
          "respuestas": [
            "+",
            "&",
            "!",
            "|"
          ],
          "correcta": 1,
          "explicacion": "& requiere que coincidan todos los filtros internos. | permite que coincida alguno y ! niega el filtro que contiene."
        },
        {
          "id": "aso-administracion-marta-017",
          "pregunta": "¿Cuál es una opción razonable cuando varias personas acceden a un servicio de Windows Server desde un único terminal compartido?",
          "respuestas": [
            "Una licencia RDS de usuario que sustituya cualquier CAL de Windows Server",
            "Una CAL de dispositivo para el terminal",
            "Una ACL NTFS en lugar de una licencia",
            "Una CAL de usuario que todos reutilicen con cuentas distintas"
          ],
          "correcta": 1,
          "explicacion": "La CAL de dispositivo se asigna al equipo utilizado y permite que distintos usuarios accedan desde ese dispositivo."
        },
        {
          "id": "aso-administracion-marta-018",
          "pregunta": "¿Por qué anunciar varias impresoras físicas bajo una clase de CUPS puede resultar práctico en un aula?",
          "respuestas": [
            "El usuario envía el trabajo a una cola común y CUPS elige una impresora disponible",
            "El trabajo se imprime siempre en cada impresora de la clase a la vez",
            "Una clase convierte el protocolo IPP en RDP",
            "La clase instala automáticamente el directorio LDAP"
          ],
          "correcta": 0,
          "explicacion": "CUPS puede dirigir el trabajo a una impresora disponible de una clase. La cola común evita que el usuario tenga que elegir la impresora física."
        },
        {
          "id": "aso-administracion-marta-019",
          "pregunta": "En un Debian o Ubuntu, ¿qué orden de apt permite inventariar los paquetes que ya están instalados?",
          "respuestas": [
            "apt autoremove",
            "apt list --installed",
            "apt search installed",
            "apt update"
          ],
          "correcta": 1,
          "explicacion": "apt list --installed limita el listado a los paquetes instalados. apt update actualiza los índices del repositorio."
        },
        {
          "id": "aso-administracion-marta-020",
          "pregunta": "¿Qué sistema de archivos elegirías para un pendrive que debe guardar vídeos individuales de más de 4 GB y usarse en equipos actuales compatibles?",
          "respuestas": [
            "exFAT",
            "FAT16",
            "ext2 para asegurar compatibilidad nativa de Windows",
            "FAT32"
          ],
          "correcta": 0,
          "explicacion": "exFAT se diseñó pensando en memoria flash y admite archivos de más de 4 GB. FAT32 tiene un límite algo inferior a 4 GiB por archivo."
        },
        {
          "id": "aso-administracion-marta-021",
          "pregunta": "Con edad=18, ¿cuándo se ejecuta la rama verdadera de if [ \"$edad\" -le 18 ]; then ...; fi?",
          "respuestas": [
            "Se ejecuta porque Bash cambia el valor a 17",
            "Se omite porque -le compara texto",
            "Se omite porque el límite es estricto",
            "Se ejecuta porque 18 es igual al límite"
          ],
          "correcta": 3,
          "explicacion": "-le compara números con la condición menor o igual. La igualdad también satisface la prueba."
        },
        {
          "id": "aso-administracion-marta-022",
          "pregunta": "¿Qué pasa al ejecutar if (( n % 2 == )); then echo par; fi en Bash?",
          "respuestas": [
            "La comparación se convierte en una coincidencia por expresión regular",
            "Se imprime par si n vale 0",
            "La expresión aritmética da error porque falta el operando derecho de ==",
            "Bash interpreta automáticamente un 0 después de =="
          ],
          "correcta": 2,
          "explicacion": "== requiere dos operandos. Para comprobar si n es par, la comparación completa es n % 2 == 0."
        },
        {
          "id": "aso-administracion-marta-023",
          "pregunta": "Si a=5 y b=8, ¿qué valor obtiene media=$(( (a + b) / 2 )) en Bash?",
          "respuestas": [
            "6.5",
            "6",
            "13",
            "7"
          ],
          "correcta": 1,
          "explicacion": "La expansión aritmética de Bash calcula el cociente entero. En awk se podría calcular 6.5 con una expresión equivalente."
        },
        {
          "id": "aso-administracion-marta-024",
          "pregunta": "Quieres permitir que administradores gestionen CUPS desde otros equipos. ¿Qué opción de cupsctl habilita específicamente la administración remota?",
          "respuestas": [
            "--remote-admin",
            "--share-printers",
            "--no-remote-admin",
            "--debug-logging"
          ],
          "correcta": 0,
          "explicacion": "--remote-admin habilita la administración remota. --share-printers afecta a la publicación de impresoras y cumple otra función."
        },
        {
          "id": "aso-administracion-marta-025",
          "pregunta": "Para que el sistema siga prestando un servicio si cae una máquina de una granja, ¿qué necesitas además de contar con más de un servidor?",
          "respuestas": [
            "Asignar los mismos nombres y la misma IP a todos los equipos por separado",
            "Un mecanismo de detección de fallos y conmutación, con los datos requeridos disponibles en otro nodo",
            "Configurar cada cliente con la dirección de un solo nodo sin alternativa",
            "Usar obligatoriamente tres servidores sin coordinación"
          ],
          "correcta": 1,
          "explicacion": "La disponibilidad depende de detectar el fallo y redirigir las peticiones a un nodo que pueda responder con los datos necesarios. El número de servidores concreto depende de la arquitectura."
        }
      ]
    }
  ];
  const bancosCompletos = [
    {"id": "aso-preparacion-examen-daypo", "asignaturaId": "aso", "titulo": "Preparación examen ASO · JIL", "descripcion": "154 preguntas reformuladas a partir de los temas del banco de Daypo, con corrección y explicación al fallar.", "actualizado": "23/12/2026", "fuente": {"nombre": "Daypo de JIL", "url": "https://www.daypo.com/preparacion-examen-aso.html"},
      "preguntas": [
        {"id": "aso-preparacion-examen-daypo-001", "pregunta": "Una auditoría ejecuta «printf '%s\\n' \"$usuario\" >> altas.txt». ¿Cómo queda el fichero si ya tenía datos?", "respuestas": ["La salida se redirige únicamente si falla la orden", "Se trunca el fichero antes de escribir", "Se conservan los datos y se añade la salida al final", "Se lee el fichero como entrada estándar"], "correcta": 2, "explicacion": "En Bash, >> abre el fichero para añadir datos al final. Si no existe, lo crea."},
        {"id": "aso-preparacion-examen-daypo-002", "pregunta": "En un Linux convencional, ¿qué ruta contiene muchos ejecutables de uso general instalados por la distribución?", "respuestas": ["/usr/bin", "/usr/share", "/etc", "/var/log"], "correcta": 0, "explicacion": "/usr/bin contiene programas ejecutables de uso general. /usr/share contiene datos compartidos independientes de la arquitectura."},
        {"id": "aso-preparacion-examen-daypo-003", "pregunta": "En una sesión Linux con la configuración XDG habitual, ¿qué combinación distingue caché, configuración y ejecutables personales?", "respuestas": ["/tmp, /usr/share y /boot", "/var/log, /etc y /bin", "~/.config, /etc y /usr/bin", "~/.cache, ~/.config y ~/.local/bin"], "correcta": 3, "explicacion": "Estas ubicaciones son habituales para caché, configuración y ejecutables personales. Su existencia depende de las aplicaciones y de la configuración."},
        {"id": "aso-preparacion-examen-daypo-004", "pregunta": "En un Linux típico, ¿qué directorio inicial se asigna a la cuenta root?", "respuestas": ["/usr/root", "/root", "/etc/root", "/home/root"], "correcta": 1, "explicacion": "La ruta predeterminada de la cuenta root es /root. Las cuentas normales suelen tener su directorio personal bajo /home."},
        {"id": "aso-preparacion-examen-daypo-005", "pregunta": "¿Cómo puedes saber si Test-Path está disponible en una sesión de PowerShell sin ejecutar la comprobación de rutas?", "respuestas": ["Read-Host Test-Path", "Get-Content Test-Path", "Get-Command Test-Path", "Get-Process Test-Path"], "correcta": 2, "explicacion": "Get-Command busca comandos y devuelve información sobre ellos. No ejecuta el comando encontrado."},
        {"id": "aso-preparacion-examen-daypo-006", "pregunta": "En Linux, ¿qué orden enumera las entradas visibles de /srv sin mostrar el contenido de cada fichero?", "respuestas": ["pwd /srv", "ls /srv", "ps /srv", "cat /srv"], "correcta": 1, "explicacion": "ls enumera entradas del directorio. cat lee ficheros y pwd muestra el directorio de trabajo."},
        {"id": "aso-preparacion-examen-daypo-007", "pregunta": "¿Qué servicio permite a un administrador aprobar centralmente actualizaciones de Microsoft para varios equipos Windows?", "respuestas": ["WDS", "RRAS", "WSUS", "AD CS"], "correcta": 2, "explicacion": "Windows Server Update Services centraliza la aprobación y distribución de actualizaciones para los clientes gestionados."},
        {"id": "aso-preparacion-examen-daypo-008", "pregunta": "¿En qué ruta se agrupan habitualmente los directorios personales de las cuentas normales de Linux?", "respuestas": ["/etc", "/var/spool", "/root", "/home"], "correcta": 3, "explicacion": "En muchos sistemas Linux, cada usuario normal tiene un directorio con sus documentos y datos de aplicaciones dentro de /home."},
        {"id": "aso-preparacion-examen-daypo-009", "pregunta": "Para quedarte con las líneas de inventario.txt que contengan la palabra REPARAR, ¿qué comando usarías?", "respuestas": ["grep", "sort", "cut", "tail"], "correcta": 0, "explicacion": "grep imprime las líneas que corresponden al patrón. Se puede usar -E con expresiones regulares extendidas."},
        {"id": "aso-preparacion-examen-daypo-010", "pregunta": "¿Qué describe mejor la salida de «ps -e | grep nginx»?", "respuestas": ["Las líneas del listado de procesos que contienen nginx", "Los procesos de nginx que el comando acaba de detener", "Las conexiones abiertas por nginx sin mostrar procesos", "Las rutas de todos los archivos de configuración de nginx"], "correcta": 0, "explicacion": "La tubería pasa el listado a grep, que filtra por texto. El resultado puede contener cualquier coincidencia, incluso el propio grep."},
        {"id": "aso-preparacion-examen-daypo-011", "pregunta": "Una aplicación ofrece una API REST vía navegador. ¿Qué familia de protocolos se usa habitualmente para acceder a ella?", "respuestas": ["LDAP y LDAPS", "HTTP y HTTPS", "FTP y TFTP", "IPP y LPD"], "correcta": 1, "explicacion": "Las APIs web se sirven normalmente mediante HTTP. HTTPS protege ese mismo intercambio con TLS."},
        {"id": "aso-preparacion-examen-daypo-012", "pregunta": "Quieres lanzar ./inventario.sh y recuperar el prompt inmediatamente. ¿Qué símbolo se añade al final de la orden?", "respuestas": ["|", ">>", "&", "&&"], "correcta": 2, "explicacion": "Un & individual al final ejecuta la lista de forma asíncrona. && condiciona la ejecución de otra orden al éxito de la anterior."},
        {"id": "aso-preparacion-examen-daypo-013", "pregunta": "En una cola de trabajos de 8, 2 y 5 unidades de tiempo, ¿qué política elige primero el de 2 por su duración estimada?", "respuestas": ["Round Robin", "FCFS", "Prioridad estática", "SJF"], "correcta": 3, "explicacion": "Shortest Job First prioriza el trabajo de menor duración estimada que esté preparado."},
        {"id": "aso-preparacion-examen-daypo-014", "pregunta": "Si en Bash has hecho «fecha=viernes», ¿qué imprime «echo \"$fecha\"»?", "respuestas": ["viernes", "$fecha", "Una línea vacía", "fecha"], "correcta": 0, "explicacion": "Las comillas dobles de Bash permiten expandir $fecha. echo imprime el valor resultante."},
        {"id": "aso-preparacion-examen-daypo-015", "pregunta": "¿Qué protocolo tradicional se reconoce en la URI lpd://impresoras.lan/aula?", "respuestas": ["SMB", "IPP", "LPD", "NFS"], "correcta": 2, "explicacion": "El esquema de la URI identifica el protocolo de impresión. LPD es el protocolo histórico de las colas BSD."},
        {"id": "aso-preparacion-examen-daypo-016", "pregunta": "¿Qué hace falta para que una granja siga sirviendo peticiones si uno de sus nodos falla?", "respuestas": ["Asignar nombres idénticos sin configurar la red", "Instalar el mismo editor de texto en cada equipo", "Eliminar las comprobaciones de disponibilidad", "Otro nodo capaz de asumir el servicio y un mecanismo de conmutación"], "correcta": 3, "explicacion": "La continuidad depende de disponer de otro nodo operativo y poder redirigir las peticiones. El número de servidores depende del diseño."},
        {"id": "aso-preparacion-examen-daypo-017", "pregunta": "Si una impresora recibe trabajos por ipp:// y la URL omite el puerto, ¿a qué puerto TCP intenta conectarse el cliente?", "respuestas": ["445", "3389", "631", "515"], "correcta": 2, "explicacion": "El puerto IPP habitual es 631. LPD usa tradicionalmente el 515 y SMB directo, el 445."},
        {"id": "aso-preparacion-examen-daypo-018", "pregunta": "¿Qué puerto TCP corresponde al servidor de impresión tradicional LPD?", "respuestas": ["631", "515", "445", "9100"], "correcta": 1, "explicacion": "El servidor LPD escucha habitualmente en TCP 515. IPP utiliza por defecto el 631."},
        {"id": "aso-preparacion-examen-daypo-019", "pregunta": "¿Qué puerto TCP utiliza habitualmente SMB directo para acceder a una carpeta compartida en Windows?", "respuestas": ["445", "2049", "3389", "139"], "correcta": 0, "explicacion": "SMB directo utiliza TCP 445. El 139 corresponde a NetBIOS Session Service en configuraciones antiguas."},
        {"id": "aso-preparacion-examen-daypo-020", "pregunta": "Un archivo principal .bat llama a respaldo.bat y debe seguir ejecutando las líneas siguientes cuando finalice. ¿Qué instrucción emplearías?", "respuestas": ["ECHO respaldo.bat", "GOTO respaldo.bat", "CALL respaldo.bat", "REM respaldo.bat"], "correcta": 2, "explicacion": "CALL ejecuta otro archivo por lotes y devuelve el control al invocador."},
        {"id": "aso-preparacion-examen-daypo-021", "pregunta": "¿Qué instrucción añade un comentario de Batch que el intérprete ignora?", "respuestas": ["SET", "CALL", "REM", "ECHO"], "correcta": 2, "explicacion": "REM introduce un comentario. ECHO, en cambio, muestra texto en la consola."},
        {"id": "aso-preparacion-examen-daypo-022", "pregunta": "¿Qué instrucción de Batch usarías para mostrar «Copia terminada» en la consola?", "respuestas": ["CALL Copia terminada", "REM Copia terminada", "ECHO Copia terminada", "CLS Copia terminada"], "correcta": 2, "explicacion": "ECHO imprime el texto indicado. REM documenta y CLS limpia la pantalla."},
        {"id": "aso-preparacion-examen-daypo-023", "pregunta": "¿Qué cmdlet leería la respuesta de una persona para asignarla a una variable de PowerShell?", "respuestas": ["Write-Host", "Get-Content", "Read-Host", "Get-Host"], "correcta": 2, "explicacion": "Read-Host lee la entrada interactiva. Get-Host describe el anfitrión de la sesión."},
        {"id": "aso-preparacion-examen-daypo-024", "pregunta": "¿Qué cmdlet cambia el ajuste de política de ejecución de scripts para un ámbito de PowerShell?", "respuestas": ["Get-ExecutionPolicy", "Set-ExecutionPolicy", "Set-Location", "Set-PSDebug"], "correcta": 1, "explicacion": "Set-ExecutionPolicy cambia la política en el ámbito solicitado. Get-ExecutionPolicy permite consultarla."},
        {"id": "aso-preparacion-examen-daypo-025", "pregunta": "Un proceso tiene varias secuencias de ejecución que pueden recibir tiempo de CPU de forma independiente. ¿Cómo se llama cada una?", "respuestas": ["Tubería", "Descriptor de archivo", "Hilo", "Grupo de volúmenes"], "correcta": 2, "explicacion": "El hilo es una unidad planificable de ejecución. Los hilos de un proceso normalmente comparten parte de sus recursos."},
        {"id": "aso-preparacion-examen-daypo-026", "pregunta": "Un directorio temporal contiene archivos. ¿Qué efecto tiene ejecutar «rm -r temporal» si tienes permisos suficientes?", "respuestas": ["Quita el directorio y recorre su contenido para eliminarlo", "Quita el directorio exclusivamente si está vacío", "Solo cambia los permisos del directorio", "Quita solo los archivos con extensión .tmp"], "correcta": 0, "explicacion": "La opción -r hace que rm descienda recursivamente por el árbol antes de borrar el directorio."},
        {"id": "aso-preparacion-examen-daypo-027", "pregunta": "En Bash, ¿qué operador pasa la salida estándar de una orden a la entrada estándar de la siguiente?", "respuestas": ["El operador &&", "La redirección >>", "La tubería, representada por el carácter vertical (|)", "El ampersand &"], "correcta": 2, "explicacion": "Una tubería conecta la salida estándar de la primera orden con la entrada estándar de la siguiente."},
        {"id": "aso-preparacion-examen-daypo-028", "pregunta": "¿Qué utilidad de OpenSSH genera un par de claves local para autenticación?", "respuestas": ["ssh-agent", "ssh-keyscan", "ssh-add", "ssh-keygen"], "correcta": 3, "explicacion": "ssh-keygen genera pares de claves. ssh-add carga una clave existente en el agente."},
        {"id": "aso-preparacion-examen-daypo-029", "pregunta": "¿Qué orden consultarías para ver si cups.service está activo y obtener detalles del estado actual?", "respuestas": ["systemctl enable cups.service", "systemctl reset-failed cups.service", "systemctl status cups.service", "systemctl stop cups.service"], "correcta": 2, "explicacion": "systemctl status muestra el estado actual y detalles que ayudan a diagnosticar la unidad."},
        {"id": "aso-preparacion-examen-daypo-030", "pregunta": "En una instalación UEFI de Windows, ¿qué ejecutable identifica al gestor de arranque de Microsoft?", "respuestas": ["explorer.exe", "bootmgfw.efi", "winresume.efi", "ntoskrnl.exe"], "correcta": 1, "explicacion": "bootmgfw.efi es la aplicación EFI del gestor de arranque de Windows. winresume se ocupa de la reanudación desde hibernación."},
        {"id": "aso-preparacion-examen-daypo-031", "pregunta": "¿Qué orden retira el permiso de ejecución exclusivamente al propietario de tarea.sh?", "respuestas": ["chmod g-x tarea.sh", "chmod u-x tarea.sh", "chmod u+x tarea.sh", "chmod u-r tarea.sh"], "correcta": 1, "explicacion": "u indica el propietario. -x retira ejecución, mientras que +x la concede."},
        {"id": "aso-preparacion-examen-daypo-032", "pregunta": "En Windows, ¿cuántas particiones admite normalmente un disco con la tabla GPT estándar de ese sistema?", "respuestas": ["128", "4", "16", "64"], "correcta": 0, "explicacion": "Windows admite 128 particiones en un disco GPT sin recurrir a particiones extendidas."},
        {"id": "aso-preparacion-examen-daypo-033", "pregunta": "Una tabla MBR clásica tiene cuatro entradas. Si ninguna se usa para una partición extendida, ¿cuántas primarias admite?", "respuestas": ["16", "128", "3", "4"], "correcta": 3, "explicacion": "Cada entrada MBR puede describir una primaria o la extendida. Con las cuatro destinadas a primarias, el máximo es cuatro."},
        {"id": "aso-preparacion-examen-daypo-034", "pregunta": "¿Qué protocolo moderno de impresión corresponde a un destino con URI ipp://?", "respuestas": ["IPP", "SMB", "NFS", "LPD"], "correcta": 0, "explicacion": "Internet Printing Protocol permite enviar y consultar trabajos de impresión. Su esquema habitual de URI es ipp."},
        {"id": "aso-preparacion-examen-daypo-035", "pregunta": "¿Qué elemento de Active Directory agrupa subredes conectadas y representa la ubicación de sus controladores?", "respuestas": ["Grupo de seguridad", "Unidad organizativa", "Sitio", "Árbol DNS"], "correcta": 2, "explicacion": "Los sitios describen la topología física mediante subredes y sirven para planificar localización y replicación."},
        {"id": "aso-preparacion-examen-daypo-036", "pregunta": "¿Qué comando devuelve el release que publica el kernel de Linux que está ejecutándose?", "respuestas": ["whoami", "uname -m", "lsb_release -sc", "uname -r"], "correcta": 3, "explicacion": "uname -r muestra el release del kernel. uname -m muestra el tipo de máquina."},
        {"id": "aso-preparacion-examen-daypo-037", "pregunta": "Un servidor repite consultas costosas para peticiones idénticas. ¿Qué técnica reduce trabajo reutilizando el resultado?", "respuestas": ["Caché de datos", "Rotar el fichero de logs en cada consulta", "Aumentar el número de consultas por petición", "Omitir respuestas de más de cierto tamaño"], "correcta": 0, "explicacion": "La caché reutiliza resultados guardados bajo reglas de validez y evita recalcularlos para cada solicitud."},
        {"id": "aso-preparacion-examen-daypo-038", "pregunta": "¿Qué herramienta interactiva de Linux puede mostrar las columnas PR y NI de los procesos?", "respuestas": ["df", "du", "top", "lsblk"], "correcta": 2, "explicacion": "top muestra prioridades y valores nice. du, df y lsblk describen archivos, espacio y dispositivos."},
        {"id": "aso-preparacion-examen-daypo-039", "pregunta": "¿Dónde abrirías la interfaz web de CUPS en el mismo servidor con el puerto predeterminado?", "respuestas": ["http://localhost:631", "http://localhost:3389", "http://localhost:2049", "http://localhost:515"], "correcta": 0, "explicacion": "CUPS ofrece su interfaz administrativa por HTTP en el mismo puerto local que el servicio IPP, habitualmente el 631."},
        {"id": "aso-preparacion-examen-daypo-040", "pregunta": "¿Qué opción de cp copiaría recursivamente un directorio y los archivos que contiene?", "respuestas": ["-i", "-r", "-v", "-n"], "correcta": 1, "explicacion": "La opción -r desciende por todo el árbol de directorios. Las otras opciones cambian la interacción o el nivel de salida."},
        {"id": "aso-preparacion-examen-daypo-041", "pregunta": "Un proceso recibe «kill -9 1234». ¿Qué acción corresponde a esa señal?", "respuestas": ["El proceso recibe una solicitud de cierre que siempre puede ignorar", "El kernel suspende el proceso para reanudarlo después", "El kernel inicia otra instancia con el mismo PID", "El kernel termina el proceso sin permitirle ejecutar un manejador de esa señal"], "correcta": 3, "explicacion": "La señal 9 es SIGKILL. A diferencia de SIGTERM, el proceso no puede capturarla ni ignorarla."},
        {"id": "aso-preparacion-examen-daypo-042", "pregunta": "¿Qué herramienta de shell permite seleccionar líneas que coinciden con la expresión ^PC-[0-9]+?", "respuestas": ["cut", "sort", "tail", "grep"], "correcta": 3, "explicacion": "grep imprime las líneas que corresponden al patrón. Se puede usar -E con expresiones regulares extendidas."},
        {"id": "aso-preparacion-examen-daypo-043", "pregunta": "¿Qué orden GNU ps selecciona todos los procesos y pide explícitamente ordenarlos por PID ascendente?", "respuestas": ["ps -e --sort=-pid", "ps -p 1 --sort=pid", "ps -e --sort=pid", "ps --pid 1"], "correcta": 2, "explicacion": "En GNU ps, -e selecciona todos y --sort=pid explicita el criterio ascendente. El prefijo menos invierte ese orden."},
        {"id": "aso-preparacion-examen-daypo-044", "pregunta": "Si te conectas a Windows directamente por RDP y se mantiene el puerto por defecto, ¿cuál utiliza el servicio?", "respuestas": ["3389", "445", "443", "631"], "correcta": 0, "explicacion": "RDP usa por defecto el puerto 3389 para conexiones directas. RD Gateway atiende a los clientes mediante HTTPS."},
        {"id": "aso-preparacion-examen-daypo-045", "pregunta": "¿Qué cmdlet de PowerShell puede terminar un proceso identificado por su PID?", "respuestas": ["Get-Process -Id 1234", "Start-Process -Id 1234", "Stop-Process -Id 1234", "Get-Service -Id 1234"], "correcta": 2, "explicacion": "Stop-Process detiene un proceso. Get-Process solo consulta sus datos."},
        {"id": "aso-preparacion-examen-daypo-046", "pregunta": "Una aplicación Linux abre ficheros de un volumen ext4 y de un montaje NFS con la misma interfaz. ¿Qué capa del kernel lo permite?", "respuestas": ["VFS", "UEFI", "BCD", "GPT"], "correcta": 0, "explicacion": "Virtual File System presenta operaciones comunes a las aplicaciones y las traduce a la implementación correspondiente."},
        {"id": "aso-preparacion-examen-daypo-047", "pregunta": "Si cambia una referencia a un objeto de otro dominio, ¿qué rol FSMO del dominio mantiene esa referencia actualizada?", "respuestas": ["Maestro de infraestructura", "Maestro de esquema", "Maestro RID", "Maestro de nombres de dominio"], "correcta": 0, "explicacion": "El maestro de infraestructura actualiza las referencias entre dominios cuando los objetos a los que apuntan cambian."},
        {"id": "aso-preparacion-examen-daypo-048", "pregunta": "¿Qué maestro de operaciones autoriza las modificaciones a clases y atributos del bosque de Active Directory?", "respuestas": ["Maestro de esquema", "Maestro de infraestructura", "Emulador PDC", "Maestro RID"], "correcta": 0, "explicacion": "El maestro de esquema controla los cambios del esquema compartido por los dominios del bosque."},
        {"id": "aso-preparacion-examen-daypo-049", "pregunta": "En una expresión regular básica, ¿qué comprueba el punto sin escapar de «A.B»?", "respuestas": ["Que A debe ser el primer carácter de la línea", "Que el separador es un punto literal", "Que B puede faltar si aparece A", "Que hay un carácter cualquiera entre A y B, salvo normalmente un salto de línea"], "correcta": 3, "explicacion": "El punto es un comodín de un carácter en la mayoría de los modos. Para un punto literal se escapa como \\."},
        {"id": "aso-preparacion-examen-daypo-050", "pregunta": "Una organización administra varios dominios y árboles que comparten esquema y catálogo global. ¿Qué forman?", "respuestas": ["Un bosque de Active Directory", "Un registro de servicio", "Una unidad organizativa", "Un grupo local"], "correcta": 0, "explicacion": "El bosque agrupa dominios y árboles que comparten elementos comunes como el esquema y el catálogo global."},
        {"id": "aso-preparacion-examen-daypo-051", "pregunta": "Según la nomenclatura de licencias de administración de Microsoft, ¿a quién se asigna una ML de usuario?", "respuestas": ["Un puerto del servidor", "Todos los miembros del bosque como si fueran un solo usuario", "Una persona, para los entornos cliente que utiliza de acuerdo con la licencia", "Una única grabadora de copias de seguridad"], "correcta": 2, "explicacion": "La ML se refiere a administración de entornos. Una CAL de usuario se refiere al acceso al servicio y también se asigna a una persona."},
        {"id": "aso-preparacion-examen-daypo-052", "pregunta": "Una empleada se conecta al mismo servicio de Windows Server desde varios dispositivos. ¿Qué licencia de acceso se asigna a la persona?", "respuestas": ["ML de dispositivo", "CAL de dispositivo", "CAL de usuario", "Una ACL de archivos"], "correcta": 2, "explicacion": "La CAL de usuario cubre a la persona que accede, mientras que la CAL de dispositivo se vincula al equipo."},
        {"id": "aso-preparacion-examen-daypo-053", "pregunta": "Entre Telnet, FTP clásico, TFTP y SSH, ¿qué protocolo cifra normalmente la sesión de terminal o administración?", "respuestas": ["Telnet", "SSH", "TFTP", "FTP clásico"], "correcta": 1, "explicacion": "SSH cifra la sesión remota. Telnet, FTP clásico y TFTP carecen de ese cifrado integrado."},
        {"id": "aso-preparacion-examen-daypo-054", "pregunta": "¿Qué pareja agrupa familias de criptografía de clave pública?", "respuestas": ["ChaCha20 y AES", "RSA y criptografía de curva elíptica", "AES y 3DES", "SHA-256 y SHA-512"], "correcta": 1, "explicacion": "RSA y los esquemas de curva elíptica usan claves públicas y privadas. AES y ChaCha20 son simétricos."},
        {"id": "aso-preparacion-examen-daypo-055", "pregunta": "¿Qué rol de RDS mantiene la asignación de sesiones y se puede configurar con alta disponibilidad?", "respuestas": ["Servidor de impresión", "Agente de conexión a Escritorio remoto", "Servidor DHCP", "Maestro RID"], "correcta": 1, "explicacion": "El agente de conexión distribuye conexiones y ayuda a reencontrar sesiones existentes. Su propia alta disponibilidad debe configurarse."},
        {"id": "aso-preparacion-examen-daypo-056", "pregunta": "¿Qué representa para el sistema la cola instalada como impresora lógica?", "respuestas": ["Una segunda impresora física obligatoriamente", "Una copia de cada documento en el DNS", "Un objeto de impresión con su configuración y cola de trabajos", "Un controlador de dominio"], "correcta": 2, "explicacion": "La impresora lógica es la representación del recurso. Distintas colas pueden usar el mismo dispositivo con configuraciones diferentes."},
        {"id": "aso-preparacion-examen-daypo-057", "pregunta": "Con LBA de 64 bits, ¿por qué la capacidad teórica direccionable en GPT depende del tamaño de cada sector?", "respuestas": ["Porque GPT siempre usa un límite fijo de 2 TiB", "Porque el firmware convierte cada sector en un solo byte", "Porque el límite depende solo del número de particiones", "Porque los LBA cuentan sectores y el total en bytes se obtiene multiplicando por su tamaño"], "correcta": 3, "explicacion": "La capacidad en bytes se deriva de cuántos sectores se pueden direccionar y del tamaño de estos. Los límites prácticos son menores y dependen de la plataforma."},
        {"id": "aso-preparacion-examen-daypo-058", "pregunta": "En Bash quieres que la condición sea verdadera cuando alumnos vale exactamente 30 o tiene un valor menor. ¿Qué operador numérico usarías?", "respuestas": ["-lt", "-ge", "-le", "-ne"], "correcta": 2, "explicacion": "El operador -le compara menor o igual. -lt es estrictamente menor."},
        {"id": "aso-preparacion-examen-daypo-059", "pregunta": "¿Qué herramienta de procesamiento de texto te permite sumar dos valores y dividirlos con decimales desde un script Bash?", "respuestas": ["chmod", "awk", "pstree", "lsblk"], "correcta": 1, "explicacion": "awk admite aritmética con decimales. La aritmética integrada en Bash trabaja con enteros."},
        {"id": "aso-preparacion-examen-daypo-060", "pregunta": "¿Qué almacén utiliza el gestor de arranque de Windows para leer entradas y parámetros de arranque?", "respuestas": ["hosts", "SAM", "BCD", "pagefile.sys"], "correcta": 2, "explicacion": "Boot Configuration Data almacena las entradas y parámetros de inicio usados por Windows."},
        {"id": "aso-preparacion-examen-daypo-061", "pregunta": "En un PC UEFI con Windows instalado en un disco GPT, ¿qué sistema de archivos se emplea habitualmente en la partición EFI?", "respuestas": ["ReFS", "ext4", "FAT32", "NTFS"], "correcta": 2, "explicacion": "Windows prepara la ESP con FAT32 en discos GPT compatibles. UEFI puede leer esa partición para localizar las aplicaciones de arranque."},
        {"id": "aso-preparacion-examen-daypo-062", "pregunta": "Quieres ejecutar directamente ./tarea.sh y tu cuenta es propietaria del archivo. ¿Qué comando concede a esa cuenta permiso de ejecución?", "respuestas": ["chmod u+r tarea.sh", "chmod g+x tarea.sh", "chmod u-x tarea.sh", "chmod u+x tarea.sh"], "correcta": 3, "explicacion": "u+x concede ejecución al propietario. Para ejecutarlo directamente también debe existir un intérprete válido."},
        {"id": "aso-preparacion-examen-daypo-063", "pregunta": "¿Qué distingue el transporte de una sesión SSH del de una sesión Telnet tradicional?", "respuestas": ["Telnet cifra obligatoriamente todo lo que viaja entre ambos equipos", "SSH protege la comunicación con cifrado", "Los dos usan por defecto el mismo puerto y cifrado", "SSH transmite la contraseña inicialmente como texto plano"], "correcta": 1, "explicacion": "SSH protege la confidencialidad de la sesión. Telnet tradicional transmite los datos en claro."},
        {"id": "aso-preparacion-examen-daypo-064", "pregunta": "¿Qué formato elegirías para un medio extraíble que necesita archivos mayores de 4 GiB y compatibilidad en equipos actuales Windows y Mac?", "respuestas": ["FAT16", "ext2", "exFAT", "FAT32"], "correcta": 2, "explicacion": "exFAT admite archivos grandes y está ampliamente soportado para medios extraíbles. FAT32 limita cada archivo a menos de 4 GiB."},
        {"id": "aso-preparacion-examen-daypo-065", "pregunta": "En Debian, ¿cómo ves con apt únicamente los paquetes que ya están instalados?", "respuestas": ["apt search installed", "apt list --upgradable", "apt update", "apt list --installed"], "correcta": 3, "explicacion": "apt list --installed muestra el inventario instalado. apt update actualiza los índices del repositorio."},
        {"id": "aso-preparacion-examen-daypo-066", "pregunta": "Las entradas LDAP se organizan por nombres distinguidos con componentes padre e hijo. ¿Qué forma tiene esta estructura?", "respuestas": ["Canal de salida de impresión", "Cola FIFO", "Tabla de particiones", "Árbol de información de directorio"], "correcta": 3, "explicacion": "El árbol de directorio (DIT) representa la jerarquía. Los DN indican la posición de cada entrada."},
        {"id": "aso-preparacion-examen-daypo-067", "pregunta": "¿Qué comando Linux resulta adecuado para ver la relación padre-hijo entre procesos como una jerarquía?", "respuestas": ["ls -R", "jobs -p", "lsblk", "pstree"], "correcta": 3, "explicacion": "pstree representa los procesos en forma de árbol a partir de sus relaciones de parentesco."},
        {"id": "aso-preparacion-examen-daypo-068", "pregunta": "Tienes una CAL de acceso asignada a una persona que alterna entre un equipo del despacho y un portátil. ¿Qué tipo es?", "respuestas": ["CAL de dispositivo", "Licencia de impresora de red", "CAL de usuario", "ML de dispositivo"], "correcta": 2, "explicacion": "La CAL de usuario se vincula a la persona y contempla el acceso desde sus distintos dispositivos."},
        {"id": "aso-preparacion-examen-daypo-069", "pregunta": "¿Qué formato de Microsoft está orientado a memoria flash y permite colocar en el mismo pendrive un vídeo individual de 5 GiB?", "respuestas": ["EXT2", "FAT32", "FAT16", "exFAT"], "correcta": 3, "explicacion": "exFAT se diseñó pensando en memoria flash y admite archivos mayores del límite individual de FAT32."},
        {"id": "aso-preparacion-examen-daypo-070", "pregunta": "¿Qué valor numérico calcula el programa awk adjunto?", "codigo": "awk 'BEGIN {print (6 + 9) / 2}'", "respuestas": ["7", "8", "15", "7,5"], "correcta": 3, "explicacion": "awk hace la división con decimales si son necesarios. La suma es 15 y al dividir entre dos resulta 7,5."},
        {"id": "aso-preparacion-examen-daypo-071", "pregunta": "¿Qué valor imprime el script Bash adjunto al calcular la media de dos enteros?", "codigo": "#!/bin/bash\na=8\nb=9\nmedia=$(( (a + b) / 2 ))\nprintf \"Media: %s\\n\" \"$media\"", "respuestas": ["8", "8,5", "17", "9"], "correcta": 0, "explicacion": "La expansión aritmética de Bash usa enteros y descarta la parte fraccionaria de la división."},
        {"id": "aso-preparacion-examen-daypo-072", "pregunta": "¿Qué sucede al ejecutar el script Bash adjunto tal y como está escrito?", "codigo": "#!/bin/bash\nn=7\nif (( n % 2 == )); then\n    echo \"Par\"\nelse\n    echo \"Impar\"\nfi", "respuestas": ["Se produce un error de sintaxis en la expresión por faltar el segundo operando", "Se compara automáticamente con cero", "La condición imprime el resto sin error", "La condición siempre es verdadera"], "correcta": 0, "explicacion": "== es binario. Para comprobar si n es par se necesita una condición completa como n % 2 == 0."},
        {"id": "aso-preparacion-examen-daypo-073", "pregunta": "¿Qué herramienta ayuda a recorrer un script Bash paso a paso y examinar su estado durante la ejecución?", "respuestas": ["bashdb", "grep -E", "ShellCheck", "cp -a"], "correcta": 0, "explicacion": "bashdb es un depurador interactivo. ShellCheck analiza el código estáticamente."},
        {"id": "aso-preparacion-examen-daypo-074", "pregunta": "¿Qué utilidad de Linux comprueba la coherencia de un sistema de archivos compatible y puede invocar su reparador?", "respuestas": ["fsck", "lsblk", "tar", "findmnt"], "correcta": 0, "explicacion": "fsck selecciona la herramienta de comprobación apropiada para el formato. Las reparaciones suelen hacerse con el volumen desmontado."},
        {"id": "aso-preparacion-examen-daypo-075", "pregunta": "En «cn=Soporte,ou=Departamentos,dc=centro,dc=lan», ¿qué atributo identifica Soporte?", "respuestas": ["Unidad organizativa", "Identificador de usuario", "Nombre común", "Componente de dominio"], "correcta": 2, "explicacion": "cn significa common name. ou identifica una unidad organizativa y dc un componente de dominio."},
        {"id": "aso-preparacion-examen-daypo-076", "pregunta": "Un administrador parte de una IP y quiere encontrar su nombre DNS. ¿Qué tipo de registro consulta en la zona inversa?", "respuestas": ["AAAA", "A", "MX", "PTR"], "correcta": 3, "explicacion": "El registro PTR vincula el nombre consultado en la zona inversa con un nombre de host. A y AAAA resuelven en sentido directo."},
        {"id": "aso-preparacion-examen-daypo-077", "pregunta": "¿Qué ajuste de cupsctl habilita específicamente la administración remota de CUPS?", "respuestas": ["--share-printers", "--debug-logging", "--no-remote-admin", "--remote-admin"], "correcta": 3, "explicacion": "Con --remote-admin se habilita la administración remota. La opción con el prefijo --no- la deshabilita."},
        {"id": "aso-preparacion-examen-daypo-078", "pregunta": "Un grupo de un dominio tiene una referencia a una cuenta de otro dominio cuyo nombre ha cambiado. ¿Qué rol mantiene esa referencia?", "respuestas": ["Maestro de infraestructura", "Maestro de esquema", "Maestro de nombres de dominio", "Maestro RID"], "correcta": 0, "explicacion": "El maestro de infraestructura mantiene las referencias a objetos externos al dominio donde están registradas."},
        {"id": "aso-preparacion-examen-daypo-079", "pregunta": "¿Qué protocolo protege conexiones HTTPS y puede autenticar al servidor mediante certificados?", "respuestas": ["TLS", "HTTP en claro", "DHCP", "ARP"], "correcta": 0, "explicacion": "TLS proporciona confidencialidad e integridad en tránsito y puede autenticar al servidor a través de su certificado."},
        {"id": "aso-preparacion-examen-daypo-080", "pregunta": "Un servidor DHCP tiene que atender clientes de una VLAN distinta. ¿Qué componente reenvía las solicitudes de difusión entre las redes?", "respuestas": ["Un catálogo global", "Una cola de impresión CUPS", "Un servidor de nombres inversos", "Un agente de retransmisión DHCP"], "correcta": 3, "explicacion": "Los routers normalmente no reenvían difusiones DHCP. Un relay en la red del cliente las envía al servidor DHCP."},
        {"id": "aso-preparacion-examen-daypo-081", "pregunta": "¿Qué interfaz de terminal interactiva se usa para navegar por las unidades de systemd y administrarlas?", "respuestas": ["pstree", "ShellCheck", "chkservice", "crontab"], "correcta": 2, "explicacion": "chkservice ofrece una interfaz de terminal para consultar y gestionar unidades. systemctl es la herramienta directa de línea de comandos."},
        {"id": "aso-preparacion-examen-daypo-082", "pregunta": "Entre ext4, FAT16, FAT32 y exFAT, ¿cuál incorpora un diario de cambios en su configuración habitual?", "respuestas": ["FAT16", "ext4", "exFAT", "FAT32"], "correcta": 1, "explicacion": "ext4 utiliza un diario que ayuda a restablecer la coherencia tras una interrupción."},
        {"id": "aso-preparacion-examen-daypo-083", "pregunta": "Desde cmd.exe, ¿cómo iniciarías una aplicación con prioridad por encima de Normal usando START?", "respuestas": ["start \"\" /normal programa.exe", "start \"\" /belownormal programa.exe", "start \"\" /abovenormal programa.exe", "start \"\" /wait programa.exe"], "correcta": 2, "explicacion": "/abovenormal selecciona la clase Above Normal. Las comillas vacías reservan el primer argumento entre comillas como título de ventana."},
        {"id": "aso-preparacion-examen-daypo-084", "pregunta": "¿Qué cmdlet devuelve objetos que representan los procesos activos de PowerShell?", "respuestas": ["Get-Service", "Get-Process", "Get-Module", "Get-Job"], "correcta": 1, "explicacion": "Get-Process enumera procesos. Get-Service muestra servicios y Get-Job las tareas administradas por la sesión."},
        {"id": "aso-preparacion-examen-daypo-085", "pregunta": "En un Linux moderno que usa unidades .service y destinos .target, ¿qué gestor lee esas unidades?", "respuestas": ["Bash", "GRUB", "systemd", "cron"], "correcta": 2, "explicacion": "systemd gestiona las unidades y su ciclo de vida. systemctl envía órdenes a ese gestor."},
        {"id": "aso-preparacion-examen-daypo-086", "pregunta": "¿Qué comando habilita cron.service para futuros arranques sin pedir que se inicie en este instante?", "respuestas": ["systemctl enable cron.service", "systemctl disable cron.service", "systemctl status cron.service", "systemctl start cron.service"], "correcta": 0, "explicacion": "enable configura los vínculos de arranque. Para iniciar ahora también, se puede usar --now."},
        {"id": "aso-preparacion-examen-daypo-087", "pregunta": "¿Cómo configuras con systemd el modo gráfico como objetivo predeterminado de arranque?", "respuestas": ["systemctl get-default", "systemctl set-default graphical.target", "systemctl isolate graphical.target", "systemctl stop graphical.target"], "correcta": 1, "explicacion": "set-default ajusta el objetivo persistente. isolate cambia el objetivo de la sesión actual."},
        {"id": "aso-preparacion-examen-daypo-088", "pregunta": "Un navegador se conecta a https://centro.lan. ¿Qué capa protege el tráfico entre el navegador y el servidor?", "respuestas": ["ARP", "DNS", "TLS", "SMTP"], "correcta": 2, "explicacion": "HTTPS usa TLS para proteger los datos HTTP en tránsito."},
        {"id": "aso-preparacion-examen-daypo-089", "pregunta": "En una implementación que ofrece el comando vncserver, ¿qué inicia normalmente este comando en Linux?", "respuestas": ["Un servidor o una sesión de escritorio VNC accesible mediante un visor", "Un túnel FTP para descargar ficheros", "Un navegador web local únicamente", "Un servidor de nombres inversos"], "correcta": 0, "explicacion": "vncserver inicia una sesión de escritorio remoto VNC, según la implementación instalada."},
        {"id": "aso-preparacion-examen-daypo-090", "pregunta": "¿Qué consola permite editar una GPO de dominio con la configuración de los clientes WSUS?", "respuestas": ["diskmgmt.msc", "eventvwr.msc", "certlm.msc", "gpmc.msc"], "correcta": 3, "explicacion": "gpmc.msc abre Administración de directivas de grupo. Es una consola, no un archivo en el que se escriba la política manualmente."},
        {"id": "aso-preparacion-examen-daypo-091", "pregunta": "¿Qué rol de RDS ofrece acceso desde fuera de la red corporativa mediante un túnel HTTPS?", "respuestas": ["Maestro de esquema", "Servidor de licencias RDS", "Puerta de enlace de Escritorio remoto", "Host de sesión de Escritorio remoto"], "correcta": 2, "explicacion": "RD Gateway canaliza conexiones a través de HTTPS y aplica políticas de autorización."},
        {"id": "aso-preparacion-examen-daypo-092", "pregunta": "Un servidor de aplicaciones conserva resultados de lectura durante 60 segundos. ¿Para qué lo hace?", "respuestas": ["Para eliminar el control de acceso de la aplicación", "Para atender consultas repetidas sin volver a calcular cada resultado", "Para trasladar la base de datos al DNS", "Para garantizar que los datos nunca cambien"], "correcta": 1, "explicacion": "Una caché con caducidad reutiliza resultados durante el intervalo establecido y reduce trabajo repetido."},
        {"id": "aso-preparacion-examen-daypo-093", "pregunta": "Al configurar Tomcat en varios nodos, ¿qué capacidad ayuda a mantener una sesión web cuando cambia el nodo que responde?", "respuestas": ["Cambio del sistema de archivos del navegador", "Transferencia de zonas DNS", "Ejecución de cron en el cliente", "Replicación de sesiones del clúster"], "correcta": 3, "explicacion": "La replicación comparte el estado de sesión entre nodos cuando la aplicación y el clúster se configuran para ello."},
        {"id": "aso-preparacion-examen-daypo-094", "pregunta": "¿Qué cmdlet agrega una impresora a Windows desde PowerShell?", "respuestas": ["Get-Printer", "Get-PrintJob", "Add-Printer", "Set-PrintConfiguration"], "correcta": 2, "explicacion": "Add-Printer agrega una impresora. Get-Printer consulta impresoras que ya existen."},
        {"id": "aso-preparacion-examen-daypo-095", "pregunta": "¿Qué opción activarías antes de configurar el acceso administrativo a CUPS desde otro equipo autorizado?", "respuestas": ["--remote-admin", "--debug-logging", "--no-remote-admin", "--share-printers"], "correcta": 0, "explicacion": "Con --remote-admin se habilita la administración remota. La opción con el prefijo --no- la deshabilita."},
        {"id": "aso-preparacion-examen-daypo-096", "pregunta": "Después de editar la configuración, ¿cómo solicitas un reinicio de cups.service en una máquina gestionada por systemd?", "respuestas": ["systemctl status cups.service", "systemctl daemon-reload", "systemctl suspend cups.service", "systemctl restart cups.service"], "correcta": 3, "explicacion": "restart detiene e inicia esa unidad. daemon-reload relee archivos de unidades y no reinicia CUPS por sí solo."},
        {"id": "aso-preparacion-examen-daypo-097", "pregunta": "En CUPS, ¿qué orden consulta información de impresoras y trabajos sin mandar un documento nuevo?", "respuestas": ["lpr", "lpadmin", "lpstat", "cancel"], "correcta": 2, "explicacion": "lpstat obtiene información sobre el estado de impresión. Con -o muestra trabajos en cola."},
        {"id": "aso-preparacion-examen-daypo-098", "pregunta": "¿Qué protocolo usa normalmente CUPS para hablar con una impresora IPP Everywhere?", "respuestas": ["IPP", "NFS", "LPD", "SMB"], "correcta": 0, "explicacion": "Internet Printing Protocol permite enviar y consultar trabajos de impresión. Su esquema habitual de URI es ipp."},
        {"id": "aso-preparacion-examen-daypo-099", "pregunta": "¿Qué utilidad de OpenLDAP agregarías a un flujo que crea entradas a partir de un archivo LDIF?", "respuestas": ["ldapcompare", "ldapadd", "ldapsearch", "ldapwhoami"], "correcta": 1, "explicacion": "ldapadd crea entradas en el directorio en función de las operaciones descritas en el archivo."},
        {"id": "aso-preparacion-examen-daypo-100", "pregunta": "¿Qué componente de un directorio define clases como usuario e impresora y los atributos permitidos?", "respuestas": ["Tabla de encaminamiento", "Cola de impresión", "Esquema", "Zona inversa DNS"], "correcta": 2, "explicacion": "El esquema define las clases de objetos y los atributos admitidos o requeridos."},
        {"id": "aso-preparacion-examen-daypo-101", "pregunta": "Una aplicación debe consultar cuentas y grupos en un directorio. ¿Qué protocolo sirve para esas consultas?", "respuestas": ["LDAP", "IPP", "RDP", "NFS"], "correcta": 0, "explicacion": "LDAP permite consultar y modificar servicios de directorio mediante operaciones estandarizadas."},
        {"id": "aso-preparacion-examen-daypo-102", "pregunta": "¿Qué tipo de inventario mantiene un servicio de directorio en una red empresarial?", "respuestas": ["Solo paquetes de impresión de las últimas 24 horas", "Exclusivamente rutas de red del router", "Identidades, grupos, equipos y otros recursos, junto con sus atributos", "Únicamente bloques de discos particionados"], "correcta": 2, "explicacion": "Los directorios almacenan objetos e información estructurada para localizar recursos y gestionar identidades."},
        {"id": "aso-preparacion-examen-daypo-103", "pregunta": "Un equipo de otra subred puede llegar por unicast al servidor DHCP, pero sus solicitudes de difusión no cruzan el router. ¿Qué componente necesita esa subred?", "respuestas": ["Un relay DHCP que reenvíe las peticiones", "Un registro PTR para cada cliente", "Un segundo sistema de archivos en el cliente", "Un servidor IPP en el router"], "correcta": 0, "explicacion": "El relay recibe la difusión en la subred del cliente y reenvía la solicitud al servidor configurado."},
        {"id": "aso-preparacion-examen-daypo-104", "pregunta": "En un cliente Windows con soporte NFS disponible, ¿qué componente necesita habilitarse para montar exportaciones de un servidor Linux?", "respuestas": ["Servicios de impresión LPD", "Servidor para NFS", "Cliente para NFS", "Cliente Telnet"], "correcta": 2, "explicacion": "Cliente para NFS permite acceder a exportaciones remotas. En PowerShell el nombre de la característica depende de la edición y conviene consultarlo antes."},
        {"id": "aso-preparacion-examen-daypo-105", "pregunta": "En un servidor NFS Linux, ¿dónde defines qué directorios pueden montar los clientes y con qué opciones?", "respuestas": ["/etc/fstab", "/etc/group", "/etc/exports", "/etc/hosts"], "correcta": 2, "explicacion": "/etc/exports declara lo que publica el servidor. /etc/fstab describe qué sistemas de archivos monta el propio equipo."},
        {"id": "aso-preparacion-examen-daypo-106", "pregunta": "Un servidor recibe trabajos de impresión en TCP 631 y permite consultar su estado usando el mismo protocolo estándar. ¿Cuál es?", "respuestas": ["SMB", "TFTP", "NFS", "IPP"], "correcta": 3, "explicacion": "IPP permite enviar, consultar y gestionar trabajos de impresión. TCP 631 es su puerto habitual."},
        {"id": "aso-preparacion-examen-daypo-107", "pregunta": "¿Qué cmdlet del módulo ActiveDirectory crea un usuario nuevo en el dominio?", "respuestas": ["Set-ADUser", "New-ADUser", "New-LocalUser", "Get-ADUser"], "correcta": 1, "explicacion": "New-ADUser crea cuentas de dominio. New-LocalUser crea una cuenta local en la máquina."},
        {"id": "aso-preparacion-examen-daypo-108", "pregunta": "¿Qué comando carga un módulo PowerShell en la sesión actual de forma explícita?", "respuestas": ["Import-Module", "Get-Module -ListAvailable", "Get-Command", "Remove-Module"], "correcta": 0, "explicacion": "Import-Module carga el módulo. Get-Module -ListAvailable solo localiza módulos disponibles."},
        {"id": "aso-preparacion-examen-daypo-109", "pregunta": "Get-Process produce elementos con propiedades como Id y ProcessName. ¿Qué viaja por una tubería normal de PowerShell?", "respuestas": ["Objetos con propiedades", "Solo nombres de archivo", "Solo códigos de salida numéricos", "Únicamente texto sin estructura"], "correcta": 0, "explicacion": "PowerShell transmite objetos por la tubería, así que los comandos posteriores pueden consultar sus propiedades."},
        {"id": "aso-preparacion-examen-daypo-110", "pregunta": "¿Qué estructura PowerShell permite comprobar varios patrones o valores de un selector en bloques separados?", "respuestas": ["try", "foreach", "while", "switch"], "correcta": 3, "explicacion": "switch compara un valor con una serie de casos y ejecuta los bloques que coinciden según la configuración."},
        {"id": "aso-preparacion-examen-daypo-111", "pregunta": "¿Qué sentencia de Bash registra una acción asociada a una señal o a la condición EXIT?", "respuestas": ["wait", "trap", "export", "set"], "correcta": 1, "explicacion": "trap programa la ejecución de un manejador al recibir la señal o condición indicada."},
        {"id": "aso-preparacion-examen-daypo-112", "pregunta": "¿Qué permitía WMIC en Windows al consultar una clase como Win32_OperatingSystem?", "respuestas": ["Configurar las colas IPP de un Linux remoto", "Obtener datos de administración del sistema mediante WMI", "Abrir un directorio LDAP como administrador", "Editar particiones EFI en cualquier sistema"], "correcta": 1, "explicacion": "WMIC era una interfaz de línea de comandos para WMI. En sistemas actuales PowerShell ofrece cmdlets CIM."},
        {"id": "aso-preparacion-examen-daypo-113", "pregunta": "¿Qué papel tiene el agente de un servicio de directorio ante una consulta LDAP?", "respuestas": ["Crear tablas GPT en todos los equipos unidos", "Configurar la tarjeta de red del cliente", "Procesar la solicitud del cliente y devolver los datos permitidos", "Actuar siempre como servidor de impresión"], "correcta": 2, "explicacion": "El agente de directorio ofrece acceso a los datos y puede aplicar modificaciones autorizadas."},
        {"id": "aso-preparacion-examen-daypo-114", "pregunta": "¿Qué describe una ACL aplicada a un objeto de un servidor?", "respuestas": ["Qué identidades tienen permitidas o denegadas ciertas operaciones", "La letra de unidad de cada usuario", "Las actualizaciones que WSUS distribuyó ayer", "Los puertos TCP anunciados por DNS"], "correcta": 0, "explicacion": "Una lista de control de acceso asocia identidades con acciones o permisos sobre el recurso."},
        {"id": "aso-preparacion-examen-daypo-115", "pregunta": "¿Qué comando acota el listado de systemd a unidades que han quedado en estado fallido?", "respuestas": ["systemctl --failed", "systemctl get-default", "systemctl is-enabled", "systemctl list-timers"], "correcta": 0, "explicacion": "--failed filtra por el estado failed y ayuda a identificar unidades que requieren atención."},
        {"id": "aso-preparacion-examen-daypo-116", "pregunta": "Con varios servidores de archivos Windows, ¿qué servicio permite presentarlos bajo una única ruta lógica como \\\\centro.lan\\aulas?", "respuestas": ["DHCP Failover", "Espacios de nombres DFS", "RDS RemoteApp", "Active Directory Certificate Services"], "correcta": 1, "explicacion": "DFS Namespaces ofrece un árbol lógico de carpetas. Los destinos pueden estar en distintos servidores SMB."},
        {"id": "aso-preparacion-examen-daypo-117", "pregunta": "¿Qué gestor supervisa los servicios descritos por unidades .service en un sistema Linux que utiliza systemd?", "respuestas": ["bash", "systemd", "grub", "crond"], "correcta": 1, "explicacion": "systemd inicia, supervisa y detiene servicios definidos por unidades. cron se ocupa de trabajos programados."},
        {"id": "aso-preparacion-examen-daypo-118", "pregunta": "En PowerShell, ¿qué pasa al evaluar «7 + 'Aula'» con el entero a la izquierda?", "respuestas": ["Devuelve siempre 7Aula", "Devuelve una matriz de dos elementos", "Da error al intentar convertir Aula en un número", "Devuelve la cadena Aula7"], "correcta": 2, "explicacion": "El tipo del operando izquierdo determina cómo opera + en este caso. PowerShell intenta convertir Aula a un valor numérico."},
        {"id": "aso-preparacion-examen-daypo-119", "pregunta": "En PowerShell, ¿qué devuelve «'Aula' + 7»?", "respuestas": ["Un error de conversión de Aula a entero", "El número 7", "La cadena Aula7", "Una matriz de dos elementos"], "correcta": 2, "explicacion": "Si el operando izquierdo es texto, + concatena y convierte el segundo operando a texto."},
        {"id": "aso-preparacion-examen-daypo-120", "pregunta": "Un centro con Linux y Windows quiere gestionar las cuentas desde un directorio común. ¿Qué ventaja busca?", "respuestas": ["Transformar todos los sistemas de archivos en NTFS", "Reservar automáticamente un puerto distinto para todas las impresoras", "Evitar que los clientes necesiten conectividad", "Identidad y políticas de acceso administradas desde un punto central"], "correcta": 3, "explicacion": "Un directorio común centraliza identidades y facilita aplicar reglas coherentes a equipos distintos."},
        {"id": "aso-preparacion-examen-daypo-121", "pregunta": "Necesitas abrir una consola remota cifrada desde un cliente que ya tiene OpenSSH. ¿Qué orden inicia la conexión?", "respuestas": ["ping servidor", "ssh usuario@servidor", "ftp servidor", "telnet servidor"], "correcta": 1, "explicacion": "ssh inicia el cliente de OpenSSH y solicita una sesión protegida con el servidor remoto."},
        {"id": "aso-preparacion-examen-daypo-122", "pregunta": "¿Qué tipo de automatización engloba un script que rota registros y borra archivos temporales según una política?", "respuestas": ["Mantenimiento del sistema", "Instalación de firmware UEFI", "Gestión de tablas de particiones", "Resolución de nombres"], "correcta": 0, "explicacion": "La rotación de registros y la limpieza rutinaria son operaciones de mantenimiento que pueden automatizarse."},
        {"id": "aso-preparacion-examen-daypo-123", "pregunta": "¿Qué esquema debe encabezar una URL web cuando la aplicación quiere proteger el transporte con TLS?", "respuestas": ["https://", "ftp://", "ldap://", "http://"], "correcta": 0, "explicacion": "HTTPS es HTTP sobre un transporte protegido con TLS."},
        {"id": "aso-preparacion-examen-daypo-124", "pregunta": "¿Qué afirmación sobre la relación de TLS y SSL es correcta?", "respuestas": ["TLS sucedió a SSL como protocolo de protección del transporte", "TLS cifra solo información guardada en disco", "SSL y TLS especifican tablas de particiones", "SSL surgió después de TLS 1.3 en sustitución de este"], "correcta": 0, "explicacion": "TLS evolucionó a partir de SSL. Los protocolos SSL se consideran obsoletos."},
        {"id": "aso-preparacion-examen-daypo-125", "pregunta": "Dos colas aplican permisos distintos sobre la misma impresora física. ¿Qué representa cada una?", "respuestas": ["Una copia de cada documento en el DNS", "Un objeto de impresión con su configuración y cola de trabajos", "Un controlador de dominio", "Una segunda impresora física obligatoriamente"], "correcta": 1, "explicacion": "La impresora lógica es la representación del recurso. Distintas colas pueden usar el mismo dispositivo con configuraciones diferentes."},
        {"id": "aso-preparacion-examen-daypo-126", "pregunta": "¿Qué sistema de Hadoop distribuye grandes archivos en bloques por varios nodos?", "respuestas": ["ReFS", "HDFS", "exFAT", "NTFS"], "correcta": 1, "explicacion": "HDFS significa Hadoop Distributed File System y reparte datos entre los nodos de almacenamiento."},
        {"id": "aso-preparacion-examen-daypo-127", "pregunta": "¿Qué familia de protocolos protege el tráfico en la capa IP y se usa en muchas VPN de red a red?", "respuestas": ["SFTP", "IPsec", "DNS", "HTTP"], "correcta": 1, "explicacion": "IPsec protege paquetes IP. Con ESP puede proporcionar cifrado y autenticación según la configuración."},
        {"id": "aso-preparacion-examen-daypo-128", "pregunta": "¿Qué cliente de Windows Package Manager ejecuta órdenes como search, install y upgrade?", "respuestas": ["diskpart", "robocopy", "winget", "esxcli"], "correcta": 2, "explicacion": "winget administra paquetes de Windows mediante orígenes y manifiestos de aplicaciones."},
        {"id": "aso-preparacion-examen-daypo-129", "pregunta": "¿Dónde se instalan normalmente las aplicaciones .efi que el firmware necesita para iniciar el gestor de arranque?", "respuestas": ["En la tabla ARP", "En la partición de intercambio Linux", "En la partición de sistema EFI", "En el directorio de spool de impresoras"], "correcta": 2, "explicacion": "La ESP almacena ejecutables EFI accesibles al firmware, incluidos gestores de arranque."},
        {"id": "aso-preparacion-examen-daypo-130", "pregunta": "Tras configurar un menú con dos instalaciones de Windows, ¿dónde quedan los datos de las entradas disponibles?", "respuestas": ["BCD", "pagefile.sys", "hosts", "SAM"], "correcta": 0, "explicacion": "Boot Configuration Data almacena las entradas y parámetros de inicio usados por Windows."},
        {"id": "aso-preparacion-examen-daypo-131", "pregunta": "¿Qué emplea systemd como agrupaciones nativas de unidades en vez de los niveles numéricos clásicos de SysV?", "respuestas": ["Clases de licencia CAL", "Registros PTR", "Objetivos o targets", "Grupos de volúmenes LVM"], "correcta": 2, "explicacion": "Los targets expresan agrupaciones y dependencias de unidades. Hay alias de compatibilidad para niveles clásicos."},
        {"id": "aso-preparacion-examen-daypo-132", "pregunta": "¿Qué recurso de Active Directory facilita buscar un objeto sin saber de antemano en qué dominio del bosque está?", "respuestas": ["Catálogo global", "Registro de inicio BCD", "Maestro RID", "Servidor de impresión"], "correcta": 0, "explicacion": "El catálogo global incluye un subconjunto de atributos para objetos de todos los dominios del bosque."},
        {"id": "aso-preparacion-examen-daypo-133", "pregunta": "¿Qué permite rw en una exportación NFS si los permisos de archivo del usuario también lo autorizan?", "respuestas": ["Cambiar la tabla de particiones del servidor", "Solo ejecución", "Lectura y escritura", "Solo lectura"], "correcta": 2, "explicacion": "rw habilita operaciones de lectura y escritura en la exportación. Los permisos del sistema de archivos siguen aplicándose."},
        {"id": "aso-preparacion-examen-daypo-134", "pregunta": "¿Qué sistema de archivos de Windows Server está orientado a resiliencia y comprobaciones de integridad?", "respuestas": ["FAT32", "ReFS", "ISO 9660", "FAT16"], "correcta": 1, "explicacion": "Resilient File System incorpora mecanismos para detectar corrupción y puede aprovechar almacenamiento resiliente para reparar datos."},
        {"id": "aso-preparacion-examen-daypo-135", "pregunta": "Un proceso tiene sus recursos disponibles y solo espera que el planificador le asigne CPU. ¿En qué estado está?", "respuestas": ["Zombi", "Bloqueado", "Terminado", "Preparado"], "correcta": 3, "explicacion": "Un proceso preparado puede ejecutarse cuando se le concede CPU. Si espera una E/S o un evento, está bloqueado."},
        {"id": "aso-preparacion-examen-daypo-136", "pregunta": "Un proceso está esperando que se complete una lectura de disco antes de poder seguir. ¿Qué estado describe esa espera?", "respuestas": ["Bloqueado", "Preparado", "Terminado", "En ejecución"], "correcta": 0, "explicacion": "El proceso bloqueado necesita que se cumpla una condición o termine una operación antes de volver a la cola de preparados."},
        {"id": "aso-preparacion-examen-daypo-137", "pregunta": "¿Qué orden lanza un proceso con un valor de niceness aumentado para ceder prioridad relativa de CPU?", "respuestas": ["pstree -n 10 tarea", "top -n 10 tarea", "kill -n 10 tarea", "nice -n 10 tarea"], "correcta": 3, "explicacion": "nice ejecuta un programa con un ajuste de niceness. Para cambiar el de un proceso existente se usa renice."},
        {"id": "aso-preparacion-examen-daypo-138", "pregunta": "Al centralizar escritorios y aplicaciones en un host de sesión, ¿qué recurso del servidor puede volverse un cuello de botella?", "respuestas": ["El número de registros inversos de impresoras", "CPU y RAM compartidas por las sesiones concurrentes", "La cantidad de particiones MBR de cada cliente", "El color de los fondos de escritorio del cliente"], "correcta": 1, "explicacion": "Los programas se ejecutan en el host, por lo que la concurrencia aumenta sus necesidades de cómputo y memoria."},
        {"id": "aso-preparacion-examen-daypo-139", "pregunta": "Antes de promover un nuevo controlador en un dominio existente, ¿qué combinación necesita el asistente?", "respuestas": ["Deshabilitar todos los DNS y usar una cuenta invitada", "Crear otro bosque con el mismo nombre", "DNS capaz de localizar el dominio y credenciales con permisos de promoción", "Activar un servicio VNC en cada cliente"], "correcta": 2, "explicacion": "El equipo debe localizar los servicios de AD a través de DNS y el operador necesita los permisos correspondientes."},
        {"id": "aso-preparacion-examen-daypo-140", "pregunta": "CUPS ya publica colas para los usuarios de la red. ¿Qué opción de cupsctl habilita específicamente la gestión desde otro equipo autorizado?", "respuestas": ["--share-printers", "--debug-logging", "--no-remote-admin", "--remote-admin"], "correcta": 3, "explicacion": "Compartir colas y permitir su gestión remota son ajustes diferentes. --remote-admin habilita la gestión remota."},
        {"id": "aso-preparacion-examen-daypo-141", "pregunta": "En la configuración habitual WPA2 con CCMP, ¿qué algoritmo de cifrado se utiliza?", "respuestas": ["RSA", "3DES", "AES", "MD5"], "correcta": 2, "explicacion": "CCMP utiliza AES para proteger los datos de la red inalámbrica."},
        {"id": "aso-preparacion-examen-daypo-142", "pregunta": "¿Qué archivo puede abrir un usuario para iniciar una RemoteApp preconfigurada desde su cliente de Escritorio remoto?", "respuestas": ["Un archivo .rdp", "Un archivo .ldif", "Un archivo /etc/exports", "Un archivo de imagen .iso"], "correcta": 0, "explicacion": "Un archivo RDP guarda parámetros de la conexión y puede identificar la aplicación remota publicada."},
        {"id": "aso-preparacion-examen-daypo-143", "pregunta": "En Linux, ¿qué componente del servidor atiende peticiones del protocolo NFS y se suele activar mediante rpc.nfsd?", "respuestas": ["nfsd", "cupsd", "smbd", "sshd"], "correcta": 0, "explicacion": "nfsd atiende las operaciones NFS. rpc.nfsd configura la parte del servidor que ejecuta esas operaciones."},
        {"id": "aso-preparacion-examen-daypo-144", "pregunta": "¿Qué prefijo de comentario funciona de forma habitual en Bash pero no sirve como instrucción de comentario en Batch?", "respuestas": ["ECHO", "CALL", "#", "REM"], "correcta": 2, "explicacion": "En Bash, # inicia un comentario en los contextos que lo permiten. En Batch se utiliza REM para comentar."},
        {"id": "aso-preparacion-examen-daypo-145", "pregunta": "En un sistema Linux normal, ¿en qué árbol se guarda la configuración general que comparten los servicios?", "respuestas": ["/home", "/tmp", "/etc", "/dev"], "correcta": 2, "explicacion": "/etc reúne la configuración del sistema. Los perfiles de cada usuario suelen guardar sus preferencias en su directorio personal."},
        {"id": "aso-preparacion-examen-daypo-146", "pregunta": "¿Para qué usarías una unidad organizativa de Active Directory en un dominio con aulas y administración?", "respuestas": ["Agrupar objetos y aplicar directivas a las ramas correspondientes", "Dar un puerto TCP distinto a cada equipo", "Asignar direcciones IP a través de DNS", "Crear un bosque independiente por usuario"], "correcta": 0, "explicacion": "Una OU organiza objetos de un dominio y facilita aplicar directivas o delegar su gestión."},
        {"id": "aso-preparacion-examen-daypo-147", "pregunta": "Un cliente LDAP debe presentar las credenciales de una identidad. ¿Qué operación se usa para autenticarse?", "respuestas": ["Search", "Compare", "ModifyDN", "Bind"], "correcta": 3, "explicacion": "Bind establece la identidad de la sesión LDAP. Un simple bind debe protegerse en tránsito cuando usa contraseñas."},
        {"id": "aso-preparacion-examen-daypo-148", "pregunta": "¿Qué orden muestra archivos de unidades de systemd y su estado de habilitación, incluidas las que todavía no se han cargado?", "respuestas": ["systemctl list-units --state=running", "systemctl list-unit-files", "systemctl get-default", "systemctl status"], "correcta": 1, "explicacion": "get-default muestra el objetivo seleccionado. list-unit-files enumera los archivos de unidad con su estado."},
        {"id": "aso-preparacion-examen-daypo-149", "pregunta": "Un alumno desconecta una sesión RDS y regresa más tarde. ¿Qué rol le ayuda a llegar al host en el que quedó abierta?", "respuestas": ["Servidor de licencias", "Agente de conexión a Escritorio remoto", "Puerta de enlace SMTP", "Servidor WINS"], "correcta": 1, "explicacion": "El agente de conexión conoce el reparto de sesiones y puede dirigir al usuario al host que conserva su sesión."},
        {"id": "aso-preparacion-examen-daypo-150", "pregunta": "¿Qué administra una colección de sesiones en una implantación RDS?", "respuestas": ["Un conjunto de hosts de sesión y los escritorios o aplicaciones que se publican desde ellos", "Los permisos de cada zona DNS externa", "Los discos físicos de todos los clientes", "Los límites de particiones GPT del servidor"], "correcta": 0, "explicacion": "Las colecciones agrupan recursos de sesión para publicarlos y administrarlos de forma coherente."},
        {"id": "aso-preparacion-examen-daypo-151", "pregunta": "En un despliegue RDS con dominio, ¿qué servicio integrado suministra identidades y grupos para controlar el acceso?", "respuestas": ["Active Directory Domain Services", "CUPS", "Windows Update Catalog", "La partición ESP"], "correcta": 0, "explicacion": "En un entorno de dominio, RDS aprovecha las identidades y grupos de Active Directory para asignar el acceso."},
        {"id": "aso-preparacion-examen-daypo-152", "pregunta": "¿Qué rol tendrías que instalar en un servidor RDS que añadiste para ejecutar más sesiones de usuarios?", "respuestas": ["Acceso web de Escritorio remoto", "Servidor de licencias", "Host de sesión de Escritorio remoto", "Agente de conexión"], "correcta": 2, "explicacion": "El host de sesión aporta CPU y memoria para ejecutar escritorios y aplicaciones. El agente de conexión coordina cómo se reparten las conexiones."},
        {"id": "aso-preparacion-examen-daypo-153", "pregunta": "¿Qué orden edita la tabla de trabajos periódicos del usuario en Linux?", "respuestas": ["find /etc/cron.d", "crontab -l", "crontab -e", "systemctl status cron"], "correcta": 2, "explicacion": "crontab -e abre la tabla del usuario para editarla. -l solo muestra su contenido."},
        {"id": "aso-preparacion-examen-daypo-154", "pregunta": "¿Qué dificultad aparece al compartir datos entre equipos con sistemas operativos distintos?", "respuestas": ["Acordar protocolos compatibles y aplicar permisos coherentes", "Garantizar que todos usan el mismo fondo de pantalla", "Hacer coincidir el color de los cables con cada cuenta", "Evitar que los nombres de archivos contengan vocales"], "correcta": 0, "explicacion": "En entornos heterogéneos importa la interoperabilidad de protocolos, formatos, identidades y permisos."}
      ]
    },
    {"id": "aso-administracion-asir-daypo", "asignaturaId": "aso", "titulo": "Administración de Sistemas Operativos · JayCee", "descripcion": "174 preguntas reformuladas a partir de los temas del banco de Daypo, con corrección y explicación al fallar.", "actualizado": "23/12/2026", "fuente": {"nombre": "Daypo de JayCee", "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html"},
      "preguntas": [
        {"id": "aso-administracion-asir-daypo-001", "pregunta": "En un Linux típico, ¿qué directorio inicial se asigna a la cuenta root?", "respuestas": ["/root", "/home/root", "/usr/root", "/etc/root"], "correcta": 0, "explicacion": "La ruta predeterminada de la cuenta root es /root. Las cuentas normales suelen tener su directorio personal bajo /home."},
        {"id": "aso-administracion-asir-daypo-002", "pregunta": "Una auditoría ejecuta «printf '%s\\n' \"$usuario\" >> altas.txt». ¿Cómo queda el fichero si ya tenía datos?", "respuestas": ["Se trunca el fichero antes de escribir", "Se conservan los datos y se añade la salida al final", "La salida se redirige únicamente si falla la orden", "Se lee el fichero como entrada estándar"], "correcta": 1, "explicacion": "En Bash, >> abre el fichero para añadir datos al final. Si no existe, lo crea."},
        {"id": "aso-administracion-asir-daypo-003", "pregunta": "En un Linux convencional, ¿qué ruta contiene muchos ejecutables de uso general instalados por la distribución?", "respuestas": ["/usr/share", "/usr/bin", "/var/log", "/etc"], "correcta": 1, "explicacion": "/usr/bin contiene programas ejecutables de uso general. /usr/share contiene datos compartidos independientes de la arquitectura."},
        {"id": "aso-administracion-asir-daypo-004", "pregunta": "En una sesión Linux con la configuración XDG habitual, ¿qué combinación distingue caché, configuración y ejecutables personales?", "respuestas": ["~/.cache, ~/.config y ~/.local/bin", "/var/log, /etc y /bin", "/tmp, /usr/share y /boot", "~/.config, /etc y /usr/bin"], "correcta": 0, "explicacion": "Estas ubicaciones son habituales para caché, configuración y ejecutables personales. Su existencia depende de las aplicaciones y de la configuración."},
        {"id": "aso-administracion-asir-daypo-005", "pregunta": "En Linux, ¿qué orden enumera las entradas visibles de /srv sin mostrar el contenido de cada fichero?", "respuestas": ["ls /srv", "cat /srv", "pwd /srv", "ps /srv"], "correcta": 0, "explicacion": "ls enumera entradas del directorio. cat lee ficheros y pwd muestra el directorio de trabajo."},
        {"id": "aso-administracion-asir-daypo-006", "pregunta": "¿Qué servicio permite a un administrador aprobar centralmente actualizaciones de Microsoft para varios equipos Windows?", "respuestas": ["RRAS", "AD CS", "WDS", "WSUS"], "correcta": 3, "explicacion": "Windows Server Update Services centraliza la aprobación y distribución de actualizaciones para los clientes gestionados."},
        {"id": "aso-administracion-asir-daypo-007", "pregunta": "Para quedarte con las líneas de inventario.txt que contengan la palabra REPARAR, ¿qué comando usarías?", "respuestas": ["grep", "cut", "sort", "tail"], "correcta": 0, "explicacion": "grep imprime las líneas que corresponden al patrón. Se puede usar -E con expresiones regulares extendidas."},
        {"id": "aso-administracion-asir-daypo-008", "pregunta": "Una aplicación ofrece una API REST vía navegador. ¿Qué familia de protocolos se usa habitualmente para acceder a ella?", "respuestas": ["FTP y TFTP", "IPP y LPD", "HTTP y HTTPS", "LDAP y LDAPS"], "correcta": 2, "explicacion": "Las APIs web se sirven normalmente mediante HTTP. HTTPS protege ese mismo intercambio con TLS."},
        {"id": "aso-administracion-asir-daypo-009", "pregunta": "¿Qué hace falta para que una granja siga sirviendo peticiones si uno de sus nodos falla?", "respuestas": ["Asignar nombres idénticos sin configurar la red", "Eliminar las comprobaciones de disponibilidad", "Otro nodo capaz de asumir el servicio y un mecanismo de conmutación", "Instalar el mismo editor de texto en cada equipo"], "correcta": 2, "explicacion": "La continuidad depende de disponer de otro nodo operativo y poder redirigir las peticiones. El número de servidores depende del diseño."},
        {"id": "aso-administracion-asir-daypo-010", "pregunta": "Si una impresora recibe trabajos por ipp:// y la URL omite el puerto, ¿a qué puerto TCP intenta conectarse el cliente?", "respuestas": ["3389", "515", "445", "631"], "correcta": 3, "explicacion": "El puerto IPP habitual es 631. LPD usa tradicionalmente el 515 y SMB directo, el 445."},
        {"id": "aso-administracion-asir-daypo-011", "pregunta": "¿Qué puerto TCP corresponde al servidor de impresión tradicional LPD?", "respuestas": ["445", "631", "515", "9100"], "correcta": 2, "explicacion": "El servidor LPD escucha habitualmente en TCP 515. IPP utiliza por defecto el 631."},
        {"id": "aso-administracion-asir-daypo-012", "pregunta": "¿Qué puerto TCP utiliza habitualmente SMB directo para acceder a una carpeta compartida en Windows?", "respuestas": ["139", "2049", "3389", "445"], "correcta": 3, "explicacion": "SMB directo utiliza TCP 445. El 139 corresponde a NetBIOS Session Service en configuraciones antiguas."},
        {"id": "aso-administracion-asir-daypo-013", "pregunta": "Un archivo principal .bat llama a respaldo.bat y debe seguir ejecutando las líneas siguientes cuando finalice. ¿Qué instrucción emplearías?", "respuestas": ["CALL respaldo.bat", "ECHO respaldo.bat", "GOTO respaldo.bat", "REM respaldo.bat"], "correcta": 0, "explicacion": "CALL ejecuta otro archivo por lotes y devuelve el control al invocador."},
        {"id": "aso-administracion-asir-daypo-014", "pregunta": "¿Qué cmdlet leería la respuesta de una persona para asignarla a una variable de PowerShell?", "respuestas": ["Get-Host", "Get-Content", "Read-Host", "Write-Host"], "correcta": 2, "explicacion": "Read-Host lee la entrada interactiva. Get-Host describe el anfitrión de la sesión."},
        {"id": "aso-administracion-asir-daypo-015", "pregunta": "Un proceso tiene varias secuencias de ejecución que pueden recibir tiempo de CPU de forma independiente. ¿Cómo se llama cada una?", "respuestas": ["Grupo de volúmenes", "Descriptor de archivo", "Hilo", "Tubería"], "correcta": 2, "explicacion": "El hilo es una unidad planificable de ejecución. Los hilos de un proceso normalmente comparten parte de sus recursos."},
        {"id": "aso-administracion-asir-daypo-016", "pregunta": "¿Qué utilidad de OpenSSH genera un par de claves local para autenticación?", "respuestas": ["ssh-agent", "ssh-add", "ssh-keygen", "ssh-keyscan"], "correcta": 2, "explicacion": "ssh-keygen genera pares de claves. ssh-add carga una clave existente en el agente."},
        {"id": "aso-administracion-asir-daypo-017", "pregunta": "En Windows, ¿cuántas particiones admite normalmente un disco con la tabla GPT estándar de ese sistema?", "respuestas": ["16", "64", "4", "128"], "correcta": 3, "explicacion": "Windows admite 128 particiones en un disco GPT sin recurrir a particiones extendidas."},
        {"id": "aso-administracion-asir-daypo-018", "pregunta": "Una tabla MBR clásica tiene cuatro entradas. Si ninguna se usa para una partición extendida, ¿cuántas primarias admite?", "respuestas": ["128", "16", "4", "3"], "correcta": 2, "explicacion": "Cada entrada MBR puede describir una primaria o la extendida. Con las cuatro destinadas a primarias, el máximo es cuatro."},
        {"id": "aso-administracion-asir-daypo-019", "pregunta": "¿Qué opción de cp copiaría recursivamente un directorio y los archivos que contiene?", "respuestas": ["-r", "-v", "-i", "-n"], "correcta": 0, "explicacion": "La opción -r desciende por todo el árbol de directorios. Las otras opciones cambian la interacción o el nivel de salida."},
        {"id": "aso-administracion-asir-daypo-020", "pregunta": "Si te conectas a Windows directamente por RDP y se mantiene el puerto por defecto, ¿cuál utiliza el servicio?", "respuestas": ["3389", "443", "631", "445"], "correcta": 0, "explicacion": "RDP usa por defecto el puerto 3389 para conexiones directas. RD Gateway atiende a los clientes mediante HTTPS."},
        {"id": "aso-administracion-asir-daypo-021", "pregunta": "¿Qué cmdlet de PowerShell puede terminar un proceso identificado por su PID?", "respuestas": ["Stop-Process -Id 1234", "Start-Process -Id 1234", "Get-Process -Id 1234", "Get-Service -Id 1234"], "correcta": 0, "explicacion": "Stop-Process detiene un proceso. Get-Process solo consulta sus datos."},
        {"id": "aso-administracion-asir-daypo-022", "pregunta": "Una organización administra varios dominios y árboles que comparten esquema y catálogo global. ¿Qué forman?", "respuestas": ["Una unidad organizativa", "Un bosque de Active Directory", "Un registro de servicio", "Un grupo local"], "correcta": 1, "explicacion": "El bosque agrupa dominios y árboles que comparten elementos comunes como el esquema y el catálogo global."},
        {"id": "aso-administracion-asir-daypo-023", "pregunta": "Una empleada se conecta al mismo servicio de Windows Server desde varios dispositivos. ¿Qué licencia de acceso se asigna a la persona?", "respuestas": ["Una ACL de archivos", "CAL de usuario", "CAL de dispositivo", "ML de dispositivo"], "correcta": 1, "explicacion": "La CAL de usuario cubre a la persona que accede, mientras que la CAL de dispositivo se vincula al equipo."},
        {"id": "aso-administracion-asir-daypo-024", "pregunta": "Tienes una CAL de acceso asignada a una persona que alterna entre un equipo del despacho y un portátil. ¿Qué tipo es?", "respuestas": ["CAL de usuario", "ML de dispositivo", "Licencia de impresora de red", "CAL de dispositivo"], "correcta": 0, "explicacion": "La CAL de usuario se vincula a la persona y contempla el acceso desde sus distintos dispositivos."},
        {"id": "aso-administracion-asir-daypo-025", "pregunta": "¿Qué pareja agrupa familias de criptografía de clave pública?", "respuestas": ["AES y 3DES", "ChaCha20 y AES", "RSA y criptografía de curva elíptica", "SHA-256 y SHA-512"], "correcta": 2, "explicacion": "RSA y los esquemas de curva elíptica usan claves públicas y privadas. AES y ChaCha20 son simétricos."},
        {"id": "aso-administracion-asir-daypo-026", "pregunta": "Con LBA de 64 bits, ¿por qué la capacidad teórica direccionable en GPT depende del tamaño de cada sector?", "respuestas": ["Porque el límite depende solo del número de particiones", "Porque GPT siempre usa un límite fijo de 2 TiB", "Porque los LBA cuentan sectores y el total en bytes se obtiene multiplicando por su tamaño", "Porque el firmware convierte cada sector en un solo byte"], "correcta": 2, "explicacion": "La capacidad en bytes se deriva de cuántos sectores se pueden direccionar y del tamaño de estos. Los límites prácticos son menores y dependen de la plataforma."},
        {"id": "aso-administracion-asir-daypo-027", "pregunta": "¿Qué almacén utiliza el gestor de arranque de Windows para leer entradas y parámetros de arranque?", "respuestas": ["pagefile.sys", "hosts", "BCD", "SAM"], "correcta": 2, "explicacion": "Boot Configuration Data almacena las entradas y parámetros de inicio usados por Windows."},
        {"id": "aso-administracion-asir-daypo-028", "pregunta": "En un PC UEFI con Windows instalado en un disco GPT, ¿qué sistema de archivos se emplea habitualmente en la partición EFI?", "respuestas": ["FAT32", "NTFS", "ext4", "ReFS"], "correcta": 0, "explicacion": "Windows prepara la ESP con FAT32 en discos GPT compatibles. UEFI puede leer esa partición para localizar las aplicaciones de arranque."},
        {"id": "aso-administracion-asir-daypo-029", "pregunta": "¿Qué distingue el transporte de una sesión SSH del de una sesión Telnet tradicional?", "respuestas": ["SSH transmite la contraseña inicialmente como texto plano", "SSH protege la comunicación con cifrado", "Telnet cifra obligatoriamente todo lo que viaja entre ambos equipos", "Los dos usan por defecto el mismo puerto y cifrado"], "correcta": 1, "explicacion": "SSH protege la confidencialidad de la sesión. Telnet tradicional transmite los datos en claro."},
        {"id": "aso-administracion-asir-daypo-030", "pregunta": "Las entradas LDAP se organizan por nombres distinguidos con componentes padre e hijo. ¿Qué forma tiene esta estructura?", "respuestas": ["Tabla de particiones", "Cola FIFO", "Canal de salida de impresión", "Árbol de información de directorio"], "correcta": 3, "explicacion": "El árbol de directorio (DIT) representa la jerarquía. Los DN indican la posición de cada entrada."},
        {"id": "aso-administracion-asir-daypo-031", "pregunta": "¿Qué modalidad de CAL es la adecuada para un técnico que accede con su cuenta a Windows Server desde varios puestos?", "respuestas": ["Una licencia de la pantalla del cliente", "CAL de dispositivo asignada a un solo puesto", "CAL de usuario", "Una ACL NTFS en el portátil"], "correcta": 2, "explicacion": "La CAL de usuario se asigna a una persona y cubre el acceso desde distintos dispositivos según los términos de la licencia."},
        {"id": "aso-administracion-asir-daypo-032", "pregunta": "¿Qué utilidad de Linux comprueba la coherencia de un sistema de archivos compatible y puede invocar su reparador?", "respuestas": ["findmnt", "tar", "lsblk", "fsck"], "correcta": 3, "explicacion": "fsck selecciona la herramienta de comprobación apropiada para el formato. Las reparaciones suelen hacerse con el volumen desmontado."},
        {"id": "aso-administracion-asir-daypo-033", "pregunta": "Un administrador parte de una IP y quiere encontrar su nombre DNS. ¿Qué tipo de registro consulta en la zona inversa?", "respuestas": ["AAAA", "PTR", "MX", "A"], "correcta": 1, "explicacion": "El registro PTR vincula el nombre consultado en la zona inversa con un nombre de host. A y AAAA resuelven en sentido directo."},
        {"id": "aso-administracion-asir-daypo-034", "pregunta": "Entre ext4, FAT16, FAT32 y exFAT, ¿cuál incorpora un diario de cambios en su configuración habitual?", "respuestas": ["FAT16", "ext4", "exFAT", "FAT32"], "correcta": 1, "explicacion": "ext4 utiliza un diario que ayuda a restablecer la coherencia tras una interrupción."},
        {"id": "aso-administracion-asir-daypo-035", "pregunta": "¿Qué cmdlet devuelve objetos que representan los procesos activos de PowerShell?", "respuestas": ["Get-Service", "Get-Module", "Get-Job", "Get-Process"], "correcta": 3, "explicacion": "Get-Process enumera procesos. Get-Service muestra servicios y Get-Job las tareas administradas por la sesión."},
        {"id": "aso-administracion-asir-daypo-036", "pregunta": "En una implementación que ofrece el comando vncserver, ¿qué inicia normalmente este comando en Linux?", "respuestas": ["Un navegador web local únicamente", "Un servidor o una sesión de escritorio VNC accesible mediante un visor", "Un servidor de nombres inversos", "Un túnel FTP para descargar ficheros"], "correcta": 1, "explicacion": "vncserver inicia una sesión de escritorio remoto VNC, según la implementación instalada."},
        {"id": "aso-administracion-asir-daypo-037", "pregunta": "Un servidor repite consultas costosas para peticiones idénticas. ¿Qué técnica reduce trabajo reutilizando el resultado?", "respuestas": ["Caché de datos", "Rotar el fichero de logs en cada consulta", "Omitir respuestas de más de cierto tamaño", "Aumentar el número de consultas por petición"], "correcta": 0, "explicacion": "La caché reutiliza resultados guardados bajo reglas de validez y evita recalcularlos para cada solicitud."},
        {"id": "aso-administracion-asir-daypo-038", "pregunta": "Al configurar Tomcat en varios nodos, ¿qué capacidad ayuda a mantener una sesión web cuando cambia el nodo que responde?", "respuestas": ["Replicación de sesiones del clúster", "Ejecución de cron en el cliente", "Cambio del sistema de archivos del navegador", "Transferencia de zonas DNS"], "correcta": 0, "explicacion": "La replicación comparte el estado de sesión entre nodos cuando la aplicación y el clúster se configuran para ello."},
        {"id": "aso-administracion-asir-daypo-039", "pregunta": "En CUPS, ¿qué orden consulta información de impresoras y trabajos sin mandar un documento nuevo?", "respuestas": ["lpadmin", "lpr", "lpstat", "cancel"], "correcta": 2, "explicacion": "lpstat obtiene información sobre el estado de impresión. Con -o muestra trabajos en cola."},
        {"id": "aso-administracion-asir-daypo-040", "pregunta": "¿Qué protocolo moderno de impresión corresponde a un destino con URI ipp://?", "respuestas": ["SMB", "NFS", "LPD", "IPP"], "correcta": 3, "explicacion": "Internet Printing Protocol permite enviar y consultar trabajos de impresión. Su esquema habitual de URI es ipp."},
        {"id": "aso-administracion-asir-daypo-041", "pregunta": "¿Qué tipo de inventario mantiene un servicio de directorio en una red empresarial?", "respuestas": ["Únicamente bloques de discos particionados", "Exclusivamente rutas de red del router", "Solo paquetes de impresión de las últimas 24 horas", "Identidades, grupos, equipos y otros recursos, junto con sus atributos"], "correcta": 3, "explicacion": "Los directorios almacenan objetos e información estructurada para localizar recursos y gestionar identidades."},
        {"id": "aso-administracion-asir-daypo-042", "pregunta": "Un servidor DHCP tiene que atender clientes de una VLAN distinta. ¿Qué componente reenvía las solicitudes de difusión entre las redes?", "respuestas": ["Un servidor de nombres inversos", "Un agente de retransmisión DHCP", "Una cola de impresión CUPS", "Un catálogo global"], "correcta": 1, "explicacion": "Los routers normalmente no reenvían difusiones DHCP. Un relay en la red del cliente las envía al servidor DHCP."},
        {"id": "aso-administracion-asir-daypo-043", "pregunta": "En un servidor NFS Linux, ¿dónde defines qué directorios pueden montar los clientes y con qué opciones?", "respuestas": ["/etc/hosts", "/etc/group", "/etc/fstab", "/etc/exports"], "correcta": 3, "explicacion": "/etc/exports declara lo que publica el servidor. /etc/fstab describe qué sistemas de archivos monta el propio equipo."},
        {"id": "aso-administracion-asir-daypo-044", "pregunta": "¿Qué cmdlet del módulo ActiveDirectory crea un usuario nuevo en el dominio?", "respuestas": ["Set-ADUser", "Get-ADUser", "New-ADUser", "New-LocalUser"], "correcta": 2, "explicacion": "New-ADUser crea cuentas de dominio. New-LocalUser crea una cuenta local en la máquina."},
        {"id": "aso-administracion-asir-daypo-045", "pregunta": "¿Qué estructura PowerShell permite comprobar varios patrones o valores de un selector en bloques separados?", "respuestas": ["switch", "while", "foreach", "try"], "correcta": 0, "explicacion": "switch compara un valor con una serie de casos y ejecuta los bloques que coinciden según la configuración."},
        {"id": "aso-administracion-asir-daypo-046", "pregunta": "¿Qué papel tiene el agente de un servicio de directorio ante una consulta LDAP?", "respuestas": ["Configurar la tarjeta de red del cliente", "Crear tablas GPT en todos los equipos unidos", "Actuar siempre como servidor de impresión", "Procesar la solicitud del cliente y devolver los datos permitidos"], "correcta": 3, "explicacion": "El agente de directorio ofrece acceso a los datos y puede aplicar modificaciones autorizadas."},
        {"id": "aso-administracion-asir-daypo-047", "pregunta": "¿Qué describe una ACL aplicada a un objeto de un servidor?", "respuestas": ["Las actualizaciones que WSUS distribuyó ayer", "Los puertos TCP anunciados por DNS", "Qué identidades tienen permitidas o denegadas ciertas operaciones", "La letra de unidad de cada usuario"], "correcta": 2, "explicacion": "Una lista de control de acceso asocia identidades con acciones o permisos sobre el recurso."},
        {"id": "aso-administracion-asir-daypo-048", "pregunta": "Con varios servidores de archivos Windows, ¿qué servicio permite presentarlos bajo una única ruta lógica como \\\\centro.lan\\aulas?", "respuestas": ["RDS RemoteApp", "Espacios de nombres DFS", "DHCP Failover", "Active Directory Certificate Services"], "correcta": 1, "explicacion": "DFS Namespaces ofrece un árbol lógico de carpetas. Los destinos pueden estar en distintos servidores SMB."},
        {"id": "aso-administracion-asir-daypo-049", "pregunta": "¿Qué esquema debe encabezar una URL web cuando la aplicación quiere proteger el transporte con TLS?", "respuestas": ["ftp://", "http://", "https://", "ldap://"], "correcta": 2, "explicacion": "HTTPS es HTTP sobre un transporte protegido con TLS."},
        {"id": "aso-administracion-asir-daypo-050", "pregunta": "¿Qué sistema de Hadoop distribuye grandes archivos en bloques por varios nodos?", "respuestas": ["NTFS", "HDFS", "ReFS", "exFAT"], "correcta": 1, "explicacion": "HDFS significa Hadoop Distributed File System y reparte datos entre los nodos de almacenamiento."},
        {"id": "aso-administracion-asir-daypo-051", "pregunta": "¿Qué cliente de Windows Package Manager ejecuta órdenes como search, install y upgrade?", "respuestas": ["esxcli", "robocopy", "diskpart", "winget"], "correcta": 3, "explicacion": "winget administra paquetes de Windows mediante orígenes y manifiestos de aplicaciones."},
        {"id": "aso-administracion-asir-daypo-052", "pregunta": "¿Dónde se instalan normalmente las aplicaciones .efi que el firmware necesita para iniciar el gestor de arranque?", "respuestas": ["En la tabla ARP", "En el directorio de spool de impresoras", "En la partición de intercambio Linux", "En la partición de sistema EFI"], "correcta": 3, "explicacion": "La ESP almacena ejecutables EFI accesibles al firmware, incluidos gestores de arranque."},
        {"id": "aso-administracion-asir-daypo-053", "pregunta": "Tras configurar un menú con dos instalaciones de Windows, ¿dónde quedan los datos de las entradas disponibles?", "respuestas": ["pagefile.sys", "BCD", "hosts", "SAM"], "correcta": 1, "explicacion": "Boot Configuration Data almacena las entradas y parámetros de inicio usados por Windows."},
        {"id": "aso-administracion-asir-daypo-054", "pregunta": "¿Qué recurso de Active Directory facilita buscar un objeto sin saber de antemano en qué dominio del bosque está?", "respuestas": ["Servidor de impresión", "Maestro RID", "Registro de inicio BCD", "Catálogo global"], "correcta": 3, "explicacion": "El catálogo global incluye un subconjunto de atributos para objetos de todos los dominios del bosque."},
        {"id": "aso-administracion-asir-daypo-055", "pregunta": "¿Qué sistema de archivos de Windows Server está orientado a resiliencia y comprobaciones de integridad?", "respuestas": ["FAT16", "FAT32", "ISO 9660", "ReFS"], "correcta": 3, "explicacion": "Resilient File System incorpora mecanismos para detectar corrupción y puede aprovechar almacenamiento resiliente para reparar datos."},
        {"id": "aso-administracion-asir-daypo-056", "pregunta": "¿Qué orden lanza un proceso con un valor de niceness aumentado para ceder prioridad relativa de CPU?", "respuestas": ["nice -n 10 tarea", "kill -n 10 tarea", "pstree -n 10 tarea", "top -n 10 tarea"], "correcta": 0, "explicacion": "nice ejecuta un programa con un ajuste de niceness. Para cambiar el de un proceso existente se usa renice."},
        {"id": "aso-administracion-asir-daypo-057", "pregunta": "Al centralizar escritorios y aplicaciones en un host de sesión, ¿qué recurso del servidor puede volverse un cuello de botella?", "respuestas": ["El color de los fondos de escritorio del cliente", "El número de registros inversos de impresoras", "CPU y RAM compartidas por las sesiones concurrentes", "La cantidad de particiones MBR de cada cliente"], "correcta": 2, "explicacion": "Los programas se ejecutan en el host, por lo que la concurrencia aumenta sus necesidades de cómputo y memoria."},
        {"id": "aso-administracion-asir-daypo-058", "pregunta": "En la configuración habitual WPA2 con CCMP, ¿qué algoritmo de cifrado se utiliza?", "respuestas": ["AES", "RSA", "3DES", "MD5"], "correcta": 0, "explicacion": "CCMP utiliza AES para proteger los datos de la red inalámbrica."},
        {"id": "aso-administracion-asir-daypo-059", "pregunta": "En Linux, ¿qué componente del servidor atiende peticiones del protocolo NFS y se suele activar mediante rpc.nfsd?", "respuestas": ["nfsd", "smbd", "sshd", "cupsd"], "correcta": 0, "explicacion": "nfsd atiende las operaciones NFS. rpc.nfsd configura la parte del servidor que ejecuta esas operaciones."},
        {"id": "aso-administracion-asir-daypo-060", "pregunta": "¿Qué prefijo de comentario funciona de forma habitual en Bash pero no sirve como instrucción de comentario en Batch?", "respuestas": ["ECHO", "#", "REM", "CALL"], "correcta": 1, "explicacion": "En Bash, # inicia un comentario en los contextos que lo permiten. En Batch se utiliza REM para comentar."},
        {"id": "aso-administracion-asir-daypo-061", "pregunta": "En un sistema Linux normal, ¿en qué árbol se guarda la configuración general que comparten los servicios?", "respuestas": ["/dev", "/tmp", "/home", "/etc"], "correcta": 3, "explicacion": "/etc reúne la configuración del sistema. Los perfiles de cada usuario suelen guardar sus preferencias en su directorio personal."},
        {"id": "aso-administracion-asir-daypo-062", "pregunta": "¿Qué orden muestra archivos de unidades de systemd y su estado de habilitación, incluidas las que todavía no se han cargado?", "respuestas": ["systemctl list-units --state=running", "systemctl status", "systemctl list-unit-files", "systemctl get-default"], "correcta": 2, "explicacion": "get-default muestra el objetivo seleccionado. list-unit-files enumera los archivos de unidad con su estado."},
        {"id": "aso-administracion-asir-daypo-063", "pregunta": "¿Qué administra una colección de sesiones en una implantación RDS?", "respuestas": ["Los límites de particiones GPT del servidor", "Un conjunto de hosts de sesión y los escritorios o aplicaciones que se publican desde ellos", "Los permisos de cada zona DNS externa", "Los discos físicos de todos los clientes"], "correcta": 1, "explicacion": "Las colecciones agrupan recursos de sesión para publicarlos y administrarlos de forma coherente."},
        {"id": "aso-administracion-asir-daypo-064", "pregunta": "En un despliegue RDS con dominio, ¿qué servicio integrado suministra identidades y grupos para controlar el acceso?", "respuestas": ["Windows Update Catalog", "Active Directory Domain Services", "CUPS", "La partición ESP"], "correcta": 1, "explicacion": "En un entorno de dominio, RDS aprovecha las identidades y grupos de Active Directory para asignar el acceso."},
        {"id": "aso-administracion-asir-daypo-065", "pregunta": "¿Qué dificultad aparece al compartir datos entre equipos con sistemas operativos distintos?", "respuestas": ["Acordar protocolos compatibles y aplicar permisos coherentes", "Garantizar que todos usan el mismo fondo de pantalla", "Evitar que los nombres de archivos contengan vocales", "Hacer coincidir el color de los cables con cada cuenta"], "correcta": 0, "explicacion": "En entornos heterogéneos importa la interoperabilidad de protocolos, formatos, identidades y permisos."},
        {"id": "aso-administracion-asir-daypo-066", "pregunta": "¿Qué familia de protocolos protege el tráfico en la capa IP y se usa en muchas VPN de red a red?", "respuestas": ["IPsec", "DNS", "SFTP", "HTTP"], "correcta": 0, "explicacion": "IPsec protege paquetes IP. Con ESP puede proporcionar cifrado y autenticación según la configuración."},
        {"id": "aso-administracion-asir-daypo-067", "pregunta": "¿Qué formato elegirías para un medio extraíble que necesita archivos mayores de 4 GiB y compatibilidad en equipos actuales Windows y Mac?", "respuestas": ["ext2", "FAT16", "exFAT", "FAT32"], "correcta": 2, "explicacion": "exFAT admite archivos grandes y está ampliamente soportado para medios extraíbles. FAT32 limita cada archivo a menos de 4 GiB."},
        {"id": "aso-administracion-asir-daypo-068", "pregunta": "En un Linux clásico que utiliza SysV init, ¿qué orden de administración cambia al nivel monousuario?", "respuestas": ["init 1", "init 0", "init 6", "init 3"], "correcta": 0, "explicacion": "En el esquema clásico el nivel 1 es monousuario. El 0 apaga y el 6 reinicia."},
        {"id": "aso-administracion-asir-daypo-069", "pregunta": "Para intercambiar en texto las entradas de un directorio LDAP, ¿qué formato emplearías?", "respuestas": ["FAT32", "BCD", "LDIF", "GPT"], "correcta": 2, "explicacion": "LDIF representa entradas y cambios de directorio en un formato textual que pueden importar herramientas LDAP."},
        {"id": "aso-administracion-asir-daypo-070", "pregunta": "Un proceso recibe «kill -9 1234». ¿Qué acción corresponde a esa señal?", "respuestas": ["El kernel termina el proceso sin permitirle ejecutar un manejador de esa señal", "El proceso recibe una solicitud de cierre que siempre puede ignorar", "El kernel inicia otra instancia con el mismo PID", "El kernel suspende el proceso para reanudarlo después"], "correcta": 0, "explicacion": "La señal 9 es SIGKILL. A diferencia de SIGTERM, el proceso no puede capturarla ni ignorarla."},
        {"id": "aso-administracion-asir-daypo-071", "pregunta": "¿Para qué usarías una unidad organizativa de Active Directory en un dominio con aulas y administración?", "respuestas": ["Asignar direcciones IP a través de DNS", "Agrupar objetos y aplicar directivas a las ramas correspondientes", "Dar un puerto TCP distinto a cada equipo", "Crear un bosque independiente por usuario"], "correcta": 1, "explicacion": "Una OU organiza objetos de un dominio y facilita aplicar directivas o delegar su gestión."},
        {"id": "aso-administracion-asir-daypo-072", "pregunta": "Una aplicación Linux abre ficheros de un volumen ext4 y de un montaje NFS con la misma interfaz. ¿Qué capa del kernel lo permite?", "respuestas": ["UEFI", "VFS", "BCD", "GPT"], "correcta": 1, "explicacion": "Virtual File System presenta operaciones comunes a las aplicaciones y las traduce a la implementación correspondiente."},
        {"id": "aso-administracion-asir-daypo-073", "pregunta": "Desde cmd.exe sin abrir PowerShell, ¿qué orden integrada lista los procesos en ejecución de Windows?", "respuestas": ["taskkill", "ipconfig", "tasklist", "net use"], "correcta": 2, "explicacion": "tasklist enumera procesos. Su equivalente habitual en PowerShell es Get-Process."},
        {"id": "aso-administracion-asir-daypo-074", "pregunta": "¿Qué capacidad justifica elegir NTFS en lugar de FAT32 para un volumen Windows usado por cuentas diferentes?", "respuestas": ["La obligación de dividir cada archivo en bloques de menos de 4 GiB", "Permisos granulares por archivo y carpeta mediante ACL", "Usar nombres de archivo de solo ocho caracteres", "Hacer que el firmware UEFI pueda leer cualquier archivo NTFS sin controladores"], "correcta": 1, "explicacion": "NTFS admite ACL sobre archivos y carpetas. FAT32 carece de ese modelo de permisos."},
        {"id": "aso-administracion-asir-daypo-075", "pregunta": "Una aplicación debe consultar cuentas y grupos en un directorio. ¿Qué protocolo sirve para esas consultas?", "respuestas": ["LDAP", "NFS", "RDP", "IPP"], "correcta": 0, "explicacion": "LDAP permite consultar y modificar servicios de directorio mediante operaciones estandarizadas."},
        {"id": "aso-administracion-asir-daypo-076", "pregunta": "Antes de promover un nuevo controlador en un dominio existente, ¿qué combinación necesita el asistente?", "respuestas": ["DNS capaz de localizar el dominio y credenciales con permisos de promoción", "Activar un servicio VNC en cada cliente", "Crear otro bosque con el mismo nombre", "Deshabilitar todos los DNS y usar una cuenta invitada"], "correcta": 0, "explicacion": "El equipo debe localizar los servicios de AD a través de DNS y el operador necesita los permisos correspondientes."},
        {"id": "aso-administracion-asir-daypo-077", "pregunta": "¿Qué permitía WMIC en Windows al consultar una clase como Win32_OperatingSystem?", "respuestas": ["Abrir un directorio LDAP como administrador", "Configurar las colas IPP de un Linux remoto", "Obtener datos de administración del sistema mediante WMI", "Editar particiones EFI en cualquier sistema"], "correcta": 2, "explicacion": "WMIC era una interfaz de línea de comandos para WMI. En sistemas actuales PowerShell ofrece cmdlets CIM."},
        {"id": "aso-administracion-asir-daypo-078", "pregunta": "¿Qué orden GNU ps selecciona todos los procesos y pide explícitamente ordenarlos por PID ascendente?", "respuestas": ["ps -p 1 --sort=pid", "ps -e --sort=pid", "ps -e --sort=-pid", "ps --pid 1"], "correcta": 1, "explicacion": "En GNU ps, -e selecciona todos y --sort=pid explicita el criterio ascendente. El prefijo menos invierte ese orden."},
        {"id": "aso-administracion-asir-daypo-079", "pregunta": "Después de editar la configuración, ¿cómo solicitas un reinicio de cups.service en una máquina gestionada por systemd?", "respuestas": ["systemctl suspend cups.service", "systemctl restart cups.service", "systemctl status cups.service", "systemctl daemon-reload"], "correcta": 1, "explicacion": "restart detiene e inicia esa unidad. daemon-reload relee archivos de unidades y no reinicia CUPS por sí solo."},
        {"id": "aso-administracion-asir-daypo-080", "pregunta": "¿Qué comando habilita cron.service para futuros arranques sin pedir que se inicie en este instante?", "respuestas": ["systemctl start cron.service", "systemctl status cron.service", "systemctl disable cron.service", "systemctl enable cron.service"], "correcta": 3, "explicacion": "enable configura los vínculos de arranque. Para iniciar ahora también, se puede usar --now."},
        {"id": "aso-administracion-asir-daypo-081", "pregunta": "¿Qué controla el nivel funcional del bosque en Active Directory?", "respuestas": ["Las máscaras de subred del dominio", "La versión de Windows permitida en cada ordenador cliente", "Las contraseñas de todas las cuentas locales", "Las características del bosque y las versiones compatibles de los controladores de dominio"], "correcta": 3, "explicacion": "El nivel funcional determina las características disponibles y qué versiones de Windows Server pueden actuar como controladores."},
        {"id": "aso-administracion-asir-daypo-082", "pregunta": "¿Qué interfaz de terminal interactiva se usa para navegar por las unidades de systemd y administrarlas?", "respuestas": ["ShellCheck", "crontab", "pstree", "chkservice"], "correcta": 3, "explicacion": "chkservice ofrece una interfaz de terminal para consultar y gestionar unidades. systemctl es la herramienta directa de línea de comandos."},
        {"id": "aso-administracion-asir-daypo-083", "pregunta": "¿Qué dos tecnologías de firmware se suelen distinguir al configurar el arranque en un PC?", "respuestas": ["BCD y GRUB", "GPT y NTFS", "BIOS heredada y UEFI", "PXE y FAT32"], "correcta": 2, "explicacion": "BIOS heredada y UEFI son interfaces de firmware. MBR y GPT, en cambio, son esquemas de particiones."},
        {"id": "aso-administracion-asir-daypo-084", "pregunta": "¿Qué ajuste de cupsctl habilita específicamente la administración remota de CUPS?", "respuestas": ["--remote-admin", "--share-printers", "--no-remote-admin", "--debug-logging"], "correcta": 0, "explicacion": "Con --remote-admin se habilita la administración remota. La opción con el prefijo --no- la deshabilita."},
        {"id": "aso-administracion-asir-daypo-085", "pregunta": "¿Qué describe un dominio de AD DS respecto a cuentas y equipos de una organización?", "respuestas": ["Un conjunto de puertos físicos de un conmutador", "Una agrupación lógica con su propio ámbito de directorio y administración", "Un sistema de archivos distribuido", "Una cola de impresión compartida"], "correcta": 1, "explicacion": "Un dominio agrupa objetos que se administran bajo una misma estructura de directorio."},
        {"id": "aso-administracion-asir-daypo-086", "pregunta": "En un Linux moderno que usa unidades .service y destinos .target, ¿qué gestor lee esas unidades?", "respuestas": ["cron", "GRUB", "systemd", "Bash"], "correcta": 2, "explicacion": "systemd gestiona las unidades y su ciclo de vida. systemctl envía órdenes a ese gestor."},
        {"id": "aso-administracion-asir-daypo-087", "pregunta": "¿Qué prueba compara numéricamente dos variables a y b con el comando test de Bash?", "respuestas": ["[ \"$a\" -gt \"$b\" ]", "[ \"$a\" -eq \"$b\" ]", "[ \"$a\" -ne \"$b\" ]", "[ \"$a\" -lt \"$b\" ]"], "correcta": 1, "explicacion": "-eq comprueba igualdad numérica. Las otras opciones expresan desigualdad o comparación de orden."},
        {"id": "aso-administracion-asir-daypo-088", "pregunta": "¿Qué analizador señala problemas habituales en un script shell sin tener que ejecutarlo?", "respuestas": ["bashdb", "tasklist", "lpadmin", "ShellCheck"], "correcta": 3, "explicacion": "ShellCheck hace análisis estático. Un depurador como bashdb opera mientras se ejecuta el script."},
        {"id": "aso-administracion-asir-daypo-089", "pregunta": "¿Qué orden edita la tabla de trabajos periódicos del usuario en Linux?", "respuestas": ["crontab -l", "systemctl status cron", "find /etc/cron.d", "crontab -e"], "correcta": 3, "explicacion": "crontab -e abre la tabla del usuario para editarla. -l solo muestra su contenido."},
        {"id": "aso-administracion-asir-daypo-090", "pregunta": "¿Cuál es una asignación Bash válida para poner soporte en la variable grupo?", "respuestas": ["$grupo=soporte", "grupo = soporte", "grupo=soporte", "set grupo = soporte"], "correcta": 2, "explicacion": "Las asignaciones Bash no llevan espacios junto a =. El $ se usa cuando se lee el valor, como en \"$grupo\"."},
        {"id": "aso-administracion-asir-daypo-091", "pregunta": "¿Qué operador de PowerShell puede sumar números y también concatenar cadenas o matrices?", "respuestas": [">>", "+", "&", "-eq"], "correcta": 1, "explicacion": "El significado de + depende de los valores y sus tipos. Con matrices concatena sus elementos en el resultado."},
        {"id": "aso-administracion-asir-daypo-092", "pregunta": "¿Qué comando carga un módulo PowerShell en la sesión actual de forma explícita?", "respuestas": ["Remove-Module", "Get-Module -ListAvailable", "Get-Command", "Import-Module"], "correcta": 3, "explicacion": "Import-Module carga el módulo. Get-Module -ListAvailable solo localiza módulos disponibles."},
        {"id": "aso-administracion-asir-daypo-093", "pregunta": "¿Qué consola permite editar una GPO de dominio con la configuración de los clientes WSUS?", "respuestas": ["diskmgmt.msc", "eventvwr.msc", "certlm.msc", "gpmc.msc"], "correcta": 3, "explicacion": "gpmc.msc abre Administración de directivas de grupo. Es una consola, no un archivo en el que se escriba la política manualmente."},
        {"id": "aso-administracion-asir-daypo-094", "pregunta": "¿Qué determina el script Bash adjunto sobre el número 7?", "codigo": "#!/bin/bash\nn=7\nif (( n % 2 == 0 )); then\n    echo \"Par\"\nelse\n    echo \"Impar\"\nfi", "respuestas": ["Es par porque el cociente es 3", "La expresión se compara como texto", "Es par porque 7 % 2 da 0", "Es impar porque el resto al dividir entre dos es 1"], "correcta": 3, "explicacion": "La condición compara el resto de dividir entre dos con cero. Para 7, el resto es uno."},
        {"id": "aso-administracion-asir-daypo-095", "pregunta": "Entre Telnet, FTP clásico, TFTP y SSH, ¿qué protocolo cifra normalmente la sesión de terminal o administración?", "respuestas": ["TFTP", "Telnet", "SSH", "FTP clásico"], "correcta": 2, "explicacion": "SSH cifra la sesión remota. Telnet, FTP clásico y TFTP carecen de ese cifrado integrado."},
        {"id": "aso-administracion-asir-daypo-096", "pregunta": "En una cola de trabajos de 8, 2 y 5 unidades de tiempo, ¿qué política elige primero el de 2 por su duración estimada?", "respuestas": ["Prioridad estática", "Round Robin", "SJF", "FCFS"], "correcta": 2, "explicacion": "Shortest Job First prioriza el trabajo de menor duración estimada que esté preparado."},
        {"id": "aso-administracion-asir-daypo-097", "pregunta": "¿Qué afirmación sobre la relación de TLS y SSL es correcta?", "respuestas": ["SSL y TLS especifican tablas de particiones", "SSL surgió después de TLS 1.3 en sustitución de este", "TLS cifra solo información guardada en disco", "TLS sucedió a SSL como protocolo de protección del transporte"], "correcta": 3, "explicacion": "TLS evolucionó a partir de SSL. Los protocolos SSL se consideran obsoletos."},
        {"id": "aso-administracion-asir-daypo-098", "pregunta": "¿Qué comando devuelve el release que publica el kernel de Linux que está ejecutándose?", "respuestas": ["uname -r", "whoami", "uname -m", "lsb_release -sc"], "correcta": 0, "explicacion": "uname -r muestra el release del kernel. uname -m muestra el tipo de máquina."},
        {"id": "aso-administracion-asir-daypo-099", "pregunta": "En Debian, ¿cómo ves con apt únicamente los paquetes que ya están instalados?", "respuestas": ["apt list --installed", "apt list --upgradable", "apt update", "apt search installed"], "correcta": 0, "explicacion": "apt list --installed muestra el inventario instalado. apt update actualiza los índices del repositorio."},
        {"id": "aso-administracion-asir-daypo-100", "pregunta": "¿Qué cmdlet cambia el ajuste de política de ejecución de scripts para un ámbito de PowerShell?", "respuestas": ["Set-PSDebug", "Set-Location", "Get-ExecutionPolicy", "Set-ExecutionPolicy"], "correcta": 3, "explicacion": "Set-ExecutionPolicy cambia la política en el ámbito solicitado. Get-ExecutionPolicy permite consultarla."},
        {"id": "aso-administracion-asir-daypo-101", "pregunta": "Si en Bash has hecho «fecha=viernes», ¿qué imprime «echo \"$fecha\"»?", "respuestas": ["Una línea vacía", "$fecha", "viernes", "fecha"], "correcta": 2, "explicacion": "Las comillas dobles de Bash permiten expandir $fecha. echo imprime el valor resultante."},
        {"id": "aso-administracion-asir-daypo-102", "pregunta": "En una expresión regular básica, ¿qué comprueba el punto sin escapar de «A.B»?", "respuestas": ["Que el separador es un punto literal", "Que B puede faltar si aparece A", "Que A debe ser el primer carácter de la línea", "Que hay un carácter cualquiera entre A y B, salvo normalmente un salto de línea"], "correcta": 3, "explicacion": "El punto es un comodín de un carácter en la mayoría de los modos. Para un punto literal se escapa como \\."},
        {"id": "aso-administracion-asir-daypo-103", "pregunta": "¿Qué rol de RDS mantiene la asignación de sesiones y se puede configurar con alta disponibilidad?", "respuestas": ["Servidor de impresión", "Agente de conexión a Escritorio remoto", "Servidor DHCP", "Maestro RID"], "correcta": 1, "explicacion": "El agente de conexión distribuye conexiones y ayuda a reencontrar sesiones existentes. Su propia alta disponibilidad debe configurarse."},
        {"id": "aso-administracion-asir-daypo-104", "pregunta": "¿Qué herramienta de procesamiento de texto te permite sumar dos valores y dividirlos con decimales desde un script Bash?", "respuestas": ["lsblk", "chmod", "pstree", "awk"], "correcta": 3, "explicacion": "awk admite aritmética con decimales. La aritmética integrada en Bash trabaja con enteros."},
        {"id": "aso-administracion-asir-daypo-105", "pregunta": "¿Qué orden consultarías para ver si cups.service está activo y obtener detalles del estado actual?", "respuestas": ["systemctl reset-failed cups.service", "systemctl status cups.service", "systemctl stop cups.service", "systemctl enable cups.service"], "correcta": 1, "explicacion": "systemctl status muestra el estado actual y detalles que ayudan a diagnosticar la unidad."},
        {"id": "aso-administracion-asir-daypo-106", "pregunta": "¿Qué representa para el sistema la cola instalada como impresora lógica?", "respuestas": ["Una copia de cada documento en el DNS", "Un controlador de dominio", "Un objeto de impresión con su configuración y cola de trabajos", "Una segunda impresora física obligatoriamente"], "correcta": 2, "explicacion": "La impresora lógica es la representación del recurso. Distintas colas pueden usar el mismo dispositivo con configuraciones diferentes."},
        {"id": "aso-administracion-asir-daypo-107", "pregunta": "¿Qué herramienta de shell permite seleccionar líneas que coinciden con la expresión ^PC-[0-9]+?", "respuestas": ["grep", "tail", "sort", "cut"], "correcta": 0, "explicacion": "grep imprime las líneas que corresponden al patrón. Se puede usar -E con expresiones regulares extendidas."},
        {"id": "aso-administracion-asir-daypo-108", "pregunta": "Un navegador se conecta a https://centro.lan. ¿Qué capa protege el tráfico entre el navegador y el servidor?", "respuestas": ["TLS", "ARP", "DNS", "SMTP"], "correcta": 0, "explicacion": "HTTPS usa TLS para proteger los datos HTTP en tránsito."},
        {"id": "aso-administracion-asir-daypo-109", "pregunta": "¿Qué instrucción de Batch usarías para mostrar «Copia terminada» en la consola?", "respuestas": ["REM Copia terminada", "ECHO Copia terminada", "CLS Copia terminada", "CALL Copia terminada"], "correcta": 1, "explicacion": "ECHO imprime el texto indicado. REM documenta y CLS limpia la pantalla."},
        {"id": "aso-administracion-asir-daypo-110", "pregunta": "¿Qué protocolo tradicional se reconoce en la URI lpd://impresoras.lan/aula?", "respuestas": ["NFS", "IPP", "SMB", "LPD"], "correcta": 3, "explicacion": "El esquema de la URI identifica el protocolo de impresión. LPD es el protocolo histórico de las colas BSD."},
        {"id": "aso-administracion-asir-daypo-111", "pregunta": "¿Cómo puedes saber si Test-Path está disponible en una sesión de PowerShell sin ejecutar la comprobación de rutas?", "respuestas": ["Read-Host Test-Path", "Get-Process Test-Path", "Get-Command Test-Path", "Get-Content Test-Path"], "correcta": 2, "explicacion": "Get-Command busca comandos y devuelve información sobre ellos. No ejecuta el comando encontrado."},
        {"id": "aso-administracion-asir-daypo-112", "pregunta": "¿Qué valor numérico calcula el programa awk adjunto?", "codigo": "awk 'BEGIN {print (6 + 9) / 2}'", "respuestas": ["7", "7,5", "15", "8"], "correcta": 1, "explicacion": "awk hace la división con decimales si son necesarios. La suma es 15 y al dividir entre dos resulta 7,5."},
        {"id": "aso-administracion-asir-daypo-113", "pregunta": "Si cambia una referencia a un objeto de otro dominio, ¿qué rol FSMO del dominio mantiene esa referencia actualizada?", "respuestas": ["Maestro de esquema", "Maestro RID", "Maestro de nombres de dominio", "Maestro de infraestructura"], "correcta": 3, "explicacion": "El maestro de infraestructura actualiza las referencias entre dominios cuando los objetos a los que apuntan cambian."},
        {"id": "aso-administracion-asir-daypo-114", "pregunta": "¿Qué archivo puede abrir un usuario para iniciar una RemoteApp preconfigurada desde su cliente de Escritorio remoto?", "respuestas": ["Un archivo de imagen .iso", "Un archivo .rdp", "Un archivo .ldif", "Un archivo /etc/exports"], "correcta": 1, "explicacion": "Un archivo RDP guarda parámetros de la conexión y puede identificar la aplicación remota publicada."},
        {"id": "aso-administracion-asir-daypo-115", "pregunta": "Un proceso está esperando que se complete una lectura de disco antes de poder seguir. ¿Qué estado describe esa espera?", "respuestas": ["En ejecución", "Bloqueado", "Preparado", "Terminado"], "correcta": 1, "explicacion": "El proceso bloqueado necesita que se cumpla una condición o termine una operación antes de volver a la cola de preparados."},
        {"id": "aso-administracion-asir-daypo-116", "pregunta": "Un grupo de un dominio tiene una referencia a una cuenta de otro dominio cuyo nombre ha cambiado. ¿Qué rol mantiene esa referencia?", "respuestas": ["Maestro de nombres de dominio", "Maestro RID", "Maestro de esquema", "Maestro de infraestructura"], "correcta": 3, "explicacion": "El maestro de infraestructura mantiene las referencias a objetos externos al dominio donde están registradas."},
        {"id": "aso-administracion-asir-daypo-117", "pregunta": "¿Qué cmdlet agrega una impresora a Windows desde PowerShell?", "respuestas": ["Add-Printer", "Set-PrintConfiguration", "Get-PrintJob", "Get-Printer"], "correcta": 0, "explicacion": "Add-Printer agrega una impresora. Get-Printer consulta impresoras que ya existen."},
        {"id": "aso-administracion-asir-daypo-118", "pregunta": "¿Qué rol de RDS ofrece acceso desde fuera de la red corporativa mediante un túnel HTTPS?", "respuestas": ["Puerta de enlace de Escritorio remoto", "Maestro de esquema", "Servidor de licencias RDS", "Host de sesión de Escritorio remoto"], "correcta": 0, "explicacion": "RD Gateway canaliza conexiones a través de HTTPS y aplica políticas de autorización."},
        {"id": "aso-administracion-asir-daypo-119", "pregunta": "¿Qué opción activarías antes de configurar el acceso administrativo a CUPS desde otro equipo autorizado?", "respuestas": ["--share-printers", "--debug-logging", "--no-remote-admin", "--remote-admin"], "correcta": 3, "explicacion": "Con --remote-admin se habilita la administración remota. La opción con el prefijo --no- la deshabilita."},
        {"id": "aso-administracion-asir-daypo-120", "pregunta": "¿Qué sistema emplea systemctl para iniciar y supervisar una unidad de servicio?", "respuestas": ["GRUB", "systemd", "cron", "Bash"], "correcta": 1, "explicacion": "systemd gestiona las unidades y su ciclo de vida. systemctl envía órdenes a ese gestor."},
        {"id": "aso-administracion-asir-daypo-121", "pregunta": "¿Qué describe mejor la salida de «ps -e | grep nginx»?", "respuestas": ["Las conexiones abiertas por nginx sin mostrar procesos", "Los procesos de nginx que el comando acaba de detener", "Las líneas del listado de procesos que contienen nginx", "Las rutas de todos los archivos de configuración de nginx"], "correcta": 2, "explicacion": "La tubería pasa el listado a grep, que filtra por texto. El resultado puede contener cualquier coincidencia, incluso el propio grep."},
        {"id": "aso-administracion-asir-daypo-122", "pregunta": "¿Qué valor imprime el script Bash adjunto al calcular la media de dos enteros?", "codigo": "#!/bin/bash\na=8\nb=9\nmedia=$(( (a + b) / 2 ))\nprintf \"Media: %s\\n\" \"$media\"", "respuestas": ["8", "17", "8,5", "9"], "correcta": 0, "explicacion": "La expansión aritmética de Bash usa enteros y descarta la parte fraccionaria de la división."},
        {"id": "aso-administracion-asir-daypo-123", "pregunta": "En Bash quieres que la condición sea verdadera cuando alumnos vale exactamente 30 o tiene un valor menor. ¿Qué operador numérico usarías?", "respuestas": ["-le", "-ne", "-ge", "-lt"], "correcta": 0, "explicacion": "El operador -le compara menor o igual. -lt es estrictamente menor."},
        {"id": "aso-administracion-asir-daypo-124", "pregunta": "Un cliente LDAP debe presentar las credenciales de una identidad. ¿Qué operación se usa para autenticarse?", "respuestas": ["ModifyDN", "Bind", "Search", "Compare"], "correcta": 1, "explicacion": "Bind establece la identidad de la sesión LDAP. Un simple bind debe protegerse en tránsito cuando usa contraseñas."},
        {"id": "aso-administracion-asir-daypo-125", "pregunta": "En PowerShell, ¿qué devuelve «'Aula' + 7»?", "respuestas": ["El número 7", "Un error de conversión de Aula a entero", "La cadena Aula7", "Una matriz de dos elementos"], "correcta": 2, "explicacion": "Si el operando izquierdo es texto, + concatena y convierte el segundo operando a texto."},
        {"id": "aso-administracion-asir-daypo-126", "pregunta": "En PowerShell, ¿qué pasa al evaluar «7 + 'Aula'» con el entero a la izquierda?", "respuestas": ["Devuelve siempre 7Aula", "Da error al intentar convertir Aula en un número", "Devuelve una matriz de dos elementos", "Devuelve la cadena Aula7"], "correcta": 1, "explicacion": "El tipo del operando izquierdo determina cómo opera + en este caso. PowerShell intenta convertir Aula a un valor numérico."},
        {"id": "aso-administracion-asir-daypo-127", "pregunta": "¿Qué comando Linux resulta adecuado para ver la relación padre-hijo entre procesos como una jerarquía?", "respuestas": ["pstree", "ls -R", "jobs -p", "lsblk"], "correcta": 0, "explicacion": "pstree representa los procesos en forma de árbol a partir de sus relaciones de parentesco."},
        {"id": "aso-administracion-asir-daypo-128", "pregunta": "¿Qué componente de un directorio define clases como usuario e impresora y los atributos permitidos?", "respuestas": ["Cola de impresión", "Tabla de encaminamiento", "Zona inversa DNS", "Esquema"], "correcta": 3, "explicacion": "El esquema define las clases de objetos y los atributos admitidos o requeridos."},
        {"id": "aso-administracion-asir-daypo-129", "pregunta": "Necesitas abrir una consola remota cifrada desde un cliente que ya tiene OpenSSH. ¿Qué orden inicia la conexión?", "respuestas": ["ssh usuario@servidor", "ping servidor", "telnet servidor", "ftp servidor"], "correcta": 0, "explicacion": "ssh inicia el cliente de OpenSSH y solicita una sesión protegida con el servidor remoto."},
        {"id": "aso-administracion-asir-daypo-130", "pregunta": "Un directorio temporal contiene archivos. ¿Qué efecto tiene ejecutar «rm -r temporal» si tienes permisos suficientes?", "respuestas": ["Quita solo los archivos con extensión .tmp", "Quita el directorio y recorre su contenido para eliminarlo", "Quita el directorio exclusivamente si está vacío", "Solo cambia los permisos del directorio"], "correcta": 1, "explicacion": "La opción -r hace que rm descienda recursivamente por el árbol antes de borrar el directorio."},
        {"id": "aso-administracion-asir-daypo-131", "pregunta": "En Bash, ¿qué operador pasa la salida estándar de una orden a la entrada estándar de la siguiente?", "respuestas": ["El ampersand &", "El operador &&", "La redirección >>", "La tubería, representada por el carácter vertical (|)"], "correcta": 3, "explicacion": "Una tubería conecta la salida estándar de la primera orden con la entrada estándar de la siguiente."},
        {"id": "aso-administracion-asir-daypo-132", "pregunta": "¿Qué tipo de automatización engloba un script que rota registros y borra archivos temporales según una política?", "respuestas": ["Gestión de tablas de particiones", "Mantenimiento del sistema", "Resolución de nombres", "Instalación de firmware UEFI"], "correcta": 1, "explicacion": "La rotación de registros y la limpieza rutinaria son operaciones de mantenimiento que pueden automatizarse."},
        {"id": "aso-administracion-asir-daypo-133", "pregunta": "Un centro con Linux y Windows quiere gestionar las cuentas desde un directorio común. ¿Qué ventaja busca?", "respuestas": ["Reservar automáticamente un puerto distinto para todas las impresoras", "Identidad y políticas de acceso administradas desde un punto central", "Evitar que los clientes necesiten conectividad", "Transformar todos los sistemas de archivos en NTFS"], "correcta": 1, "explicacion": "Un directorio común centraliza identidades y facilita aplicar reglas coherentes a equipos distintos."},
        {"id": "aso-administracion-asir-daypo-134", "pregunta": "¿En qué ruta se agrupan habitualmente los directorios personales de las cuentas normales de Linux?", "respuestas": ["/root", "/etc", "/var/spool", "/home"], "correcta": 3, "explicacion": "En muchos sistemas Linux, cada usuario normal tiene un directorio con sus documentos y datos de aplicaciones dentro de /home."},
        {"id": "aso-administracion-asir-daypo-135", "pregunta": "¿Qué formato de Microsoft está orientado a memoria flash y permite colocar en el mismo pendrive un vídeo individual de 5 GiB?", "respuestas": ["FAT16", "EXT2", "FAT32", "exFAT"], "correcta": 3, "explicacion": "exFAT se diseñó pensando en memoria flash y admite archivos mayores del límite individual de FAT32."},
        {"id": "aso-administracion-asir-daypo-136", "pregunta": "¿Cómo configuras con systemd el modo gráfico como objetivo predeterminado de arranque?", "respuestas": ["systemctl stop graphical.target", "systemctl isolate graphical.target", "systemctl get-default", "systemctl set-default graphical.target"], "correcta": 3, "explicacion": "set-default ajusta el objetivo persistente. isolate cambia el objetivo de la sesión actual."},
        {"id": "aso-administracion-asir-daypo-137", "pregunta": "¿Qué comando acota el listado de systemd a unidades que han quedado en estado fallido?", "respuestas": ["systemctl --failed", "systemctl get-default", "systemctl is-enabled", "systemctl list-timers"], "correcta": 0, "explicacion": "--failed filtra por el estado failed y ayuda a identificar unidades que requieren atención."},
        {"id": "aso-administracion-asir-daypo-138", "pregunta": "Get-Process produce elementos con propiedades como Id y ProcessName. ¿Qué viaja por una tubería normal de PowerShell?", "respuestas": ["Solo nombres de archivo", "Únicamente texto sin estructura", "Solo códigos de salida numéricos", "Objetos con propiedades"], "correcta": 3, "explicacion": "PowerShell transmite objetos por la tubería, así que los comandos posteriores pueden consultar sus propiedades."},
        {"id": "aso-administracion-asir-daypo-139", "pregunta": "Quieres lanzar ./inventario.sh y recuperar el prompt inmediatamente. ¿Qué símbolo se añade al final de la orden?", "respuestas": ["&&", "&", ">>", "|"], "correcta": 1, "explicacion": "Un & individual al final ejecuta la lista de forma asíncrona. && condiciona la ejecución de otra orden al éxito de la anterior."},
        {"id": "aso-administracion-asir-daypo-140", "pregunta": "¿Qué herramienta ayuda a recorrer un script Bash paso a paso y examinar su estado durante la ejecución?", "respuestas": ["grep -E", "ShellCheck", "cp -a", "bashdb"], "correcta": 3, "explicacion": "bashdb es un depurador interactivo. ShellCheck analiza el código estáticamente."},
        {"id": "aso-administracion-asir-daypo-141", "pregunta": "¿Qué herramienta interactiva de Linux puede mostrar las columnas PR y NI de los procesos?", "respuestas": ["lsblk", "top", "du", "df"], "correcta": 1, "explicacion": "top muestra prioridades y valores nice. du, df y lsblk describen archivos, espacio y dispositivos."},
        {"id": "aso-administracion-asir-daypo-142", "pregunta": "¿Qué emplea systemd como agrupaciones nativas de unidades en vez de los niveles numéricos clásicos de SysV?", "respuestas": ["Objetivos o targets", "Grupos de volúmenes LVM", "Registros PTR", "Clases de licencia CAL"], "correcta": 0, "explicacion": "Los targets expresan agrupaciones y dependencias de unidades. Hay alias de compatibilidad para niveles clásicos."},
        {"id": "aso-administracion-asir-daypo-143", "pregunta": "Un alumno desconecta una sesión RDS y regresa más tarde. ¿Qué rol le ayuda a llegar al host en el que quedó abierta?", "respuestas": ["Agente de conexión a Escritorio remoto", "Servidor de licencias", "Servidor WINS", "Puerta de enlace SMTP"], "correcta": 0, "explicacion": "El agente de conexión conoce el reparto de sesiones y puede dirigir al usuario al host que conserva su sesión."},
        {"id": "aso-administracion-asir-daypo-144", "pregunta": "Dos colas aplican permisos distintos sobre la misma impresora física. ¿Qué representa cada una?", "respuestas": ["Una copia de cada documento en el DNS", "Un controlador de dominio", "Una segunda impresora física obligatoriamente", "Un objeto de impresión con su configuración y cola de trabajos"], "correcta": 3, "explicacion": "La impresora lógica es la representación del recurso. Distintas colas pueden usar el mismo dispositivo con configuraciones diferentes."},
        {"id": "aso-administracion-asir-daypo-145", "pregunta": "En una instalación UEFI de Windows, ¿qué ejecutable identifica al gestor de arranque de Microsoft?", "respuestas": ["ntoskrnl.exe", "winresume.efi", "bootmgfw.efi", "explorer.exe"], "correcta": 2, "explicacion": "bootmgfw.efi es la aplicación EFI del gestor de arranque de Windows. winresume se ocupa de la reanudación desde hibernación."},
        {"id": "aso-administracion-asir-daypo-146", "pregunta": "¿Qué maestro de operaciones autoriza las modificaciones a clases y atributos del bosque de Active Directory?", "respuestas": ["Maestro RID", "Emulador PDC", "Maestro de esquema", "Maestro de infraestructura"], "correcta": 2, "explicacion": "El maestro de esquema controla los cambios del esquema compartido por los dominios del bosque."},
        {"id": "aso-administracion-asir-daypo-147", "pregunta": "En un cliente Windows con soporte NFS disponible, ¿qué componente necesita habilitarse para montar exportaciones de un servidor Linux?", "respuestas": ["Cliente Telnet", "Servidor para NFS", "Cliente para NFS", "Servicios de impresión LPD"], "correcta": 2, "explicacion": "Cliente para NFS permite acceder a exportaciones remotas. En PowerShell el nombre de la característica depende de la edición y conviene consultarlo antes."},
        {"id": "aso-administracion-asir-daypo-148", "pregunta": "¿Qué instrucción añade un comentario de Batch que el intérprete ignora?", "respuestas": ["SET", "CALL", "REM", "ECHO"], "correcta": 2, "explicacion": "REM introduce un comentario. ECHO, en cambio, muestra texto en la consola."},
        {"id": "aso-administracion-asir-daypo-149", "pregunta": "¿Qué utilidad de OpenLDAP agregarías a un flujo que crea entradas a partir de un archivo LDIF?", "respuestas": ["ldapwhoami", "ldapsearch", "ldapadd", "ldapcompare"], "correcta": 2, "explicacion": "ldapadd crea entradas en el directorio en función de las operaciones descritas en el archivo."},
        {"id": "aso-administracion-asir-daypo-150", "pregunta": "¿Qué sentencia de Bash registra una acción asociada a una señal o a la condición EXIT?", "respuestas": ["wait", "set", "trap", "export"], "correcta": 2, "explicacion": "trap programa la ejecución de un manejador al recibir la señal o condición indicada."},
        {"id": "aso-administracion-asir-daypo-151", "pregunta": "Un proceso tiene sus recursos disponibles y solo espera que el planificador le asigne CPU. ¿En qué estado está?", "respuestas": ["Terminado", "Preparado", "Bloqueado", "Zombi"], "correcta": 1, "explicacion": "Un proceso preparado puede ejecutarse cuando se le concede CPU. Si espera una E/S o un evento, está bloqueado."},
        {"id": "aso-administracion-asir-daypo-152", "pregunta": "¿Qué permite rw en una exportación NFS si los permisos de archivo del usuario también lo autorizan?", "respuestas": ["Cambiar la tabla de particiones del servidor", "Solo lectura", "Solo ejecución", "Lectura y escritura"], "correcta": 3, "explicacion": "rw habilita operaciones de lectura y escritura en la exportación. Los permisos del sistema de archivos siguen aplicándose."},
        {"id": "aso-administracion-asir-daypo-153", "pregunta": "En «cn=Soporte,ou=Departamentos,dc=centro,dc=lan», ¿qué atributo identifica Soporte?", "respuestas": ["Unidad organizativa", "Identificador de usuario", "Componente de dominio", "Nombre común"], "correcta": 3, "explicacion": "cn significa common name. ou identifica una unidad organizativa y dc un componente de dominio."},
        {"id": "aso-administracion-asir-daypo-154", "pregunta": "¿Qué protocolo protege conexiones HTTPS y puede autenticar al servidor mediante certificados?", "respuestas": ["TLS", "ARP", "HTTP en claro", "DHCP"], "correcta": 0, "explicacion": "TLS proporciona confidencialidad e integridad en tránsito y puede autenticar al servidor a través de su certificado."},
        {"id": "aso-administracion-asir-daypo-155", "pregunta": "¿Qué elemento de Active Directory agrupa subredes conectadas y representa la ubicación de sus controladores?", "respuestas": ["Unidad organizativa", "Grupo de seguridad", "Sitio", "Árbol DNS"], "correcta": 2, "explicacion": "Los sitios describen la topología física mediante subredes y sirven para planificar localización y replicación."},
        {"id": "aso-administracion-asir-daypo-156", "pregunta": "¿Dónde abrirías la interfaz web de CUPS en el mismo servidor con el puerto predeterminado?", "respuestas": ["http://localhost:2049", "http://localhost:631", "http://localhost:515", "http://localhost:3389"], "correcta": 1, "explicacion": "CUPS ofrece su interfaz administrativa por HTTP en el mismo puerto local que el servicio IPP, habitualmente el 631."},
        {"id": "aso-administracion-asir-daypo-157", "pregunta": "Desde cmd.exe, ¿cómo iniciarías una aplicación con prioridad por encima de Normal usando START?", "respuestas": ["start \"\" /belownormal programa.exe", "start \"\" /abovenormal programa.exe", "start \"\" /wait programa.exe", "start \"\" /normal programa.exe"], "correcta": 1, "explicacion": "/abovenormal selecciona la clase Above Normal. Las comillas vacías reservan el primer argumento entre comillas como título de ventana."},
        {"id": "aso-administracion-asir-daypo-158", "pregunta": "¿Qué rol tendrías que instalar en un servidor RDS que añadiste para ejecutar más sesiones de usuarios?", "respuestas": ["Acceso web de Escritorio remoto", "Servidor de licencias", "Host de sesión de Escritorio remoto", "Agente de conexión"], "correcta": 2, "explicacion": "El host de sesión aporta CPU y memoria para ejecutar escritorios y aplicaciones. El agente de conexión coordina cómo se reparten las conexiones."},
        {"id": "aso-administracion-asir-daypo-159", "pregunta": "Quieres ejecutar directamente ./tarea.sh y tu cuenta es propietaria del archivo. ¿Qué comando concede a esa cuenta permiso de ejecución?", "respuestas": ["chmod u+x tarea.sh", "chmod u-x tarea.sh", "chmod u+r tarea.sh", "chmod g+x tarea.sh"], "correcta": 0, "explicacion": "u+x concede ejecución al propietario. Para ejecutarlo directamente también debe existir un intérprete válido."},
        {"id": "aso-administracion-asir-daypo-160", "pregunta": "¿Qué herramienta de OpenLDAP genera una representación de contraseña apta para un atributo userPassword?", "respuestas": ["slappasswd", "systemctl", "ldapsearch", "ldapcompare"], "correcta": 0, "explicacion": "slappasswd genera un valor con un esquema adecuado para configurar la contraseña. No crea por sí mismo la entrada LDAP."},
        {"id": "aso-administracion-asir-daypo-161", "pregunta": "Una aplicación Tomcat declara el rol biblioteca para ciertas rutas. ¿Qué modelo restringe su uso a quienes tienen ese rol?", "respuestas": ["Rotación de registros", "Replicación de sesiones", "Balanceo por round robin", "Control de acceso basado en roles"], "correcta": 3, "explicacion": "Los roles agrupan permisos de acceso. El contenedor puede comprobar el rol del usuario autenticado antes de autorizar una ruta."},
        {"id": "aso-administracion-asir-daypo-162", "pregunta": "Para desplegar RD Gateway, ¿qué elemento encaja en el procedimiento?", "respuestas": ["Instalar obligatoriamente un servidor de correo para todas las sesiones", "Configurar un certificado TLS válido para el nombre utilizado por los clientes", "Gestionar cada impresión con GPT", "Reemplazar DNS por CUPS"], "correcta": 1, "explicacion": "La puerta de enlace usa HTTPS y necesita un certificado adecuado, además de las políticas de acceso correspondientes."},
        {"id": "aso-administracion-asir-daypo-163", "pregunta": "¿Qué utilidad de CUPS cancela un trabajo identificado, por ejemplo, como aula-32?", "respuestas": ["lpr aula-32", "cancel aula-32", "cupsctl aula-32", "lpstat aula-32"], "correcta": 1, "explicacion": "cancel elimina el trabajo señalado de la cola si la persona tiene permisos."},
        {"id": "aso-administracion-asir-daypo-164", "pregunta": "¿Cómo añades en CUPS la impresora laser a la clase aulas mediante lpadmin?", "respuestas": ["lpadmin -p laser -r aulas", "cancel laser-aulas", "lpstat -p laser -c aulas", "lpadmin -p laser -c aulas"], "correcta": 3, "explicacion": "La opción -p selecciona la impresora y -c la añade a la clase en lpadmin."},
        {"id": "aso-administracion-asir-daypo-165", "pregunta": "¿Por qué entra el script adjunto en la rama que muestra «Dentro del límite»?", "codigo": "#!/bin/bash\nedad=18\nif [ \"$edad\" -le 18 ]; then\n    echo \"Dentro del límite\"\nelse\n    echo \"Fuera del límite\"\nfi", "respuestas": ["Error, porque las comparaciones numéricas exigen dos signos igual", "Falso, porque -le excluye el límite", "Verdadero, porque toda cadena no vacía pasa esta expresión", "Verdadero, porque la igualdad está incluida"], "correcta": 3, "explicacion": "-le significa menor o igual. El valor 18 cumple una condición con ese mismo límite."},
        {"id": "aso-administracion-asir-daypo-166", "pregunta": "Si un .bat contiene la línea «REM Preparar el inventario», ¿cuál es su propósito?", "respuestas": ["CALL", "SET", "ECHO", "REM"], "correcta": 3, "explicacion": "REM introduce un comentario. ECHO, en cambio, muestra texto en la consola."},
        {"id": "aso-administracion-asir-daypo-167", "pregunta": "Si ejecutas «./comprobar.sh 9», ¿qué mensaje imprime el script adjunto?", "codigo": "#!/bin/bash\nif (( $1 % 2 == 0 )); then\n    echo \"Par\"\nelse\n    echo \"Impar\"\nfi", "respuestas": ["9", "Sin salida", "Impar", "Par"], "correcta": 2, "explicacion": "El primer argumento llega como $1. El resto de 9 entre 2 es 1, así que se ejecuta la rama else."},
        {"id": "aso-administracion-asir-daypo-168", "pregunta": "¿Qué rasgo de una GPU ayuda a procesar al mismo tiempo muchos elementos de una imagen o vector?", "respuestas": ["No disponer de memoria", "Muchos recursos de ejecución en paralelo", "Una única unidad que procesa todas las operaciones secuencialmente", "Que utilice exclusivamente procesos de texto"], "correcta": 1, "explicacion": "Las GPU tienen numerosas unidades de ejecución que favorecen operaciones paralelas sobre muchos datos."},
        {"id": "aso-administracion-asir-daypo-169", "pregunta": "Según cupsctl(8), ¿qué opción permite imprimir desde cualquier dirección, incluida Internet?", "respuestas": ["--remote-admin", "--remote-any", "--no-remote-any", "--debug-logging"], "correcta": 1, "explicacion": "--remote-any amplía desde dónde se permite imprimir. --remote-admin corresponde a la administración remota."},
        {"id": "aso-administracion-asir-daypo-170", "pregunta": "¿Qué familia de protocolos sirve para visualizar y controlar un escritorio remoto mediante el protocolo RFB?", "respuestas": ["SFTP", "IPP", "VNC", "Telnet"], "correcta": 2, "explicacion": "VNC se basa en Remote Framebuffer. Para proteger la sesión se utiliza una implementación con cifrado o un túnel apropiado."},
        {"id": "aso-administracion-asir-daypo-171", "pregunta": "¿Qué diferencia a una granja de aplicaciones de un conjunto de servidores totalmente independientes?", "respuestas": ["El uso obligatorio de un único servidor", "La ausencia de un punto de entrada para clientes", "La incompatibilidad de todos sus servicios", "La coordinación para ofrecer un servicio común"], "correcta": 3, "explicacion": "Una granja coordina varios servidores para prestar un servicio común, normalmente a través de un mecanismo de distribución."},
        {"id": "aso-administracion-asir-daypo-172", "pregunta": "En un filtro LDAP, ¿qué carácter combina dos condiciones exigiendo que ambas se cumplan?", "respuestas": ["|", "+", "!", "&"], "correcta": 3, "explicacion": "LDAP usa & como conjunción, el carácter de barra vertical como disyunción y ! como negación."},
        {"id": "aso-administracion-asir-daypo-173", "pregunta": "¿Qué orden retira el permiso de ejecución exclusivamente al propietario de tarea.sh?", "respuestas": ["chmod u-x tarea.sh", "chmod u-r tarea.sh", "chmod g-x tarea.sh", "chmod u+x tarea.sh"], "correcta": 0, "explicacion": "u indica el propietario. -x retira ejecución, mientras que +x la concede."},
        {"id": "aso-administracion-asir-daypo-174", "pregunta": "Varias personas por turnos acceden a Windows Server desde el mismo terminal. ¿Qué licencia de acceso se asigna al terminal?", "respuestas": ["Una ACL de la impresora", "Una cuenta temporal de Linux", "CAL de dispositivo", "CAL de usuario de una sola persona"], "correcta": 2, "explicacion": "La CAL de dispositivo se vincula al equipo. La CAL de usuario se vincula a la persona."}
      ]
    },
    {"id": "aso-administracion-marta-daypo", "asignaturaId": "aso", "titulo": "Administración de Sistemas Operativos · Marta", "descripcion": "39 preguntas reformuladas a partir de los temas del banco de Daypo, con corrección y explicación al fallar.", "actualizado": "23/12/2026", "fuente": {"nombre": "Daypo de Marta", "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html"},
      "preguntas": [
        {"id": "aso-administracion-marta-daypo-001", "pregunta": "Si una impresora recibe trabajos por ipp:// y la URL omite el puerto, ¿a qué puerto TCP intenta conectarse el cliente?", "respuestas": ["631", "3389", "515", "445"], "correcta": 0, "explicacion": "El puerto IPP habitual es 631. LPD usa tradicionalmente el 515 y SMB directo, el 445."},
        {"id": "aso-administracion-marta-daypo-002", "pregunta": "Un archivo principal .bat llama a respaldo.bat y debe seguir ejecutando las líneas siguientes cuando finalice. ¿Qué instrucción emplearías?", "respuestas": ["ECHO respaldo.bat", "GOTO respaldo.bat", "REM respaldo.bat", "CALL respaldo.bat"], "correcta": 3, "explicacion": "CALL ejecuta otro archivo por lotes y devuelve el control al invocador."},
        {"id": "aso-administracion-marta-daypo-003", "pregunta": "¿Qué hace falta para que una granja siga sirviendo peticiones si uno de sus nodos falla?", "respuestas": ["Otro nodo capaz de asumir el servicio y un mecanismo de conmutación", "Eliminar las comprobaciones de disponibilidad", "Asignar nombres idénticos sin configurar la red", "Instalar el mismo editor de texto en cada equipo"], "correcta": 0, "explicacion": "La continuidad depende de disponer de otro nodo operativo y poder redirigir las peticiones. El número de servidores depende del diseño."},
        {"id": "aso-administracion-marta-daypo-004", "pregunta": "¿Qué cmdlet cambia el ajuste de política de ejecución de scripts para un ámbito de PowerShell?", "respuestas": ["Set-Location", "Set-PSDebug", "Get-ExecutionPolicy", "Set-ExecutionPolicy"], "correcta": 3, "explicacion": "Set-ExecutionPolicy cambia la política en el ámbito solicitado. Get-ExecutionPolicy permite consultarla."},
        {"id": "aso-administracion-marta-daypo-005", "pregunta": "¿Qué cmdlet leería la respuesta de una persona para asignarla a una variable de PowerShell?", "respuestas": ["Write-Host", "Get-Content", "Read-Host", "Get-Host"], "correcta": 2, "explicacion": "Read-Host lee la entrada interactiva. Get-Host describe el anfitrión de la sesión."},
        {"id": "aso-administracion-marta-daypo-006", "pregunta": "¿Qué operador de PowerShell puede sumar números y también concatenar cadenas o matrices?", "respuestas": ["+", "-eq", ">>", "&"], "correcta": 0, "explicacion": "El significado de + depende de los valores y sus tipos. Con matrices concatena sus elementos en el resultado."},
        {"id": "aso-administracion-marta-daypo-007", "pregunta": "Una organización administra varios dominios y árboles que comparten esquema y catálogo global. ¿Qué forman?", "respuestas": ["Un bosque de Active Directory", "Un registro de servicio", "Una unidad organizativa", "Un grupo local"], "correcta": 0, "explicacion": "El bosque agrupa dominios y árboles que comparten elementos comunes como el esquema y el catálogo global."},
        {"id": "aso-administracion-marta-daypo-008", "pregunta": "Quieres ejecutar directamente ./tarea.sh y tu cuenta es propietaria del archivo. ¿Qué comando concede a esa cuenta permiso de ejecución?", "respuestas": ["chmod u+x tarea.sh", "chmod u-x tarea.sh", "chmod u+r tarea.sh", "chmod g+x tarea.sh"], "correcta": 0, "explicacion": "u+x concede ejecución al propietario. Para ejecutarlo directamente también debe existir un intérprete válido."},
        {"id": "aso-administracion-marta-daypo-009", "pregunta": "Un proceso tiene varias secuencias de ejecución que pueden recibir tiempo de CPU de forma independiente. ¿Cómo se llama cada una?", "respuestas": ["Grupo de volúmenes", "Hilo", "Descriptor de archivo", "Tubería"], "correcta": 1, "explicacion": "El hilo es una unidad planificable de ejecución. Los hilos de un proceso normalmente comparten parte de sus recursos."},
        {"id": "aso-administracion-marta-daypo-010", "pregunta": "En Bash, ¿qué operador pasa la salida estándar de una orden a la entrada estándar de la siguiente?", "respuestas": ["La redirección >>", "El operador &&", "La tubería, representada por el carácter vertical (|)", "El ampersand &"], "correcta": 2, "explicacion": "Una tubería conecta la salida estándar de la primera orden con la entrada estándar de la siguiente."},
        {"id": "aso-administracion-marta-daypo-011", "pregunta": "¿Qué representa para el sistema la cola instalada como impresora lógica?", "respuestas": ["Una segunda impresora física obligatoriamente", "Un objeto de impresión con su configuración y cola de trabajos", "Una copia de cada documento en el DNS", "Un controlador de dominio"], "correcta": 1, "explicacion": "La impresora lógica es la representación del recurso. Distintas colas pueden usar el mismo dispositivo con configuraciones diferentes."},
        {"id": "aso-administracion-marta-daypo-012", "pregunta": "¿Qué utilidad de OpenSSH genera un par de claves local para autenticación?", "respuestas": ["ssh-agent", "ssh-keyscan", "ssh-add", "ssh-keygen"], "correcta": 3, "explicacion": "ssh-keygen genera pares de claves. ssh-add carga una clave existente en el agente."},
        {"id": "aso-administracion-marta-daypo-013", "pregunta": "Para filtrar el resultado de una orden en una sola línea, ¿qué colocas entre esa orden y grep?", "respuestas": ["La redirección >>", "El operador &&", "El ampersand &", "La tubería, representada por el carácter vertical (|)"], "correcta": 3, "explicacion": "Una tubería conecta la salida estándar de la primera orden con la entrada estándar de la siguiente."},
        {"id": "aso-administracion-marta-daypo-014", "pregunta": "En una expresión regular básica, ¿qué comprueba el punto sin escapar de «A.B»?", "respuestas": ["Que el separador es un punto literal", "Que B puede faltar si aparece A", "Que hay un carácter cualquiera entre A y B, salvo normalmente un salto de línea", "Que A debe ser el primer carácter de la línea"], "correcta": 2, "explicacion": "El punto es un comodín de un carácter en la mayoría de los modos. Para un punto literal se escapa como \\."},
        {"id": "aso-administracion-marta-daypo-015", "pregunta": "Una empleada se conecta al mismo servicio de Windows Server desde varios dispositivos. ¿Qué licencia de acceso se asigna a la persona?", "respuestas": ["ML de dispositivo", "Una ACL de archivos", "CAL de dispositivo", "CAL de usuario"], "correcta": 3, "explicacion": "La CAL de usuario cubre a la persona que accede, mientras que la CAL de dispositivo se vincula al equipo."},
        {"id": "aso-administracion-marta-daypo-016", "pregunta": "¿Qué comando Linux resulta adecuado para ver la relación padre-hijo entre procesos como una jerarquía?", "respuestas": ["jobs -p", "ls -R", "pstree", "lsblk"], "correcta": 2, "explicacion": "pstree representa los procesos en forma de árbol a partir de sus relaciones de parentesco."},
        {"id": "aso-administracion-marta-daypo-017", "pregunta": "¿Qué orden retira el permiso de ejecución exclusivamente al propietario de tarea.sh?", "respuestas": ["chmod g-x tarea.sh", "chmod u+x tarea.sh", "chmod u-x tarea.sh", "chmod u-r tarea.sh"], "correcta": 2, "explicacion": "u indica el propietario. -x retira ejecución, mientras que +x la concede."},
        {"id": "aso-administracion-marta-daypo-018", "pregunta": "Para quedarte con las líneas de inventario.txt que contengan la palabra REPARAR, ¿qué comando usarías?", "respuestas": ["cut", "tail", "sort", "grep"], "correcta": 3, "explicacion": "grep imprime las líneas que corresponden al patrón. Se puede usar -E con expresiones regulares extendidas."},
        {"id": "aso-administracion-marta-daypo-019", "pregunta": "Un proceso recibe «kill -9 1234». ¿Qué acción corresponde a esa señal?", "respuestas": ["El kernel termina el proceso sin permitirle ejecutar un manejador de esa señal", "El kernel suspende el proceso para reanudarlo después", "El kernel inicia otra instancia con el mismo PID", "El proceso recibe una solicitud de cierre que siempre puede ignorar"], "correcta": 0, "explicacion": "La señal 9 es SIGKILL. A diferencia de SIGTERM, el proceso no puede capturarla ni ignorarla."},
        {"id": "aso-administracion-marta-daypo-020", "pregunta": "¿Qué ocurre al ejecutar esta orden awk con el paréntesis final que aparece en el código?", "codigo": "awk 'BEGIN { print (7 + 8) / 2 })'", "respuestas": ["Devuelve 8 porque redondea", "Devuelve 7 porque awk solo divide enteros", "Se limita a imprimir la cadena BEGIN", "Falla por el paréntesis que sobra al final"], "correcta": 3, "explicacion": "El bloque BEGIN se cierra con }. El paréntesis adicional queda fuera de una expresión válida."},
        {"id": "aso-administracion-marta-daypo-021", "pregunta": "¿Qué sucede al ejecutar el script Bash adjunto tal y como está escrito?", "codigo": "#!/bin/bash\nn=7\nif (( n % 2 == )); then\n    echo \"Par\"\nelse\n    echo \"Impar\"\nfi", "respuestas": ["La condición imprime el resto sin error", "Se compara automáticamente con cero", "Se produce un error de sintaxis en la expresión por faltar el segundo operando", "La condición siempre es verdadera"], "correcta": 2, "explicacion": "== es binario. Para comprobar si n es par se necesita una condición completa como n % 2 == 0."},
        {"id": "aso-administracion-marta-daypo-022", "pregunta": "¿Qué tipo de licencia suele exigirse para el acceso de usuarios o dispositivos a servicios de Windows Server sujetos a ese modelo?", "respuestas": ["Lista de control de acceso (ACL)", "Licencia de espacio de nombres DNS", "Client Access License (CAL)", "Licencia de controlador UEFI"], "correcta": 2, "explicacion": "En ese modelo, la CAL es la licencia de acceso, además de las licencias del servidor que correspondan."},
        {"id": "aso-administracion-marta-daypo-023", "pregunta": "En un filtro LDAP, ¿qué carácter combina dos condiciones exigiendo que ambas se cumplan?", "respuestas": ["+", "&", "|", "!"], "correcta": 1, "explicacion": "LDAP usa & como conjunción, el carácter de barra vertical como disyunción y ! como negación."},
        {"id": "aso-administracion-marta-daypo-024", "pregunta": "Quieres lanzar ./inventario.sh y recuperar el prompt inmediatamente. ¿Qué símbolo se añade al final de la orden?", "respuestas": ["|", "&&", ">>", "&"], "correcta": 3, "explicacion": "Un & individual al final ejecuta la lista de forma asíncrona. && condiciona la ejecución de otra orden al éxito de la anterior."},
        {"id": "aso-administracion-marta-daypo-025", "pregunta": "¿Por qué entra el script adjunto en la rama que muestra «Dentro del límite»?", "codigo": "#!/bin/bash\nedad=18\nif [ \"$edad\" -le 18 ]; then\n    echo \"Dentro del límite\"\nelse\n    echo \"Fuera del límite\"\nfi", "respuestas": ["Verdadero, porque la igualdad está incluida", "Error, porque las comparaciones numéricas exigen dos signos igual", "Verdadero, porque toda cadena no vacía pasa esta expresión", "Falso, porque -le excluye el límite"], "correcta": 0, "explicacion": "-le significa menor o igual. El valor 18 cumple una condición con ese mismo límite."},
        {"id": "aso-administracion-marta-daypo-026", "pregunta": "¿Qué protocolo moderno de impresión corresponde a un destino con URI ipp://?", "respuestas": ["NFS", "SMB", "LPD", "IPP"], "correcta": 3, "explicacion": "Internet Printing Protocol permite enviar y consultar trabajos de impresión. Su esquema habitual de URI es ipp."},
        {"id": "aso-administracion-marta-daypo-027", "pregunta": "¿Qué formato de Microsoft está orientado a memoria flash y permite colocar en el mismo pendrive un vídeo individual de 5 GiB?", "respuestas": ["FAT16", "exFAT", "FAT32", "EXT2"], "correcta": 1, "explicacion": "exFAT se diseñó pensando en memoria flash y admite archivos mayores del límite individual de FAT32."},
        {"id": "aso-administracion-marta-daypo-028", "pregunta": "¿Qué instrucción añade un comentario de Batch que el intérprete ignora?", "respuestas": ["CALL", "ECHO", "REM", "SET"], "correcta": 2, "explicacion": "REM introduce un comentario. ECHO, en cambio, muestra texto en la consola."},
        {"id": "aso-administracion-marta-daypo-029", "pregunta": "¿Qué rasgo de una GPU ayuda a procesar al mismo tiempo muchos elementos de una imagen o vector?", "respuestas": ["Que utilice exclusivamente procesos de texto", "Muchos recursos de ejecución en paralelo", "No disponer de memoria", "Una única unidad que procesa todas las operaciones secuencialmente"], "correcta": 1, "explicacion": "Las GPU tienen numerosas unidades de ejecución que favorecen operaciones paralelas sobre muchos datos."},
        {"id": "aso-administracion-marta-daypo-030", "pregunta": "¿Cómo puedes saber si Test-Path está disponible en una sesión de PowerShell sin ejecutar la comprobación de rutas?", "respuestas": ["Get-Content Test-Path", "Read-Host Test-Path", "Get-Process Test-Path", "Get-Command Test-Path"], "correcta": 3, "explicacion": "Get-Command busca comandos y devuelve información sobre ellos. No ejecuta el comando encontrado."},
        {"id": "aso-administracion-marta-daypo-031", "pregunta": "En «cn=Soporte,ou=Departamentos,dc=centro,dc=lan», ¿qué atributo identifica Soporte?", "respuestas": ["Unidad organizativa", "Componente de dominio", "Nombre común", "Identificador de usuario"], "correcta": 2, "explicacion": "cn significa common name. ou identifica una unidad organizativa y dc un componente de dominio."},
        {"id": "aso-administracion-marta-daypo-032", "pregunta": "¿Qué pareja agrupa familias de criptografía de clave pública?", "respuestas": ["RSA y criptografía de curva elíptica", "AES y 3DES", "SHA-256 y SHA-512", "ChaCha20 y AES"], "correcta": 0, "explicacion": "RSA y los esquemas de curva elíptica usan claves públicas y privadas. AES y ChaCha20 son simétricos."},
        {"id": "aso-administracion-marta-daypo-033", "pregunta": "Un administrador parte de una IP y quiere encontrar su nombre DNS. ¿Qué tipo de registro consulta en la zona inversa?", "respuestas": ["MX", "AAAA", "PTR", "A"], "correcta": 2, "explicacion": "El registro PTR vincula el nombre consultado en la zona inversa con un nombre de host. A y AAAA resuelven en sentido directo."},
        {"id": "aso-administracion-marta-daypo-034", "pregunta": "Entre Telnet, FTP clásico, TFTP y SSH, ¿qué protocolo cifra normalmente la sesión de terminal o administración?", "respuestas": ["TFTP", "FTP clásico", "Telnet", "SSH"], "correcta": 3, "explicacion": "SSH cifra la sesión remota. Telnet, FTP clásico y TFTP carecen de ese cifrado integrado."},
        {"id": "aso-administracion-marta-daypo-035", "pregunta": "¿Qué protocolo emplea el cliente de Escritorio remoto de Windows al conectarse directamente al escritorio de un equipo?", "respuestas": ["IPP", "RDP", "LDAPS", "VNC"], "correcta": 1, "explicacion": "El cliente de Escritorio remoto de Windows utiliza Remote Desktop Protocol. VNC pertenece a otra familia de protocolos."},
        {"id": "aso-administracion-marta-daypo-036", "pregunta": "Un proceso tiene sus recursos disponibles y solo espera que el planificador le asigne CPU. ¿En qué estado está?", "respuestas": ["Preparado", "Bloqueado", "Terminado", "Zombi"], "correcta": 0, "explicacion": "Un proceso preparado puede ejecutarse cuando se le concede CPU. Si espera una E/S o un evento, está bloqueado."},
        {"id": "aso-administracion-marta-daypo-037", "pregunta": "Según cupsctl(8), ¿qué opción permite imprimir desde cualquier dirección, incluida Internet?", "respuestas": ["--debug-logging", "--remote-any", "--remote-admin", "--no-remote-any"], "correcta": 1, "explicacion": "--remote-any amplía desde dónde se permite imprimir. --remote-admin corresponde a la administración remota."},
        {"id": "aso-administracion-marta-daypo-038", "pregunta": "En Debian, ¿cómo ves con apt únicamente los paquetes que ya están instalados?", "respuestas": ["apt update", "apt search installed", "apt list --installed", "apt list --upgradable"], "correcta": 2, "explicacion": "apt list --installed muestra el inventario instalado. apt update actualiza los índices del repositorio."},
        {"id": "aso-administracion-marta-daypo-039", "pregunta": "¿Qué valor imprime el script Bash adjunto al calcular la media de dos enteros?", "codigo": "#!/bin/bash\na=8\nb=9\nmedia=$(( (a + b) / 2 ))\nprintf \"Media: %s\\n\" \"$media\"", "respuestas": ["9", "17", "8", "8,5"], "correcta": 2, "explicacion": "La expansión aritmética de Bash usa enteros y descarta la parte fraccionaria de la división."}
      ]
    }
  ];
  for (const banco of [test, ...bancosCompletos, ...practicas]) {
    const indice = data.tests.findIndex((item) => item.id === banco.id);
    if (indice >= 0) data.tests[indice] = banco;
    else data.tests.push(banco);
  }

  const enlaces = [
    {
      "id": "daypo-aso-asir-aso",
      "asignaturaId": "aso",
      "titulo": "ASIR - ASO · yomismo",
      "preguntas": 85,
      "url": "https://www.daypo.com/asir-aso.html",
      "importado": true
    },
    {
      "id": "daypo-aso-preparacion-examen",
      "asignaturaId": "aso",
      "titulo": "Preparación examen ASO · JIL",
      "preguntas": 154,
      "url": "https://www.daypo.com/preparacion-examen-aso.html",
      "importado": true
    },
    {
      "id": "daypo-aso-administracion-asir",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos - ASIR · JayCee",
      "preguntas": 174,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html",
      "importado": true
    },
    {
      "id": "daypo-aso-administracion-marta",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos · Marta",
      "preguntas": 39,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html",
      "importado": true
    }
  ];
  data.enlacesDaypo ??= [];
  for (const enlace of enlaces) {
    if (!data.enlacesDaypo.some((item) => item.url === enlace.url)) {
      data.enlacesDaypo.push(enlace);
    }
  }
})();
