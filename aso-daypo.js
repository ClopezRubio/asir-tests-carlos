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
  const indice = data.tests.findIndex((banco) => banco.id === test.id);
  if (indice >= 0) data.tests[indice] = test;
  else data.tests.push(test);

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
      "importado": false
    },
    {
      "id": "daypo-aso-administracion-asir",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos - ASIR · JayCee",
      "preguntas": 174,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html",
      "importado": false
    },
    {
      "id": "daypo-aso-administracion-marta",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos · Marta",
      "preguntas": 39,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html",
      "importado": false
    }
  ];
  data.enlacesDaypo ??= [];
  for (const enlace of enlaces) {
    if (!data.enlacesDaypo.some((item) => item.url === enlace.url)) {
      data.enlacesDaypo.push(enlace);
    }
  }
})();
