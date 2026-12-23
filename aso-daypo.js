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
  const bancosOriginales = [
    {
      "id": "aso-preparacion-examen-original",
      "asignaturaId": "aso",
      "titulo": "Preparacion examen ASO · JIL",
      "descripcion": "Banco original de Daypo con la clave de corrección de su autor.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de JIL",
        "url": "https://www.daypo.com/preparacion-examen-aso.html"
      },
      "preguntas": [
        {"id": "aso-preparacion-examen-original-001", "pregunta": "que hace un Script que termina con : echo $nombre>> nombre.txt", "respuestas": ["No pasa nada, es un comentario", "guarda el valor de lavariable", "Ninguna es correcta", "Crea el archivo nombre.txt y guarda en él el valor de la variable"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-002", "pregunta": "qué directorio contiene los archivos ejecutables del usuario?", "respuestas": ["/etc", "/usr/etc", "/usr", "/usr/bin"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-003", "pregunta": "que subdirectorios contiene el directorio home ", "respuestas": [" ~/.cache", " ~/.config", " ~/.local/bin", "Todas son correctas"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-004", "pregunta": "cual es la carpeta personal del usuario superadministrador?", "respuestas": ["/root", "/svr", "/etc", "/boot"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-005", "pregunta": "que hace el comando get-command?", "respuestas": ["Mostrar la lista completa de powershell", "Muestra unos determinados valores", "guarda valores", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-006", "pregunta": "como se lista archivos en LINUX?", "respuestas": ["ls", "ps -e", "get", "top"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-007", "pregunta": "Qué servicio ofrece microsoft que permite realizar actualizaciones?", "respuestas": ["WSUS", "Wmic", "Winsxs", "VNC"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-008", "pregunta": "Qué contiene el directorio /home", "respuestas": ["Carpetas personales de los usuarios donde almacenan sus documentos y configuraciones específicas", "contiene las configuraciones del sistema, los servicios y las aplicaciones para todas las cuentas de usuario.", "contiene los archivos que se utilizan para realizar el arranque del sistema.", " almacena el conjunto de paquetes proporcionado por la organización que hubiera creado la distribución"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-009", "pregunta": "que hace grep?", "respuestas": [" muestra las líneas que cumplen una determinada condición.", " muestra una determinada columna.", "permite ordenar datos.", "muestra las n últimas líneas de un archivo."], "correcta": 0},
        {"id": "aso-preparacion-examen-original-010", "pregunta": "que hace ps-e | grep firefox?", "respuestas": ["busca los procesos que  están ejecutando la palabra firefox", "busca las columnas en las que aparece la palabra firefox", "ninguna es correcta", "muestra la ultima linea de un archivo"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-011", "pregunta": "¿Cúal es el protocolo en el servidor de aplicaciones?", "respuestas": ["HTTP/HTTPS", "SFT", "FTP", "FTPS"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-012", "pregunta": "¿Cual es el simbolo para ejecutar en segundo plano?\n", "respuestas": ["+", " |", "&", "=!"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-013", "pregunta": "SJF", "respuestas": ["System Journalin First", "Short job First", "Shortest Job First", "ninguna es correcta"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-014", "pregunta": "que realiza : echo $fecha", "respuestas": ["guarda el valor de la variable fecha", "es un comentario", "muestra el valor de la variable fecha", "ninguna es correcta"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-015", "pregunta": "¿Cuál es el protocolo de impresión facil para LINUX?", "respuestas": ["IPP", "SMB", "LDAP", "LPD"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-016", "pregunta": "¿Cuantos servidores se necesitan como mínimo para una granja de servidors?", "respuestas": ["2", "3", "4", "5"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-017", "pregunta": "cual es el puerto que utiliza el protocolo IPP?", "respuestas": ["631", "3389", "515", "445"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-018", "pregunta": "Que puerto utiliza el protocolo LPD?", "respuestas": ["515", "631", "445", "139"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-019", "pregunta": "qué puerto utiliza SMB?", "respuestas": ["631", "515", "445", "338"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-020", "pregunta": "Cómo se llama a otro archivo en BATCH?", "respuestas": ["CALL", "REM", "ECHO", "CLS"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-021", "pregunta": "Como se añade un comentario que será luego ignorado por el intérprete de instrucciones ", "respuestas": ["CALL", "REM", "ECHO", "CLS"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-022", "pregunta": "Que hace ECHO", "respuestas": [" imprime un mensaje en la consola", "añade un comentario en el archivo", " crea o modifica una variable de entorno", ": ejecuta un bloque de instrucciones"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-023", "pregunta": "¿Cuál de los siguientes cmdlets se utiliza en powershell para obtener un valor introducido por el usuario?", "respuestas": ["READ-HOST", "GET-HOST", "READ-CONTENT", "GET-CONTENT"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-024", "pregunta": "que hace en powershell la sentencia set-executionPolicy", "respuestas": ["se utiliza para cambiar la política de ejecución para permitir la ejecución de scripts", "se utiliza para mostrar la lista completa de órdenes de PowerShell", "se utiliza para mostrar una salida en pantalla", "ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-025", "pregunta": "Unidad básica que utiliza el sistema operativo para asignar el uso del procesador?", "respuestas": ["Hilo", "tuberia", "proceso", "multithreading"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-026", "pregunta": "que consigo con la orden rm -r /home/datos?", "respuestas": ["elimino el archivo /home/datos si está vacio", "elimino el directorio /home/datos aunque no esté vacío", "creo un directorio en home llamado datos", "elimino el directorio /home/datos si está vacío"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-027", "pregunta": "¿qué orden se utiliza en bash para conectar la salida de una orden con la entrada de otra", "respuestas": ["tuberia", "link", "join", "merge"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-028", "pregunta": "que comando se utiliza para crear un par de claves RSA en LINUX?", "respuestas": ["ssh-keygen", "list keys", "ssd-keys", "get-keygen"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-029", "pregunta": "¿cual es el comando para ver el estado actual de un servicio con Systemmd", "respuestas": ["systemctl status [service]", "systemctl check [service]", "systemctl [service] status", "service status [service]"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-030", "pregunta": "en que ejecutable se crea los archivos de BOOTMGR de los sistemas que tiene UEFI", "respuestas": ["BOOTMGFW.EFI", "Winresume.exe", "Winresume.efi", "BOOT.EFI"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-031", "pregunta": "que hace chmod-x", "respuestas": ["asigna o cambia a permiso de ejecución", "asigna o cambia a permiso de lectura", "asigna o cambia a permiso de escritura", "asigna o cambia a permiso de ejecucion y lectura"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-032", "pregunta": " ¿Cuántas particiones podemos crear, como máximo, en un disco con sistema GPT?", "respuestas": ["4", "128", "18", "no existe"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-033", "pregunta": "¿Cuántas particiones podemos crear, como máximo, en un disco con sistema MBR?", "respuestas": ["128", "4", "18", "no existe"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-034", "pregunta": "Protocolo de impresión facil para LINUX", "respuestas": ["IPP", "LPD", "SMB", "ninguna es correcta"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-035", "pregunta": "¿que caracteriza a la estructura física de un directorio LPAD?", "respuestas": ["Las sedes donde residen los controladores de dominio", "las politicas de acceso y seguridad", "La topología lógica del directorio", "La organización de la información en una base de datos"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-036", "pregunta": "que comando muestra la versión del kernel de linux en curso", "respuestas": ["linux v", "versión -r", "uname -r-v", "name -v"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-037", "pregunta": "que característica del os servidoresde aplicaciones reduce la carga del servidor mejorando los tiempos de respuesta?", "respuestas": ["Caché de datos", "Soporte de clústeres", "Agrupación de recursos", "Agrupación de conexiones"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-038", "pregunta": "que comando permite ver la prioridad de los procesos en LINUX", "respuestas": ["ps -e", "top", "priority-check", "list.priorities"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-039", "pregunta": "que herramienta permite la administración remota de CUPS desde un navegador web?", "respuestas": ["Interfaz web de CUPS", "CUPS web admin", "CUPS remote", "webCUPS"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-040", "pregunta": "que comando permite copiar un directorio completo en LINUX", "respuestas": ["mv -r", "-r copy", "copy -a", "cp -r"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-041", "pregunta": "que acción realiza el comando kill-9 en LINUX?", "respuestas": ["Finalizar un proceso de manera forzada", "Reiniciar un proceso", "Pausa un proceso", "Muestra información sobre un proceso"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-042", "pregunta": "comando en bash que se utiliza para buscar en un archivo de texto utilizando expresiones regulares", "respuestas": ["grep", "locate", "find", "search"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-043", "pregunta": "que comando en LINUX  muestra todos los procesos en ejecución ordenados por PID?", "respuestas": ["ps -e", "top", "grep -e", "ls -l"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-044", "pregunta": "Protocolo de escritorio remoto", "respuestas": ["3389", "5223", "5155", "8742"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-045", "pregunta": "comando para detener un proceso en PowerShell", "respuestas": ["Stop-process", "Delete-Process", "stop", "end-process"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-046", "pregunta": "que estructura utiliza linux para montar sistemas de archivos de red como NFS", "respuestas": ["VFS", "UEFI", "MBR", "BIOS"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-047", "pregunta": "función principal del maestro de infraestructura", "respuestas": ["rol de administrador", "Active Directory", "controlador", "Adjudicar contraseñas"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-048", "pregunta": "que es un maestro de esquema", "respuestas": [" se encarga de actualizar las referencias de objeto en su dominio que apuntan a un objeto en otro dominio", "asigna bloques de identificadores relativos (RID) a cada controlador de dominio que exista en un dominio dado,", "este maestro lleva el registro de todos los dominios y particiones del directorio en la jerarquía del bosque", "responsable de actualizar el esquema de los servicios de dominio del AD"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-049", "pregunta": "que suele representar el punto(.) en una expresión regular?", "respuestas": ["Que un patrón determinado debe encontrarse una o mas veces", "tiene un significado literal", "coincide con el final de una linea", "cualquier carácter excepto el de nueva línea"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-050", "pregunta": "que es un \"bosque\" en el contexto de los servicios de directorio?", "respuestas": ["una politica de seguridad", "un tipo de dato almacenado en el directorio", "un servidor específico dentro del directorio", "un conjunto de árboles de dominio con relaciones de confianza"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-051", "pregunta": "que  licencia de cliente de Microsoft  permiten a un usuario en particular acceder a \ncualquiera de los OSE administrados desde cualquier dispositivo", "respuestas": ["CAL de usuario", "ML de usuario", "ML por OSE", "CAL de dispositivo"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-052", "pregunta": "que  licencia de cliente de Microsoft  van ligadas a los propios usuarios, los cuales podrán utilizarlas en cualquier dispositivo de la organización", "respuestas": ["CAL de usuario", "ML de usuario", "ML de dispositivo", "ML de usuario"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-053", "pregunta": "cual de los siguientes protocolos NO envia datos en texto plano?", "respuestas": ["SSH", "Telnet", "todas son correctas"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-054", "pregunta": "Cual es un sistema de encriptación asimétrico", "respuestas": ["RSA y ECC", "AES Y ECC", "3DES Y RSA", "RSA Y AES"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-055", "pregunta": "Que es lo que permite tener una alta disponibilidad en la granja de servidores?", "respuestas": ["agente de conexión", "agente de recursos", "agente de sesión", "ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-056", "pregunta": "función principal de una impresora lógica ", "respuestas": ["configurar las colas de impresión compartidas por grupos de usuario", "configurar los ajustes de los trabajos y dirigirlos a diferentes impresoras fisicas", "satisfacer las necesidades de impresión de grupos de usuarios especificos", "todas son correctas"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-057", "pregunta": "cual es la capacidad máxima del esquema de particiones GPT", "respuestas": ["525 bytes", "18 exabytes", "128 bytes", "525 TB"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-058", "pregunta": "que operador en bash se utiliza para comparar si un valor es menor o igual a otro?", "respuestas": ["-le", "-eq", "-ne", "-ge"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-059", "pregunta": "que herramienta permite calcular la nota media entre dos valores en un script de bash", "respuestas": ["tail", "grep", "sed", "awk"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-060", "pregunta": "que archivo utiliza BOOTMGR para almacenar la configuración de arranque?", "respuestas": ["SYSTEM32", "BCD", "boot.ini", "GRUB"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-061", "pregunta": "que tipo de archivos utiliza UEFI y BIOS en la partición ESP?", "respuestas": ["FAT32", "NTFS", "EXT4", "HFS+"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-062", "pregunta": "que se necesita para que un script bash sea ejecutable?", "respuestas": ["cambiar sus permisos con chmod", "moverlo al directorio /bin", "renombrarlo con extension .exe", "usar el comando exec al lanzarlo"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-063", "pregunta": "que significa que SSH sea más seguro que telnet", "respuestas": ["SSH requiere menos recursos que Telnet", "SSH cifra los datos, mientras que tenlent los envia en texto plano", "SSH funciona unicamente en redes privadas", "SSH utiliza una interfaz gráfica mientras que telnet es solo por consola"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-064", "pregunta": "que sistena de archivos de Windows permite manejar discos con una capacidad maxima de 512 TB", "respuestas": ["FAT32", "exFAT", "ReFS", "NTFS"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-065", "pregunta": "Como se listan los paquetes instalados en LINUX", "respuestas": ["apt list --installed", "sudo list -- uninstalled", "apt list", "list --instaled"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-066", "pregunta": "Cual es la tipología de LDAP?", "respuestas": ["Estrella", "Malla", "arbol", "circular"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-067", "pregunta": "procesos activos en un árbol", "respuestas": ["pstree", "tree", "cmdtree", "ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-068", "pregunta": "Cual es la licencia que se le aplica a un usuario itinerante?", "respuestas": ["CAL de dispositivo", "CAL de usuario", "ML de usuario", "ML de dispositivo"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-069", "pregunta": "que unidad  está  diseñada principalmente para su uso en memorias flash", "respuestas": ["exFAT", "FAT32", "NTFS", "NFS"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-070", "pregunta": "Que hace el siguiente código teniendo en cuenta que la nota de ciencias es 7 y la nota de letras es 8\n #!/bin/bash\n #Obtener la nota media\n echo -n \"Nota ciencias: \"\n read ciencias\n echo -n \"Nota letras: \"\n read letras\n media=$(awk -v a=$ciencias -v b=$letras  \n   'BEGIN { print ((a + b) / 2) }')", "respuestas": ["7", "7,5", "Devuelve error", "8"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-071", "pregunta": "Que hace el siguiente código teniendo en cuenta que la nota de ciencias es 7 y la nota de letras es 8:\n #!/bin/bash\n #Obtener la nota media\n echo -n \"Nota ciencias: \"\n read ciencias\n echo -n \"Nota letras: \"\n read letras\n media2=$((($ciencias + $letras) / 2))\n echo \"Nota media (entero):\" $media2", "respuestas": ["7", "7´5", "8", "Devuelve error"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-072", "pregunta": "cual es la respuesta correcta sobre este código siendo numero=7\n\n#!/bin/bash\n\n#Verificar si el número es pas o impar\nif ((numero%2==)); then\necho \"El número $numero es par\"\nelse\necho \"El numero $numero es impar\"\nfi\n", "respuestas": ["El numero es impar", "El numero es par", "El código da error", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-073", "pregunta": "herramienta que ofrece instrucciones para depurar scripts de Bash de manera interactiva", "respuestas": ["Bash Debugger (bashdb) y para ejecutarla utilizaremos la sentencia  bashdb script.sh.", "Bash Debugger (bashdb) y para ejecutarla utilizaremos la sentencia  bashdb script.exe.", "Ninguna es correcta", "Bash Debug (bashdb) y para ejecutarla utilizaremos la sentencia  script.sh."], "correcta": 0},
        {"id": "aso-preparacion-examen-original-074", "pregunta": "Que comando en Linux  examina una unidad en busca de errores e intenta repararlos?", "respuestas": ["chkdsk", "fsck", "mv-e", "chattr"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-075", "pregunta": "Que significa \"cn\" en  un servicio de directorio LDAP?", "respuestas": ["nombre común (common name)", "componente de nombre (component name)", "Ninguna es correcta", "Componente de dominio (domain component)"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-076", "pregunta": "¿En qué consiste la resolución inversa de nombres?", "respuestas": ["A partir del nombre de anfitrión se obtiene su dirección IP.", "El nombre de anfitrión se obtiene a partir del servidor de nombres (NS)", "A partir del registro AAAA se obtiene el nombre del anfitrión", "A partir de una dirección IP se obtiene el nombre del anfitrión."], "correcta": 3},
        {"id": "aso-preparacion-examen-original-077", "pregunta": "que sentencia hay que poner en linux  a la directiva de acceso al servidor, lo cual permitirá ser administrado en remoto en CUPS\n", "respuestas": ["Allow from all", "allow", "Order allow", "Order allow all"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-078", "pregunta": "que hace el Maestro de infraestructura", "respuestas": ["se encarga de actualizar las referencias de objeto en su dominio que apuntan a un objeto en otro \ndominio", "asigna bloques de identificadores relativos (RID) a cada controlador de dominio que exista en un \ndominio dado", "este maestro lleva el registro de todos los dominios y particiones del directorio en la jerarquía del \nbosque", "este maestro lleva el registro de todos los dominios y particiones del directorio en la jerarquía del \nbosque"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-079", "pregunta": "Cuál es el protocolo que utiliza algoritmos de encriptación asimétrica para el intercambio de claves y firmas digitales?", "respuestas": ["TLS", "IPSec", "WPA2", "RDP"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-080", "pregunta": "cual es el primer paso para configurar un servidor DHCP en Windows Server según el documento?", "respuestas": ["confirmar las credenciales del usuario en Autorización del asistente", "agregar las características sugeridas por el asistente al servidor DHCP", "establecer la duración de las concesiones de las direcciones IP", "Asegurar que se ha configurado correctamente el enrutamiento"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-081", "pregunta": "que herramienta permite gestionar las unidades de systemd a través de la terminal?", "respuestas": ["chkservice", "systemctl-gui", "serviceui", "sysmanager"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-082", "pregunta": "En Linux, ¿qué sistema de archivos es conocido por su capacidad de journaling?", "respuestas": ["exFAT", "ext4", "ReiserFS", "XFS"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-083", "pregunta": "¿Cuál es el comando para ejecutar un programa en Windows con una prioridad por encima de la normal?", "respuestas": ["START /ABOVENORMAL programa", "\nRUN /HIGH programa", "EXECUTE /PRIORITYHIGH programa", "LAUNCH /ABOVE programa"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-084", "pregunta": "¿Qué comando en PowerShell se utiliza para obtener la lista de procesos en ejecución?", "respuestas": ["Get-Process", "\nList-Process", "\nShow-ProcessList", "\nProcess-Get"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-085", "pregunta": "¿Qué sistema de administración de servicios utiliza la mayoría de las distribuciones de Linux actualmente?", "respuestas": ["Init", "System V", "systemd", "\nUpstart"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-086", "pregunta": "¿Cómo se habilita un servicio para que inicie durante el arranque en Systemd?", "respuestas": ["systemctl enable [service]", "\nsystemctl start [service]", "\ninitctl [service] enable", "\ninitctl enable [service"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-087", "pregunta": "¿Para qué se utiliza systemctl set-default graphical.target en Linux?", "respuestas": ["Para establecer el nivel de ejecución en modo gráfico.", "\nPara iniciar el servidor gráfico X.", "\nPara instalar el entorno gráfico.", "\nPara actualizar el sistema gráfico"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-088", "pregunta": "¿Qué tecnología se utiliza para cifrar los datos entre el navegador del usuario y los servidores web?", "respuestas": ["IPSec", "TLS/SSL", "\nAES", "\nWPA2"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-089", "pregunta": "¿Cuál es la función del comando vncserver en Linux?", "respuestas": ["Instalar el servidor VNC", "Desinstalar el servidor VNC", "Configurar las opciones de VNC", "\nCerrar una sesión de VNC"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-090", "pregunta": "¿Qué archivo se modifica para configurar las directivas de grupo para WSUS en un controlador de dominio?", "respuestas": ["server_manager.msc", "gpmc.msc", "group_policy.conf", "\nwsus.config"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-091", "pregunta": "¿Qué componente de RDS proporciona acceso seguro a clientes fuera de la red corporativa sin VPN?", "respuestas": ["Acceso web a Escritorio remoto", "Host de sesión de Escritorio remoto", "Puerta de enlace de Escritorio remoto", "Agente de conexión a Escritorio remoto\n\n"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-092", "pregunta": "¿Qué característica de los servidores de aplicaciones reduce la carga del servidor mejorando los tiempos de respuesta?", "respuestas": ["Agrupación de conexiones", "Caché de datos", "Seguridad", "\nAgrupación de recursos"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-093", "pregunta": "¿Qué característica de Apache Tomcat permite replicar sesiones y gestionar el despliegue de granjas de servidores?", "respuestas": ["Soporte para Servlets", "Cifrado de datos", "Servidor HTTP", "Soporte de clústeres"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-094", "pregunta": "¿Qué comando permite agregar una impresora de red en Windows mediante PowerShell?", "respuestas": ["Add-NetworkPrinter", "Add-Printer", "New-PrinterConnection ", "Set-PrinterNetwork"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-095", "pregunta": "¿Cómo se activa la administración remota en CUPS?", "respuestas": ["setcups --admin-remote", "cupsctl --enable-remote", "sudo cupsctl --remote-admin", "cupsconfig --remote-access\n"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-096", "pregunta": "¿Qué comando se usa en Linux para reiniciar el servicio CUPS?", "respuestas": ["restart cups", "sudo systemctl restart cups.service", "cups --restart", "service cups restart"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-097", "pregunta": "¿Cuál es el comando para ver el estado de las colas de impresión en Linux?", "respuestas": ["printstatus ", "cupsstatus ", "cupsstat ", "lpstat "], "correcta": 3},
        {"id": "aso-preparacion-examen-original-098", "pregunta": "¿Qué protocolo de impresión de código abierto es utilizado por Unix y Linux? ", "respuestas": ["LPR", "IPP", "CUPS", "SMB"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-099", "pregunta": "¿Qué comando LDAP permite agregar una nueva entrada al directorio?", "respuestas": ["ldapmodify", "ldapadd", "ldapdelete", "ldapseek"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-100", "pregunta": "¿Qué característica permite el esquema en un servicio de directorio?", "respuestas": ["Limitar el número de usuarios en el directorio", "Configurar los dispositivos de hardware en la red\n", "Establecer las convenciones de nomenclatura, clases de objetos y atributos", "Definir las políticas de red únicamente"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-101", "pregunta": "¿Para qué se utiliza principalmente el protocolo LDAP?", "respuestas": ["Para la navegación web segura", "Para el envío de correos electrónicos", "Para la transmisión de archivos", "Para la gestión de servicios de directorio"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-102", "pregunta": "¿Qué permite almacenar y administrar un servicio de directorio?", "respuestas": ["Exclusivamente la configuración de red", "Información sobre la estructura, los ordenadores, los usuarios y otros recursos de una red", "Únicamente las políticas de seguridad de la red", "Detalles de configuración del hardware solamente"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-103", "pregunta": "¿Cuál es el primer paso para configurar un servidor DHCP en Windows Server según el documento?", "respuestas": ["Confirmar las credenciales del usuario en Autorización del asistente", "Asegurar que se ha configurado correctamente el enrutamiento", "Establecer la duración de las concesiones de las direcciones IP", "Agregar características sugeridas por el asistente al Servidor DHCP"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-104", "pregunta": "¿Cuál es el comando para instalar el cliente NFS en Windows mediante PowerShell?", "respuestas": ["Install-WindowsFeature NFS-Client", "Set-NfsClientConfiguration -Installation", "Enable-WindowsOptionalFeature -FeatureName NFS", "Install-WindowsFeature NFS-Service"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-105", "pregunta": "¿En qué archivo se especifican los sistemas de archivos que se exportarán a los clientes NFS en Linux?", "respuestas": ["/etc/network/interfaces", "/etc/fstab", "/etc/nfs.conf", "/etc/exports"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-106", "pregunta": "¿Qué protocolo de impresión de código abierto es utilizado por Unix y Linux?", "respuestas": ["LPR", "CUPS", "SMB", "IPP"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-107", "pregunta": "¿Cómo se añade un usuario nuevo en Active Directory usando PowerShell?", "respuestas": ["Add-ADUser", "New-ADUser", "Set-ADUser", "Create-ADUser"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-108", "pregunta": "¿Qué cmdlet de PowerShell se utiliza para obtener información relevante acerca del proceso de carga de los módulos que utilicemos?", "respuestas": ["Load-Module", "Add-Module", "Enable-Module", "Import-Module"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-109", "pregunta": "¿Qué característica distingue a Windows PowerShell de otros shells de línea de comandos?", "respuestas": ["Está orientado a objetos", "No permite la ejecución de scripts", "No soporta cmdlets", "Está basado únicamente en comandos de texto plano"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-110", "pregunta": "¿Qué sentencia en PowerShell empleamos para el manejo de casos?", "respuestas": ["switch", "while", "for", "if"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-111", "pregunta": "¿Qué hace la orden \"trap\" en Bash", "respuestas": ["Finaliza la ejecución del script.", "Configura un manejador de señales para ejecutar una orden específica cuando se reciba una señal determinada.", "Captura la salida de una orden y la guarda en una variable.", "Ejecuta un bucle infinito."], "correcta": 1},
        {"id": "aso-preparacion-examen-original-112", "pregunta": "¿Cuál es la función de la herramienta Wmic?", "respuestas": [" Mostrar las variables del sistema.", " Proporcionar la versión actual de Windows", " Obtener numerosos datos del sistema en Windows.", "Proporcionar información general acerca del sistema en Linux"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-113", "pregunta": "¿Qué papel desempeña el agente de un servicio de directorio?", "respuestas": ["Responde a las solicitudes de los clientes y actualiza el directorio si hay cambios.", " Recupera información del directorio y permite editar los datos de las entradas.", "Se encarga de autenticar a los usuarios en el directorio.", "Gestiona los atributos que pueden utilizarse en el directorio."], "correcta": 0},
        {"id": "aso-preparacion-examen-original-114", "pregunta": "Qué es una lista de control  de acceso?", "respuestas": ["Un listado de usuarios que pueden ingresar en el directorio", " Una base de datos donde se van añadiendo los usuarios que ingresan al directorio.", "Un mecanismo para definir los permisos sobre los objetos del directorio.", " Un objeto del directorio donde se definen las directivas de contraseñas"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-115", "pregunta": "que hace Systemctl --failed", "respuestas": ["obtener un listado de exclusivamente aquellas unidades que hubieran dado error", " habilitar una unidad seguido del nombre de dicha unidad", "conocer el estado de un servicio", " saber si un servicio en particular está habilitado o no"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-116", "pregunta": "Que se usa para compartir carpetas en dominios windows bajo el mismo nombre?", "respuestas": ["NFS", "SAMBA", "DFS", "NTFS"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-117", "pregunta": "caga de demonios sin grupo", "respuestas": ["systemd", "system V", "Upstart", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-118", "pregunta": "Que imprimiria  por consola el siguiente código\n\n$n=7\n$modulo=SistemasSo_\n#echo $modulo+$n\necho $n + $modulo", "respuestas": ["SistemasSo_7", "7SistemasSo_", "El código da error", "No se ve nada por pantalla"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-119", "pregunta": "Que imprimiria  por consola el siguiente código\n\n$n=7\n$modulo=SistemasSo_\necho $modulo+$n\n#echo $n + $modulo", "respuestas": ["SistemasSo_7", "7SistemasSo_", "El código da error", "No se ve nada por pantalla"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-120", "pregunta": "En un escenario multisistema y multiplataforma, ¿cuál sería el principal beneficio de integrar un directorio único?", "respuestas": [" Optimizar el rendimiento global de la red.", "Garantizar la interoperabilidad de los sistemas.", "Proporcionar una interfaz de usuario única.", "Implementar un punto de entrada único a la red."], "correcta": 3},
        {"id": "aso-preparacion-examen-original-121", "pregunta": "Cual es el protocolo que nos permite conectarnos a un equipo de forma segura?", "respuestas": ["SSH", "TSL", "SSL", "RDP"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-122", "pregunta": "que scripts se usan para automatizar tareas rutinarias de mantenimiento y optimización del sistema", "respuestas": ["Mantenimiento del sistema", "Monitorización", "Rotación de registros", "Información del sistema"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-123", "pregunta": "Protocolo seguro para acceder a páginas web", "respuestas": ["HTTPS", "SFTP", "FTPS", "RDP"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-124", "pregunta": "Señale la respuesta incorrecta sobre TLS:", "respuestas": ["Antecesor de SSL", "Usado de manera universal en navegadores y correo electronico", "Usa certificados para autenticar el dispositivo", "Encripta los datos para proteger la comunicación de manera segura"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-125", "pregunta": "Propósito principal de una impresora lógica", "respuestas": ["Actuar como servidor de impresión", "Representar una impresora física", "Ninguna es correcta", " dirigir los trabajos a los dispositivos más adecuados independientemente de su naturaleza"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-126", "pregunta": "¿Qué sistema de archivos distribuido es utilizado en la plataforma Apache Hadoop?", "respuestas": ["Lustre", "HDFS", "GlusterFS", "Ceph"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-127", "pregunta": "¿Que protocolo cifra y autentica los paquetes IP, comúnmente utilizado en VPNs?", "respuestas": ["TLS", "SSL", "SSH", "IPsec"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-128", "pregunta": "¿Qué es winget?", "respuestas": ["Una orden para obtener actualizaciones en windows", "Una herramienta para la gestión de ventanas de aplicaciones en Linux", "Una herramienta para la gestión de paquetes de software en Windows", "Una orden para importar listas en windows"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-129", "pregunta": "¿Qué función tiene la partición ESP en sistemas EFI?", "respuestas": ["Ayuda a la compatibilidad con BIOS", "Almacenar el cargador de arranque", "provoca problemas de espacio", "evita tráfico en la red"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-130", "pregunta": "Cual es la función del BCD (Boot Configuration Data)?", "respuestas": ["Guarda la configuración de arranque", "Modifica las configuraciones", "Elimina configuraciones erroneas", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-131", "pregunta": "¿Cual de los siguientes no emplea niveles de ejecución?", "respuestas": ["systemd", "sys v", "Upstart", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-132", "pregunta": "¿Para que sirve un catálogo global de un directorio activo?", "respuestas": ["permite a los usuarios y las aplicaciones buscar objetos en un árbol de dominios", "contiene las definiciones formales de cada clase de objeto que se puede crear en un bosque", " cada nuevo dominio en un bosque establece automáticamente una relación de confianza bidireccional \nentre él y su dominio primario o padre.", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-133", "pregunta": "que hace rw en un NFS", "respuestas": ["Permite la escritura", "permite ejecución", "Permite ejecución y lectura", "Permite lectura y escritura"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-134", "pregunta": "¿Cuál es la extensión mas utilizada en entornos empresariales?", "respuestas": ["ext4", "ReFS", "NTFS", "FAT32"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-135", "pregunta": "¿ En qué estado atraviesa un proceso que está a la espera para ejecutarse cuando el procesador pueda asignarle recursos necesarios?", "respuestas": ["Preparado", "Bloqueado", "En ejecución", "Suspendido"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-136", "pregunta": "¿En qué estado atraviesa un proceso que no puede continuar con su ejecución hasta que un determinado recurso, como memoria o bus de comunicaciones esté disponible y le sea asignado?", "respuestas": ["Preparado", "Bloqueado", "En ejecución", "Suspendido"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-137", "pregunta": "¿Como podemos ver en Linux los procesos que se estén ejecutando con menor prioridad?", "respuestas": ["low", "top", "nice", "ps"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-138", "pregunta": "¿Cuál de las siguientes NO es una ventaja de utilizar el Escritorio remoto para servir aplicaciones?", "respuestas": ["Mayor consumo de recursos del servidor", "Seguridad reforzada", "Experiencia de usuario consistente", "Acceso web"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-139", "pregunta": "¿Qué se necesita para agregar un nuevo controlador de dominio a un dominio existente?", "respuestas": ["Una licencia de software específica", "Un certificado SSL", "Una configuración DNS correcta y credenciales de administrador del dominio", "Un nombre de usuario y contraseña de administrador de red"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-140", "pregunta": "¿Cómo se activa la administración remota en CUPS?", "respuestas": ["sudo cupsctl --remote-admin", "cupsctl --enable-remote", "setcups --admin-remote", "cupsconfig --remote-access"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-141", "pregunta": "¿Qué tecnología utiliza WPA2 para cifrar los datos transmitidos en redes Wi-Fi?", "respuestas": ["SSL", "AES", "TLS", "IPSec"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-142", "pregunta": "¿Cómo se pueden distribuir los programas incluidos en la lista RemoteApp a los clientes?", "respuestas": ["Mediante un archivo ZIP", "Usando un disco de instalación", " Por correo electrónico", "A través de un archivo RDP"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-143", "pregunta": "¿Cuál es el demonio empleado en Linux para implementar el servicio NFS?", "respuestas": ["nfsd", "exportfs", "daemon -nfs", "nfsdaemon"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-144", "pregunta": "¿Cual de las siguientes ordenes no se usan en BATCH?", "respuestas": ["  |", "  !", "  &", "  #"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-145", "pregunta": "¿Qué directorio contiene las configuraciones del sistema, los servicios y las aplicaciones para todas las cuentas de usuario?", "respuestas": ["/etc", "/home", "/var", "/usr"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-146", "pregunta": "¿Qué es una unidad organizativa en el contexto de un directorio activo?", "respuestas": ["Un protocolo de red", "Un grupo de usuarios o recursos dentro de un dominio ", "Una politica de seguridad específica", "Un dispositivo fisico de red"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-147", "pregunta": "¿Qué metodo se utiliza para la autenticación de usuarios en LDAP?", "respuestas": ["Credenciales de inicio de sesión", "Clave pública", "SSH", "SSL"], "correcta": 0},
        {"id": "aso-preparacion-examen-original-148", "pregunta": "¿Qué comando lista todos los archivos de unidad disponibles de Systemd?", "respuestas": ["list-units systemd", "units-- list systemd", "systemctl list-unit-files", "systemctl show-units"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-149", "pregunta": "¿Cuál es la función del Agente de conexión en una granja de servidores RDS?", "respuestas": ["Actualizar el sistema operativo de los servidores", "Administrar bases de datos", "Distribuir la carga y garantizar la disponibilidad de aplicaciones", "Monitorear el tráfico de red"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-150", "pregunta": "¿Qué permite las colecciones de sesiones en los Servicios de Escritorio remoto?", "respuestas": ["Limitar el acceso a internet", "Monitorizar el rendimiento del servidor en tiempo real", "Ejecutar comandos en PowerShell remotamente", "Abrir sesiones de escritorio remoto y actualizar aplicaciones"], "correcta": 3},
        {"id": "aso-preparacion-examen-original-151", "pregunta": "¿Cual de las siguientes características es nativas de los RDS?", "respuestas": ["Integración con aplicaciones empresariales", "Integración con el directorio activo", "Uso de complementos personalizados", "Técnicas de cifrado de datos"], "correcta": 1},
        {"id": "aso-preparacion-examen-original-152", "pregunta": "¿Cuales de los siguientes roles de servidor permite agregar nuevos servidores a un cluster?", "respuestas": ["Acceso web de escritorio remoto", "Host de sesion de escritorio remoto", "Agente de conexión a Escritorio remoto", "Administrador de licencias"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-153", "pregunta": "¿Cuál es el propósito de usar la orden \"contrab\" en Linux", "respuestas": ["Para cambiar la contraseña del usuario actual", "Para editar permisos de archivos y directorios", "Para programar la ejecución periodica de instrucciones o scripts", "Para listar el contenido de directorio"], "correcta": 2},
        {"id": "aso-preparacion-examen-original-154", "pregunta": "¿ Cuál NO es un problema mencionado en las redes heterogéneas?", "respuestas": ["Seguridad", "Velocidad de red", "Rendimiento", "Experiencia de usuario"], "correcta": 1}
      ]
    },
    {
      "id": "aso-administracion-asir-original",
      "asignaturaId": "aso",
      "titulo": "Administración de sistemas operativos - ASIR · JayCee",
      "descripcion": "Banco original de Daypo con la clave de corrección de su autor.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de JayCee",
        "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html"
      },
      "preguntas": [
        {"id": "aso-administracion-asir-original-001", "pregunta": "¿Cuál es la carpeta personal del usuario Superadministrador?", "respuestas": ["/root", "/svr", "/etc", "/boot"], "correcta": 0},
        {"id": "aso-administracion-asir-original-002", "pregunta": "¿Qué hace un Script que termina con : echo $nombre>> nombre.txt?", "respuestas": ["No pasa nada, es un comentario", "Ninguna es correcta", "Crea el archivo nombre.txt y guarda en él el valor de la variable", "Guarda el valor de la variable"], "correcta": 2},
        {"id": "aso-administracion-asir-original-003", "pregunta": "¿Qué directorio contiene los archivos ejecutables del usuario?", "respuestas": ["/etc", "/usr/etc", "/usr", "/usr/bin"], "correcta": 3},
        {"id": "aso-administracion-asir-original-004", "pregunta": "¿Qué subdirectorios contiene el directorio home?", "respuestas": ["~/.cache", "~/.config", "~/.local/bin", "Todas son correctas"], "correcta": 3},
        {"id": "aso-administracion-asir-original-005", "pregunta": "¿Cómo se lista archivos en Linux?", "respuestas": ["ls", "ps -e", "get", "top"], "correcta": 0},
        {"id": "aso-administracion-asir-original-006", "pregunta": "¿Qué servicio ofrece Microsoft que permite realizar actualizaciones?", "respuestas": ["WSUS(Windows Server Update Services)", "WMIC(Windows Management Instrumentation Command-line)", "Winsxs", "VNC(Virtual Network Computing)"], "correcta": 0},
        {"id": "aso-administracion-asir-original-007", "pregunta": "¿Qué hace el comando grep en Linux?", "respuestas": ["Muestra las líneas que cumplen una determinada condición", "Muestra una determinada columna", "Permite ordenar datos", "Muestra las n últimas líneas de un archivo"], "correcta": 0},
        {"id": "aso-administracion-asir-original-008", "pregunta": "¿Cuál es el protocolo en el servidor de aplicaciones?", "respuestas": ["HTTP/HTTPS", "SFT", "FTP", "FTPS"], "correcta": 0},
        {"id": "aso-administracion-asir-original-009", "pregunta": "¿Cuántos servidores se necesitan como mínimo para una granja de servidores?", "respuestas": ["2", "3", "4", "5"], "correcta": 1},
        {"id": "aso-administracion-asir-original-010", "pregunta": "¿Cuál es el puerto que utiliza el protocolo IPP?", "respuestas": ["631", "3389", "515", "445"], "correcta": 0},
        {"id": "aso-administracion-asir-original-011", "pregunta": "¿Qué puerto utiliza el protocolo LPD?", "respuestas": ["515", "631", "445", "139"], "correcta": 0},
        {"id": "aso-administracion-asir-original-012", "pregunta": "¿Cuál es el puerto predeterminado para compartir impresoras en Windows utilizando el protocolo SMB?", "respuestas": ["515", "631", "445", "338"], "correcta": 2},
        {"id": "aso-administracion-asir-original-013", "pregunta": "¿Cómo se llama a otro archivo Batch en Windows?", "respuestas": ["ECHO", "REM", "CALL", "CLS"], "correcta": 2},
        {"id": "aso-administracion-asir-original-014", "pregunta": "¿Cuál de los siguientes cmdlets se utiliza en Powershell para obtener un valor introducido por el usuario?", "respuestas": ["Read-Content", "Get-Host", "Read-Host", "Get-Content"], "correcta": 2},
        {"id": "aso-administracion-asir-original-015", "pregunta": "¿Cuál es la unidad básica que utiliza el sistema operativo para asignar el uso del procesador?", "respuestas": ["Hilo", "Tubería", "Proceso", "Multithreading"], "correcta": 0},
        {"id": "aso-administracion-asir-original-016", "pregunta": "¿Qué comando se utiliza para crear un par de claves RSA en Linux?", "respuestas": ["ssh-keygen", "list keys", "ssd-keys", "get-keygen"], "correcta": 0},
        {"id": "aso-administracion-asir-original-017", "pregunta": "¿Cuántas particiones podemos crear, como máximo, en un disco con sistema GPT?", "respuestas": ["128", "4", "18", "No existe"], "correcta": 0},
        {"id": "aso-administracion-asir-original-018", "pregunta": "¿Cuántas particiones podemos crear, como máximo, en un disco con sistema MBR?", "respuestas": ["128", "4", "18", "No existe"], "correcta": 1},
        {"id": "aso-administracion-asir-original-019", "pregunta": "¿Qué comando permite copiar un directorio completo en Linux?", "respuestas": ["mv ", "-r ", "copy", "cp -r"], "correcta": 3},
        {"id": "aso-administracion-asir-original-020", "pregunta": "¿Cuál es el protocolo de escritorio remoto?", "respuestas": ["3389", "5223", "5155", "8742"], "correcta": 0},
        {"id": "aso-administracion-asir-original-021", "pregunta": "¿Qué comando se utiliza para detener un proceso en PowerShell?", "respuestas": ["Stop-Process", "Delete-Process", "Stop", "End-Process"], "correcta": 0},
        {"id": "aso-administracion-asir-original-022", "pregunta": "¿Qué es un \"bosque\" en el contexto de los servicios de directorio?", "respuestas": ["Una política de seguridad", "Un servidor específico dentro del directorio", "Un tipo de dato almacenado en el directorio", "Un conjunto de árboles de dominio con relaciones de confianza"], "correcta": 3},
        {"id": "aso-administracion-asir-original-023", "pregunta": "¿Qué licencia de cliente de Microsoft permite a un usuario en particular acceder a cualquiera de los OSE administrados desde cualquier dispositivo?", "respuestas": ["CAL de usuario", "ML de usuario", "ML por OSE ", "CAL de dispositivo"], "correcta": 0},
        {"id": "aso-administracion-asir-original-024", "pregunta": "¿Qué licencia de cliente de Microsoft van ligadas a los propios usuarios, los cuales pueden utilizarlas en cualquier dispositivo de la organización?", "respuestas": ["CAL de usuario", "ML de usuario", "ML por OSE ", "ML de dispositivo"], "correcta": 0},
        {"id": "aso-administracion-asir-original-025", "pregunta": "¿Cuál es un sistema de encriptación asimétrico?", "respuestas": ["RSA y ECC", "AES Y ECC", "3DES Y RSA", "RSA Y AES"], "correcta": 0},
        {"id": "aso-administracion-asir-original-026", "pregunta": "¿Cuál es la capacidad máxima del esquema de particiones GPT?", "respuestas": ["18 exabytes", "128 bytes", "525 TB", "525 bytes"], "correcta": 0},
        {"id": "aso-administracion-asir-original-027", "pregunta": "¿Qué archivo utiliza BOOTMGR para almacenar la configuración de arranque?", "respuestas": ["SYSTEM32", "BCD", "boot.ini", "GRUB"], "correcta": 1},
        {"id": "aso-administracion-asir-original-028", "pregunta": "¿Qué sistema de archivos utiliza la partición EFI (ESP) requerida por UEFI?", "respuestas": ["FAT32", "NTFS", "EXT4", "HFS+"], "correcta": 0},
        {"id": "aso-administracion-asir-original-029", "pregunta": "¿Qué significa que SSH sea más seguro que Telnet?", "respuestas": ["SSH requiere menos recursos que Telnet", "SSH cifra los datos, mientras que Telnet los envía en texto plano", "SSH funciona únicamente en redes privadas", "SSH utiliza una interfaz"], "correcta": 1},
        {"id": "aso-administracion-asir-original-030", "pregunta": "¿Cuál es la tipología de LDAP?", "respuestas": ["Malla", "Estrella", "Árbol", "Circular"], "correcta": 2},
        {"id": "aso-administracion-asir-original-031", "pregunta": "¿Cuál es la licencia que se le aplica a un usuario itinerante?", "respuestas": ["CAL de dispositivo", "CAL de usuario", "ML de usuario", "ML de dispositivo"], "correcta": 1},
        {"id": "aso-administracion-asir-original-032", "pregunta": "¿Qué comando en Linux examina una unidad en busca de errores e intenta repararlos?", "respuestas": ["chkdsk", "mv-e", "fsck", "chattr"], "correcta": 2},
        {"id": "aso-administracion-asir-original-033", "pregunta": "¿En qué consiste la resolución inversa de nombres?", "respuestas": ["A partir del nombre de anfitrión se obtiene su dirección IP", "El nombre de anfitrión se obtiene a partir del servidor de nombres (NS)", "A partir del registro AAAA se obtiene el nombre del anfitrión", "A partir de una dirección IP se obtiene el nombre del anfitrión"], "correcta": 3},
        {"id": "aso-administracion-asir-original-034", "pregunta": "¿Qué sistema de archivos es conocido en Linux por su capacidad de journaling?", "respuestas": ["exFAT", "ext4", "ReiserFS", "XFS"], "correcta": 1},
        {"id": "aso-administracion-asir-original-035", "pregunta": "¿Qué comando en PowerShell se utiliza para obtener la lista de procesos en ejecución?", "respuestas": ["List-Process", "Get-Process", "Show-ProcessList", "Process-Get"], "correcta": 1},
        {"id": "aso-administracion-asir-original-036", "pregunta": "¿Cuál es la función del comando vncserver en Linux?", "respuestas": ["Instalar el servidor VNC", "Desinstalar el servidor VNC", "Configurar las opciones de VNC", "Cerrar una sesión de VNC"], "correcta": 2},
        {"id": "aso-administracion-asir-original-037", "pregunta": "¿Qué característica de los servidores de aplicaciones reduce la carga del servidor mejorando los tiempos de respuesta?", "respuestas": ["Agrupación de conexiones", "Caché de datos", "Seguridad", "Agrupación de recursos"], "correcta": 1},
        {"id": "aso-administracion-asir-original-038", "pregunta": "¿Qué característica de Apache Tomcat permite replicar sesiones y gestionar el despliegue de granjas de servidores?", "respuestas": ["Soporte para Servlets", "Cifrado de datos", "Servidor HTTP", "Soporte de clústeres"], "correcta": 3},
        {"id": "aso-administracion-asir-original-039", "pregunta": "¿Cuál es el comando para ver el estado de las colas de impresión en Linux?", "respuestas": ["printstatus", "cupsstatus", "cupsstat", "lpstat"], "correcta": 3},
        {"id": "aso-administracion-asir-original-040", "pregunta": "¿Qué protocolo de impresión de código abierto es utilizado por Unix y Linux?", "respuestas": ["LPR", "IPP", "CUPS", "SMB"], "correcta": 1},
        {"id": "aso-administracion-asir-original-041", "pregunta": "¿Qué permite almacenar y administrar un servicio de directorio?", "respuestas": ["Exclusivamente la configuración de red", "Información sobre la estructura, los ordenadores, los usuarios y otros recursos de una red", "Únicamente las políticas de seguridad de la red", "Detalles de configuración del hardware solamente"], "correcta": 1},
        {"id": "aso-administracion-asir-original-042", "pregunta": "¿Cuál es el primer paso para configurar un servidor DHCP en Windows Server según el documento?", "respuestas": ["Confirmar las credenciales del usuario en Autorización del asistente", "Asegurar que se ha configurado correctamente el enrutamiento", "Establecer la duración de las concesiones de las direcciones IP", "Agregar características sugeridas por el asistente al Servidor DHCP"], "correcta": 1},
        {"id": "aso-administracion-asir-original-043", "pregunta": "¿En qué archivo se especifican los sistemas de archivos que se exportarán a los clientes NFS en Linux?", "respuestas": ["/etc/network/interfaces", "/etc/exports", "/etc/nfs.conf", "/etc/fstab"], "correcta": 1},
        {"id": "aso-administracion-asir-original-044", "pregunta": "¿Cómo se añade un usuario nuevo en Active Directory usando PowerShell?", "respuestas": ["New-ADUser", "Add-ADUser", "Set-ADUser", "Create-ADUser"], "correcta": 0},
        {"id": "aso-administracion-asir-original-045", "pregunta": "¿Qué sentencia en PowerShell empleamos para el manejo de casos?", "respuestas": ["switch", "while", "for", "if"], "correcta": 0},
        {"id": "aso-administracion-asir-original-046", "pregunta": "¿Qué papel desempeña el agente de un servicio de directorio?", "respuestas": ["Responde a las solicitudes de los clientes y actualiza el directorio si hay cambios.", "Recupera información del directorio y permite editar los datos de las entradas.", "Se encarga de autenticar a los usuarios en el directorio.", "Gestiona los atributos que pueden utilizarse en el directorio."], "correcta": 0},
        {"id": "aso-administracion-asir-original-047", "pregunta": "¿Qué es una lista de control de acceso?", "respuestas": ["Un listado de usuarios que pueden ingresar en el directorio.", "Un listado de usuarios que pueden ingresar en el directorio.", "Un mecanismo para definir los permisos sobre los objetos del directorio.", "Un objeto del directorio donde se definen las directivas de contraseñas."], "correcta": 2},
        {"id": "aso-administracion-asir-original-048", "pregunta": "¿Qué se usa para compartir carpetas en dominios Windows bajo el mismo nombre?", "respuestas": ["NFS", "SAMBA", "DFS", "NTFS"], "correcta": 2},
        {"id": "aso-administracion-asir-original-049", "pregunta": "¿Cuál es el protocolo seguro para acceder a páginas web?", "respuestas": ["HTTPS", "SFTP ", "FTPS", "RDP"], "correcta": 0},
        {"id": "aso-administracion-asir-original-050", "pregunta": "¿Qué sistema de archivos distribuido es utilizado en la plataforma Apache Hadoop?", "respuestas": ["Lustre", "HDFS", "GlusterFS", "Ceph"], "correcta": 1},
        {"id": "aso-administracion-asir-original-051", "pregunta": "¿Qué es Winget?", "respuestas": ["Una orden para obtener actualizaciones en Windows", "Una herramienta para la gestión de ventanas de aplicaciones en Linux", "Una herramienta para la gestión de paquetes de software en Windows", "Una orden para importar listas en Windows"], "correcta": 2},
        {"id": "aso-administracion-asir-original-052", "pregunta": "¿Qué función tiene la partición ESP en sistemas EFI?", "respuestas": ["Ayuda a la compatibilidad con BIOS", "Almacenar el cargador de arranque", "Provoca problemas de espacio", "Evita tráfico en la red"], "correcta": 1},
        {"id": "aso-administracion-asir-original-053", "pregunta": "¿Cuál es la función del BCD (Boot Configuration Data)?", "respuestas": ["Guarda la configuración de arranque", "Modifica las configuraciones", "Elimina configuraciones erróneas", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-administracion-asir-original-054", "pregunta": "¿Para que sirve un catálogo global de un directorio activo?", "respuestas": ["Permite a los usuarios y las aplicaciones buscar objetos en un árbol de dominios.", "Contiene las definiciones formales de cada clase de objeto que se puede crear en un bosque.", "Cada nuevo dominio en un bosque establece automáticamente una relación de confianza bidireccional entre él y su dominio primario o padre.", "Ninguna es correcta."], "correcta": 0},
        {"id": "aso-administracion-asir-original-055", "pregunta": "¿Cuál es la extensión mas utilizada en entornos empresariales?", "respuestas": ["ext4", "ReFS", "NTFS", "FAT32"], "correcta": 1},
        {"id": "aso-administracion-asir-original-056", "pregunta": "¿Cómo podemos ver en Linux los procesos que se estén ejecutando con menor prioridad?", "respuestas": ["low", "top", "nice", "ps"], "correcta": 2},
        {"id": "aso-administracion-asir-original-057", "pregunta": "¿Cuál de las siguientes es una desventaja de utilizar el Escritorio remoto para servir aplicaciones?", "respuestas": ["Mayor consumo de recursos del servidor", "Seguridad reforzada", "Experiencia de usuario consistente", "Acceso web"], "correcta": 0},
        {"id": "aso-administracion-asir-original-058", "pregunta": "¿Qué tecnología utiliza WPA2 para cifrar los datos transmitidos en redes Wi-Fi?", "respuestas": ["SSL", "AES", "TLS", "IPSec"], "correcta": 1},
        {"id": "aso-administracion-asir-original-059", "pregunta": "¿Cuál es el demonio empleado en Linux para implementar el servicio NFS?", "respuestas": ["nfsd", "exportfs", "daemon -nfs", "nfsdaemon"], "correcta": 0},
        {"id": "aso-administracion-asir-original-060", "pregunta": "¿Cuál de las siguientes ordenes no se usan en BATCH?", "respuestas": ["|", "!", "&", "#"], "correcta": 3},
        {"id": "aso-administracion-asir-original-061", "pregunta": "¿Qué directorio contiene las configuraciones del sistema, los servicios y las aplicaciones para todas las cuentas de usuario?", "respuestas": ["/etc", "/home", "/var", "/usr"], "correcta": 0},
        {"id": "aso-administracion-asir-original-062", "pregunta": "¿Qué comando lista todos los archivos de unidad disponibles de Systemd?", "respuestas": ["list-units", "systemd units-- list", "systemctl list-unit-files", "systemctl show-units"], "correcta": 2},
        {"id": "aso-administracion-asir-original-063", "pregunta": "¿Qué permite las colecciones de sesiones en los Servicios de Escritorio remoto?", "respuestas": ["Limitar el acceso a internet", "Monitorizar el rendimiento del servidor en tiempo real", "Ejecutar comandos en PowerShell remotamente", "Abrir sesiones de escritorio remoto y utilizar aplicaciones"], "correcta": 3},
        {"id": "aso-administracion-asir-original-064", "pregunta": "¿Cuál de las siguientes características es nativas de los RDS?", "respuestas": ["Integración con aplicaciones empresariales", "Integración con el directorio activo", "Uso de complementos personalizados", "Técnicas de cifrado de datos"], "correcta": 1},
        {"id": "aso-administracion-asir-original-065", "pregunta": "¿Cuál no es un desafío en las redes heterogéneas?", "respuestas": ["Seguridad", "Velocidad de red", "Rendimiento", "Experiencia de usuario"], "correcta": 1},
        {"id": "aso-administracion-asir-original-066", "pregunta": "¿Qué protocolo cifra y autentica los paquetes IP, comúnmente utilizado en VPNs?", "respuestas": ["SSL", "SSH", "TLS", "IPSec"], "correcta": 3},
        {"id": "aso-administracion-asir-original-067", "pregunta": "¿Qué sistema de archivos de Windows permite manejar discos con una capacidad máxima de 512 TB?", "respuestas": ["exFAT", "NTFS", "FAT32", "ReFS"], "correcta": 0},
        {"id": "aso-administracion-asir-original-068", "pregunta": "¿Qué comando se usa en Linux para cambiar el nivel de ejecución a modo monousuario?", "respuestas": ["runlevel 1", "changelevel 1", "levelset --mode=single", "init 1"], "correcta": 3},
        {"id": "aso-administracion-asir-original-069", "pregunta": "¿Para qué se utiliza el protocolo LDIF en LDAP?", "respuestas": ["Para la autenticación de usuarios", "Para la replicación de datos ", "Para la importación y exportación de datos", "Para el cifrado de datos"], "correcta": 2},
        {"id": "aso-administracion-asir-original-070", "pregunta": "¿Qué acción realiza el comando kill -9 en Linux?", "respuestas": ["Reinicia un proceso", "Pausa un proceso", "Finaliza un proceso de manera forzada", "Muestra información sobre un proceso"], "correcta": 2},
        {"id": "aso-administracion-asir-original-071", "pregunta": "¿Qué es una unidad organizativa en el contexto de un directorio activo?", "respuestas": ["Un protocolo de red", "Un dispositivo físico de red", "Un grupo de usuarios o recursos dentro de un dominio", "Una política de seguridad específica"], "correcta": 2},
        {"id": "aso-administracion-asir-original-072", "pregunta": "¿Qué estructura utiliza Linux para montar sistemas de archivos de red como NFS?", "respuestas": ["MBR", "BIOS", "VFS", "UEFI"], "correcta": 2},
        {"id": "aso-administracion-asir-original-073", "pregunta": "¿Qué herramienta en Windows devuelve la lista de procesos en ejecución?", "respuestas": ["Sc", "Tasklist/ Get-Process", "Taskkill", "Start/ Start-Process"], "correcta": 1},
        {"id": "aso-administracion-asir-original-074", "pregunta": "¿Qué característica distingue al sistema de archivos NTFS de FAT32?", "respuestas": ["Uso exclusivo en memorias flash", "Compatibilidad con discos de hasta 2 TB", "Transaccionalidad y seguridad", "Formato antiguo sin actualizaciones recientes"], "correcta": 2},
        {"id": "aso-administracion-asir-original-075", "pregunta": "¿Para qué se utiliza principalmente el protocolo LDAP?", "respuestas": ["Para la transmisión de archivos", "Para el envío de correos electrónicos", "Para la gestión de servicios de directorio", "Para la navegación web segura"], "correcta": 2},
        {"id": "aso-administracion-asir-original-076", "pregunta": "¿Qué se necesita para agregar un nuevo controlador de dominio a un dominio existente?", "respuestas": ["Un certificado SSL", "Un nombre de usuario y contraseña de administrador de red", "Una configuración DNS correcta y credenciales de administrador del dominio", "Una licencia de software específica"], "correcta": 2},
        {"id": "aso-administracion-asir-original-077", "pregunta": "¿Cuál es la función de la herramienta Wmic en Windows?", "respuestas": ["Configurar actualizaciones", "Obtener datos del sistema", "Particionar discos duros", "Instalar controladores"], "correcta": 1},
        {"id": "aso-administracion-asir-original-078", "pregunta": "¿Qué comando en Linux muestra todos los procesos en ejecución ordenados por PID?", "respuestas": ["ls -l", "grep -e", "ps -e", "top -pid"], "correcta": 2},
        {"id": "aso-administracion-asir-original-079", "pregunta": "¿Qué comando se usa en Linux para reiniciar el servicio CUPS?", "respuestas": ["restart cups", "sudo systemctl restart cups.service", "service cups restart", "cups --restart"], "correcta": 1},
        {"id": "aso-administracion-asir-original-080", "pregunta": "¿Cómo se habilita un servicio para que inicie durante el arranque en Systemd?", "respuestas": ["systemctl start [service]", "systemctl enable [service]", "initctl enable [service]", "initctl [service] enable"], "correcta": 1},
        {"id": "aso-administracion-asir-original-081", "pregunta": "¿Cuál es el propósito del nivel de compatibilidad del bosque en Directorio Activo?", "respuestas": ["Optimizar la velocidad de la red", "Incrementar la seguridad del directorio", "Reducir el uso de recursos del servidor", "Permitir la interoperabilidad con ediciones anteriores de Windows Server"], "correcta": 3},
        {"id": "aso-administracion-asir-original-082", "pregunta": "¿Qué herramienta permite gestionar las unidades de Systemd a través de la terminal?", "respuestas": ["serviceui", "chkservice", "sysmanager", "systemctl-gui"], "correcta": 1},
        {"id": "aso-administracion-asir-original-083", "pregunta": "¿Qué tipos de firmware para PC existen en Windows?", "respuestas": ["UEFI y BIOS", "BIOS y DOS", "BIOS y UNIX", "UEFI y DOS"], "correcta": 0},
        {"id": "aso-administracion-asir-original-084", "pregunta": "¿Cómo se activa la administración remota en CUPS?", "respuestas": ["setcups --admin-remote", "sudo cupsctl --remote-admin", "cupsctl --enable-remote", "cupsconfig --remote-access"], "correcta": 1},
        {"id": "aso-administracion-asir-original-085", "pregunta": "¿Qué representa un \"dominio\" en el contexto de servicios de directorio?", "respuestas": ["Una agrupación lógica de dispositivos en red", "Un tipo de cifrado", "Un conjunto de políticas de seguridad", " Un protocolo de comunicación"], "correcta": 0},
        {"id": "aso-administracion-asir-original-086", "pregunta": "¿Qué sistema de administración de servicios utiliza la mayoría de las distribuciones de Linux actualmente?", "respuestas": ["systemd", "Upstart", "System V", "Init"], "correcta": 0},
        {"id": "aso-administracion-asir-original-087", "pregunta": "¿Cómo se realiza una comparación numérica en Bash para verificar si dos variables son iguales?", "respuestas": ["if [ $a == $b ]", "if [ $a = $b ]", "if [ $a -eq $b ]", "if [ $a === $b ]"], "correcta": 2},
        {"id": "aso-administracion-asir-original-088", "pregunta": "¿Para qué se utiliza la herramienta Shellcheck?", "respuestas": ["Para buscar errores comunes dentro de un script y proporcionar sugerencias de mejora", "Para incrementar la seguridad del sistema operativo mediante la configuración de reglas de firewall", "Para monitorizar el rendimiento del sistema en tiempo real", "Para programar tareas en el sistema operativo"], "correcta": 0},
        {"id": "aso-administracion-asir-original-089", "pregunta": "¿Cuál es el propósito de usar la orden \"crontab\" en Linux?", "respuestas": ["Para cambiar la contraseña del usuario actual", "Para programar la ejecución periódica de instrucciones o scripts", "Para listar el contenido de un directorio", "Para editar permisos de archivos y directorios"], "correcta": 1},
        {"id": "aso-administracion-asir-original-090", "pregunta": "¿Cómo se declara y utiliza una variable en un script de Bash?", "respuestas": ["let \"variable=valor\"", "setvar variable=valor", "variable=valor", "var variable=valor"], "correcta": 2},
        {"id": "aso-administracion-asir-original-091", "pregunta": "¿Qué operador de PowerShell se utiliza para la suma y también para concatenar cadenas o matrices?", "respuestas": ["*", "-", "&", "+"], "correcta": 3},
        {"id": "aso-administracion-asir-original-092", "pregunta": "¿Qué cmdlet de PowerShell se utiliza para obtener información relevante acerca del proceso de carga de los módulos que utilicemos?", "respuestas": ["Enable-Module", "Import-Module", "Load-Module", "Add-Module"], "correcta": 1},
        {"id": "aso-administracion-asir-original-093", "pregunta": "¿Qué archivo se modifica para configurar las directivas de grupo para WSUS en un controlador de dominio?", "respuestas": ["server_manager.msc", "gpmc.msc", "wsus.config", "group_policy.conf"], "correcta": 1},
        {"id": "aso-administracion-asir-original-094", "pregunta": "¿Cuál es la respuesta correcta sobre este código?\n\n#!/bin/bash\n\nnumero=7\n\n#Verificar si el número es par o impar\nif (( numero % 2 == 0 )); then\necho \"El número $numero es par\"\nelse\necho \"El número $numero es impar\"\nfi", "respuestas": ["El número 7 es par", "El número 7 es impar", "Ninguna es correcta", "El código da error"], "correcta": 1},
        {"id": "aso-administracion-asir-original-095", "pregunta": "¿Cuál es el protocolo que nos permite conectarnos a un equipo de forma segura?", "respuestas": ["SSH", "RDP", "TSL", "SSL"], "correcta": 0},
        {"id": "aso-administracion-asir-original-096", "pregunta": "¿Qué es la abreviatura \"SJF\"?", "respuestas": ["Shortest Job First", "Short Job First", "System Journalin First", "Ninguna es correcta"], "correcta": 0},
        {"id": "aso-administracion-asir-original-097", "pregunta": "Señale la respuesta incorrecta sobre TLS:", "respuestas": ["Usado de manera universal en navegadores y correo electrónico ", "Usa certificados para autenticar el dispositivo ", "Encripta los datos para proteger la comunicación de manera segura", "Antecesor de SSL"], "correcta": 3},
        {"id": "aso-administracion-asir-original-098", "pregunta": "¿Qué comando muestra la versión del kernel de Linux en curso?", "respuestas": ["uname -r-v", "versión -r", "linux v", "name -v"], "correcta": 0},
        {"id": "aso-administracion-asir-original-099", "pregunta": "¿Cómo se listan los paquetes instalados en Linux?", "respuestas": ["apt list --installed", "list --installed", "sudo list --uninstalled", "apt list"], "correcta": 0},
        {"id": "aso-administracion-asir-original-100", "pregunta": "¿Qué hace en PowerShell la sentencia \"set-executionPolicy\"?", "respuestas": ["Se utiliza para cambiar la política de ejecución para permitir la ejecución de scripts", "Se utiliza para mostrar la lista completa de órdenes de PowerShell", "Ninguna es correcta", "Se utiliza para mostrar una salida en pantalla"], "correcta": 0},
        {"id": "aso-administracion-asir-original-101", "pregunta": "¿Qué realiza: echo $fecha?", "respuestas": ["Muestra el valor de la variable fecha", "Guarda el valor de la variable fecha", "Ninguna es correcta", "Es un comentario"], "correcta": 0},
        {"id": "aso-administracion-asir-original-102", "pregunta": "¿Qué suele representar el punto(.) en una expresión regular?", "respuestas": ["Cualquier carácter excepto el de nueva línea", "Que un patrón determinado debe encontrarse una o más veces", "Tiene un significado literal", "Coincide con el final de una línea"], "correcta": 0},
        {"id": "aso-administracion-asir-original-103", "pregunta": "¿Qué es lo que permite tener una alta disponibilidad en la granja de servidores?", "respuestas": ["Ninguna es correcta", "Agente de conexión", "Agente de recursos", "Agente de sesión"], "correcta": 1},
        {"id": "aso-administracion-asir-original-104", "pregunta": "¿Qué herramienta permite calcular la nota media entre dos valores en un script en bash?", "respuestas": ["tail", "sed", "awk", "grep"], "correcta": 2},
        {"id": "aso-administracion-asir-original-105", "pregunta": "¿Cuál es el comando para ver el estado actual de un servicio con Systemd?", "respuestas": ["systemctl status [service]", "systemctl check [service]", "systemctl [service] status", "service status [service]"], "correcta": 0},
        {"id": "aso-administracion-asir-original-106", "pregunta": "Función principal de una impresora lógica", "respuestas": ["Todas son correctas ", "Satisfacer las necesidades de impresión de grupos de usuarios específicos", "Configurar los ajustes de los trabajos y dirigirlos a diferentes impresoras físicas", "Configurar las colas de impresión compartidas por grupos de usuarios"], "correcta": 0},
        {"id": "aso-administracion-asir-original-107", "pregunta": "¿Qué comando en bash se utiliza para buscar en un archivo de texto utilizando expresiones regulares?", "respuestas": ["search", "find", "locate", "grep"], "correcta": 3},
        {"id": "aso-administracion-asir-original-108", "pregunta": "¿Qué tecnología se utiliza para cifrar datos entres el navegador del usuario y los servidores web?", "respuestas": ["TLS/SSL", "IPSec", "WPA2", "AES"], "correcta": 0},
        {"id": "aso-administracion-asir-original-109", "pregunta": "¿Qué hace ECHO?", "respuestas": ["Crea o modifica una variable de entorno", "Ejecuta un bloque de instrucciones", "Imprime un mensaje en la consola", "Añade un comentario en el archivo"], "correcta": 2},
        {"id": "aso-administracion-asir-original-110", "pregunta": "¿Cuál es un protocolo de impresión fácil para Linux?", "respuestas": ["SMB", "LPD", "IPP", "Ninguna es correcta "], "correcta": 1},
        {"id": "aso-administracion-asir-original-111", "pregunta": "¿Qué hace el comando get-command?", "respuestas": ["Guarda valores", "Muestra unos determinados valores", "Mostrar la lista completa de PowerShell", "Ninguna es correcta"], "correcta": 2},
        {"id": "aso-administracion-asir-original-112", "pregunta": "¿Qué hace el siguiente código teniendo en cuenta que la nota de ciencias es 7 y la nota de letras es 8?\n\n#!/bin/bash\n\n#Obtener la nota media\necho -n \"Nota ciencias: \"\nread ciencias\necho -n \"Nota letras: \"\nread letras\nmedia=$(awk -v a=$ciencias -v b=$letras\n'BEGIN { print ((a + b) / 2) }')", "respuestas": ["7", "8", "Devuelve error", "7,5"], "correcta": 3},
        {"id": "aso-administracion-asir-original-113", "pregunta": "¿Cuál es la función principal del maestro de infraestructuras?", "respuestas": ["Active Directory", "Adjudicar contraseñas", "Rol de administrador ", "Controlador"], "correcta": 0},
        {"id": "aso-administracion-asir-original-114", "pregunta": "¿Cómo se pueden distribuir los programas incluidos en la lista de RemoteApp a los clientes?", "respuestas": ["Mediante un archivos ZIP", "A través de un archivo RDP", "Usando un disco de instalación ", "Por correo electrónico "], "correcta": 1},
        {"id": "aso-administracion-asir-original-115", "pregunta": "¿Qué estado atraviesa un proceso que no puede continuar con su ejecución hasta que un determinado recurso, como memoria o bus de comunicaciones esté disponible  y le sea asignado?", "respuestas": ["Suspendido", "Preparado", "En ejecución ", "Bloqueado "], "correcta": 3},
        {"id": "aso-administracion-asir-original-116", "pregunta": "¿Qué hace el maestro de infraestructuras?", "respuestas": ["Lleva el registro de todos los dominios y particiones del directorio en la jerarquía del bosque", "Se encarga de actualizar las referencias de objeto en su dominio que apuntan a un objeto en otro dominio", "Asigna bloques de identificadores relativos (RID) a cada controlador de dominio que exista en un dominio dado", "Lleva el registro de todos los dominios del bosque"], "correcta": 1},
        {"id": "aso-administracion-asir-original-117", "pregunta": "¿Qué comando permite agregar una impresora de red en Windows mediante PowerShell?", "respuestas": ["Add-NetworkPrinter", "Add-Printer", "Set-PrinterNetwork", "New-PrinterConnection"], "correcta": 1},
        {"id": "aso-administracion-asir-original-118", "pregunta": "¿Qué componente de RDS proporciona acceso seguro clientes fuera de la red corporativa sin VPN?", "respuestas": ["Puerta de enlace de Escritorio remoto", "Agente de conexión a Escritorio remoto", "Acceso web a Escritorio remoto", "Host de sesión de Escritorio remoto "], "correcta": 0},
        {"id": "aso-administracion-asir-original-119", "pregunta": "¿Qué sentencia hay que poner en Linux a la directiva de acceso al servidor, lo cuál permitirá ser administrado en remoto en CUPS?", "respuestas": ["Allow from all", "Allow", "Order allow all", "Order allow"], "correcta": 0},
        {"id": "aso-administracion-asir-original-120", "pregunta": "¿Qué sistema de administración de servicios utiliza la mayoría de las distribuciones de Linux actualmente?", "respuestas": ["System V", "Upstart", "Systemd", "Init"], "correcta": 2},
        {"id": "aso-administracion-asir-original-121", "pregunta": "¿Qué hace ps-e | grep firefox?", "respuestas": ["Busca los procesos que están ejecutando la palabra firefox", "Busca las columnas en las que aparece la palabra firefox", "Ninguna es correcta", "Muestra la última línea de un archivo"], "correcta": 0},
        {"id": "aso-administracion-asir-original-122", "pregunta": "¿Qué hace el siguiente código teniendo en cuenta que la nota de ciencias es 7 y la nota de letras es 8?\n\n#!/bin/bash\n\n#Obtener la nota media\necho -n \"Nota ciencias: \"\nread ciencias\necho -n \"Nota letras: \"\nread letras\nmedia2=$((($ciencias + $letras) /2))\necho \"Nota media: \"$media2", "respuestas": ["7", "8", "Devuelve error", "7,5"], "correcta": 0},
        {"id": "aso-administracion-asir-original-123", "pregunta": "¿Qué operador en bash se utiliza para comparar si un valor es menor o igual a otro?", "respuestas": ["-ne", "-le", "-eq", "-qe"], "correcta": 1},
        {"id": "aso-administracion-asir-original-124", "pregunta": "¿Qué método se utiliza para la autenticación de usuarios en LDAP?", "respuestas": ["SSL", "SSH", "Clave pública", "Credenciales de inicio de sesión"], "correcta": 3},
        {"id": "aso-administracion-asir-original-125", "pregunta": "¿Qué imprimiría por consola el siguiente código?\n\n$n=7\n$modulo=SistemasSo_\necho $modulo+$n\n#echo $n + $modulo", "respuestas": ["El código da error", "7SistemasSo_", "SistemasSo_7", "No se ve nada por pantalla"], "correcta": 2},
        {"id": "aso-administracion-asir-original-126", "pregunta": "¿Qué imprimiría por consola el siguiente código?\n\n$n=7\n$modulo=SistemasSo_\n#echo $modulo+$n\necho $n + $modulo", "respuestas": ["El código da error", "7SistemasSo_", "SistemasSo_7", "No se ve nada por pantalla"], "correcta": 1},
        {"id": "aso-administracion-asir-original-127", "pregunta": "¿Qué procesos hay activos en un árbol?", "respuestas": ["Ps tree", "Pstree", "Cmdtree", "Tree"], "correcta": 1},
        {"id": "aso-administracion-asir-original-128", "pregunta": "¿Qué características permite el esquema en un servicio de directorio?", "respuestas": ["Definir las políticas de red únicamente ", "Limitar el número de usuarios en el directorio ", "Establecer las convenciones de nomenclatura, clases de objetos y atributos", "Configurar los dispositivos de hardware en la red"], "correcta": 2},
        {"id": "aso-administracion-asir-original-129", "pregunta": "¿Cuál de los siguientes protocolos no envía datos en texto plano?", "respuestas": ["SSH", "Telnet", "Todas son correctas", "SSX"], "correcta": 0},
        {"id": "aso-administracion-asir-original-130", "pregunta": "¿Qué consigo con la orden rm -r /home/datos?", "respuestas": ["Creo un directorio en home llamado datos", "Elimino el directorio /home/datos aunque no esté vacío", "Elimino el directorio /home/datos si está vacío", "Elimino el archivo /home/datos si está vacío"], "correcta": 1},
        {"id": "aso-administracion-asir-original-131", "pregunta": "¿Qué orden se utiliza en bash para conectar la salida de una orden con la entrada de otra?", "respuestas": ["link", "tubería (|)", "merge", "join"], "correcta": 1},
        {"id": "aso-administracion-asir-original-132", "pregunta": "¿Qué scripts se usan para automatizar tareas rutinarias de mantenimiento y optimización del sistema?", "respuestas": ["Monitorización", "Rotación de registros", "Información del sistema", "Mantenimiento del sistema"], "correcta": 3},
        {"id": "aso-administracion-asir-original-133", "pregunta": "En un escenario multisistema y multuplataforma.¿Cuál sería el principal beneficio de integrar un directorio único?", "respuestas": ["Implementar un punto de entrada único a la red", "Optimizar el rendimiento global de la red", "Garantizar la interoperabilidad de los sistemas", "Proporcionar una interfaz de usuario única"], "correcta": 0},
        {"id": "aso-administracion-asir-original-134", "pregunta": "¿Qué contiene el directorio /home?", "respuestas": ["Almacena el conjunto de paquetes proporcionado por la organización que hubiera creado la distribución ", "Contiene los archivos que se utilizan para realizar el arranque del sistema", "Contiene las configuraciones del sistema, los servicios y las aplicaciones para todas las cuentas de usuario", "Carpetas personales de los usuarios donde almacenan sus documentos y configuraciones especificas"], "correcta": 3},
        {"id": "aso-administracion-asir-original-135", "pregunta": "¿Qué unidad está diseñada principalmente por Microsoft para su uso en memorias flash?", "respuestas": ["FAT32", "exFAT", "NFS", "NTFS"], "correcta": 1},
        {"id": "aso-administracion-asir-original-136", "pregunta": "¿Para qué se utiliza systemctl set-default graphixal.target en Linux?", "respuestas": ["Para actualizar el sistema gráfico", "Para iniciar el servidor gráfico X", "Para instalar el entorno gráfico", "Para establecer el nivel de ejecución en modo gráfico"], "correcta": 3},
        {"id": "aso-administracion-asir-original-137", "pregunta": "¿Qué hace Systemctl --failed?", "respuestas": ["Saber si un servicio en particular está habilitado", "Conocer el estado de un servicio", "Obtener un listado exclusivamente de aquellas unidades que hubieran dado error ", "Habilitar una unidad seguido del nombre de dicha unidad"], "correcta": 2},
        {"id": "aso-administracion-asir-original-138", "pregunta": "¿Qué característica distingue a Windows PowerShell de otros shells de línea de comandos?", "respuestas": ["No permite la ejecución de scripts", "Está basado únicamente en comandos de texto plano", "Está orientado a objetos ", "No soporta cmdlets"], "correcta": 2},
        {"id": "aso-administracion-asir-original-139", "pregunta": "¿Cuál es el símbolo para ejecutar en segundo plano?", "respuestas": ["&", "+", "|", "=!"], "correcta": 0},
        {"id": "aso-administracion-asir-original-140", "pregunta": "¿Qué herramienta ofrece instrucciones para depurar scripts de bash de manera interactiva?", "respuestas": ["Ninguna es correcta ", "Bash Debug (bashdb) y para ejecutarla utilizaremos la sentencia script.sh", "Bash Debugger (bashdb) y para ejecutarla utilizaremos la sentencia bashdb script.sh", "Bash Debugger (bashdb) y para ejecutarla utilizaremos la sentencia bashdb script.exe"], "correcta": 2},
        {"id": "aso-administracion-asir-original-141", "pregunta": "¿Qué comando permite ver la prioridad de los procesos en Linux?", "respuestas": ["list.priorities", "priority-check", "top", "ps -e"], "correcta": 2},
        {"id": "aso-administracion-asir-original-142", "pregunta": "¿Cuál de los siguientes no emplea niveles de ejecución?", "respuestas": ["Sys V", "Systemd", "Ninguna es correcta ", "Upstart"], "correcta": 1},
        {"id": "aso-administracion-asir-original-143", "pregunta": "¿Cuál es la función del Agente de conexión en una granja de servidores RDS?", "respuestas": ["Distribuir la carga y garantizar la disponibilidad de aplicaciones ", "Monitorear el tráfico de red", "Actualizar el sistema operativo de los servidores ", "Administrar bases de datos"], "correcta": 0},
        {"id": "aso-administracion-asir-original-144", "pregunta": "Propósito principal de una impresora lógica", "respuestas": ["Ninguna es correcta", "Representar una impresora física", "Actuar como servidor de impresión", "Dirigir los trabajos a los dispositivos más adecuados independientemente de su naturaleza"], "correcta": 1},
        {"id": "aso-administracion-asir-original-145", "pregunta": "¿En qué ejecutable se crean los archivos de BOOTMGR de los sistemas que tienen UEFI?", "respuestas": ["Winresume.efi", "BOOT.EFI", "BOOTMGFW.EFI", "Winresume.exe"], "correcta": 2},
        {"id": "aso-administracion-asir-original-146", "pregunta": "¿Qué es un maestro de esquema?", "respuestas": ["Lleva el registro de todos los dominios y particiones del directorio en la jerarquía del bosque", "Se encarga de actualizar el esquema de los servicios de dominio del AD", "Asigna bloques de identificadores relativos (RID) a cada controlador de dominio que exista en un dominio dado", "Se encarga de actualizar las referencias de objeto en su dominio que apuntan a un objeto en otro dominio"], "correcta": 1},
        {"id": "aso-administracion-asir-original-147", "pregunta": "¿Cuál es el comando para instalar el cliente NFS en Windows mediante PowerShell?", "respuestas": ["Set-NfsClientConfiguration -Installation", "Enable-WindowsOptionalFeature -FeatureNameNFS", "Install-WindowsFeature NFS-Service", "Install-WindowsFeature NFS-Client"], "correcta": 1},
        {"id": "aso-administracion-asir-original-148", "pregunta": "¿Cómo se añade un comentario que será ignorado por el intérprete de instrucciones?", "respuestas": ["Echo", "Cls", "Call", "Rem"], "correcta": 3},
        {"id": "aso-administracion-asir-original-149", "pregunta": "¿Qué comando LDAP permite agregar una nueva entrada al directorio?", "respuestas": ["ldapadd", "ldapmodify", "ldapseek", "ldapdelete"], "correcta": 0},
        {"id": "aso-administracion-asir-original-150", "pregunta": "¿Qué hace la orden \"trap\" en bash?", "respuestas": ["Ejecuta un bucle infinito", "Captura la salida de una orden y la guarda en una variable", "Configura un manejador de señales para ejecutar una orden específica cuando sea reciba una señal determinada ", "Finaliza la ejecución del script"], "correcta": 2},
        {"id": "aso-administracion-asir-original-151", "pregunta": "¿Qué estado atraviesa un proceso que está a la espera para ejecutarse cuando el procesador pueda asignarle recursos necesarios?", "respuestas": ["Suspendido", "Preparado", "En ejecución ", "Bloqueado "], "correcta": 1},
        {"id": "aso-administracion-asir-original-152", "pregunta": "¿Qué hace rw en un NFS?", "respuestas": ["Permite lectura y escritura", "Permite ejecución y escritura", "Permite ejecución", "Permite la escritura"], "correcta": 0},
        {"id": "aso-administracion-asir-original-153", "pregunta": "¿Qué significa \"cn\" en un servicio de directorio LDAP?", "respuestas": ["Componente de dominio (domain component)", "Ninguna es correcta", "Nombre común (name common)", "Componente de nombre (name component)"], "correcta": 2},
        {"id": "aso-administracion-asir-original-154", "pregunta": "¿Cuál es el protocolo que utiliza algoritmos de encriptación asimétrica para el intercambio de claves y firmas digitales?", "respuestas": ["RDP", "IPSec", "WPA2", "TLS"], "correcta": 3},
        {"id": "aso-administracion-asir-original-155", "pregunta": "¿Qué caracteriza a la estructura física de un directorio LPAD?", "respuestas": ["La organización de la información en una base de datos", "Las políticas de acceso y seguridad", "Las sedes donde residen los controladores de dominio", "La topología logica del directorio"], "correcta": 2},
        {"id": "aso-administracion-asir-original-156", "pregunta": "¿Qué herramienta permite la administración remota de CUPS desde un navegador web?", "respuestas": ["Interfaz web de CUPS", "CUPS web admin", "webCUPS", "CUPS remote"], "correcta": 0},
        {"id": "aso-administracion-asir-original-157", "pregunta": "¿Cuál es el comando para ejecutar en Windows con una prioridad por encima de la normal?", "respuestas": ["EXECUTE/PRIORITYHIGH programa", "RUN/HIGH programa", "START/ABOVENORMAL programa", "LAUNCH/ABOVE programa"], "correcta": 2},
        {"id": "aso-administracion-asir-original-158", "pregunta": "¿Cuales de los siguientes roles de servidor permite agregar nuevos servidores a un clúster?", "respuestas": ["Acceso web de escritorio remoto", "Host de sesión de escritorio remoto", "Administrador de licencias ", "Agente de conexión a escritorio remoto"], "correcta": 3},
        {"id": "aso-administracion-asir-original-159", "pregunta": "¿Qué se necesita para que un script bash sea ejecutable?", "respuestas": ["Renombrarlo con extension .exe", "Usar el comando exec al lanzarlo", "Moverlo al directorio /bin", "Cambiar sus permisos con chmod"], "correcta": 3},
        {"id": "aso-administracion-asir-original-160", "pregunta": "¿Qué utilidad se usa en OpenLDAP para generar contraseñas para los usuarios?", "respuestas": ["ldapsetpass", "slappasswd", "ldappassmod", "ldapuseradd"], "correcta": 1},
        {"id": "aso-administracion-asir-original-161", "pregunta": "¿Qué opción permite gestionar los procesos de autenticación y autorización de forma segura en Apache Tomcat?", "respuestas": ["Control de acceso basado en roles", "Servidor HTTP", "Soporte para JSP", "Soporte para Servlets"], "correcta": 0},
        {"id": "aso-administracion-asir-original-162", "pregunta": "¿Cuál de los siguientes NO es un paso para configurar la puerta de enlace de Escritorio remoto?", "respuestas": ["Editar propiedades de la implementación", "Configurar el servidor de puerta de enlace", "Asignar un certificado SSL", "Instalar un servidor de correo electrónico"], "correcta": 3},
        {"id": "aso-administracion-asir-original-163", "pregunta": "¿Qué comando se usa para eliminar un trabajo de impresión en Linux?", "respuestas": ["lpremove", "cancel", "delpr", "rmprint"], "correcta": 1},
        {"id": "aso-administracion-asir-original-164", "pregunta": "¿Cómo se añade una impresora a una clase en CUPS?", "respuestas": ["cupsadd -c clase", "cupsclass -p impresora", "lpclass -a impresora", "lpadmin -p impresora -c clase"], "correcta": 3},
        {"id": "aso-administracion-asir-original-165", "pregunta": "¿Qué muestra el siguiente script si la variable de edad tiene valor 2?\n\n#!/bin/bash\n\nedad=2\n\nif [ \"$edad\" -le 18 ]; then\necho \"Es menor de edad\"\nelse\necho \"Es mayor de edad\"\nfi", "respuestas": ["Da error de sintaxis", "Es mayor de edad", "Es menor de edad", "No muestra nada"], "correcta": 2},
        {"id": "aso-administracion-asir-original-166", "pregunta": "¿Cómo se crea un comentario en Batch?", "respuestas": ["//", "/*", "REM", "*/*"], "correcta": 2},
        {"id": "aso-administracion-asir-original-167", "pregunta": "El resultado de ejecutar el siguiente código si ejecutamos ./script.sh 7\n\n#!/bin/bash\n\nif (( $1 % 2 == 0 )); then\necho \"El número es par\"\nelse\necho \"El número es impar\"\nfi", "respuestas": ["El número es par", "El número es impar", "El script no admite valores de entrada", "3,5"], "correcta": 1},
        {"id": "aso-administracion-asir-original-168", "pregunta": "¿Cómo funciona o cuál es la característica principal de una GPU?", "respuestas": ["Hilo", "Tubería", "En paralelo", "Proceso"], "correcta": 2},
        {"id": "aso-administracion-asir-original-169", "pregunta": "¿Qué opción permite administrar CUPS para aceptar trabajos de cualquier dirección?", "respuestas": ["--accept-from-any", "--enable-anywhere", "--allow-all", "--remote-any"], "correcta": 3},
        {"id": "aso-administracion-asir-original-170", "pregunta": "¿Qué protocolo permite acceder y controlar el escritorio de un ordenador remoto de manera segura independientemente de la plataforma?", "respuestas": ["Telnet", "VNC", "SSH", "RDP"], "correcta": 1},
        {"id": "aso-administracion-asir-original-171", "pregunta": "¿Qué característica no es propia de una granja de servidores?", "respuestas": ["Que esté compuesta por múltiples servidores trabajando de forma conjunta", "Que cada servidor actúe de forma totalmente independiente sin coordinación alguna", "Que permita distribuir cargas de trabajo para mejorar el rendimiento", "Que utilice mecanismos de balanceo y redundancia para garantizar la disponibilidad"], "correcta": 1},
        {"id": "aso-administracion-asir-original-172", "pregunta": "¿Cuál no es un filtro en LDAP?", "respuestas": ["+", "!", "&", "*"], "correcta": 0},
        {"id": "aso-administracion-asir-original-173", "pregunta": "¿Qué hace chmod-x?", "respuestas": ["Asigna o cambia a permiso de ejecución", "Asigna o cambia a permiso de ejecución y lectura", "Asigna o cambia a permiso de escritura", "Asigna o cambia a permiso de lectura"], "correcta": 0},
        {"id": "aso-administracion-asir-original-174", "pregunta": " ¿Qué tipo de licencia es necesaria para que un dispositivo pueda conectarse a un servidor Windows?", "respuestas": ["CAL de dispositivo", "CAL de usuario", "ML por OSE", "ML de dispositivo"], "correcta": 0}
      ]
    },
    {
      "id": "aso-administracion-marta-original",
      "asignaturaId": "aso",
      "titulo": "ADMINISTRACIÓN DE SISTEMAS OPERATIVOS · Marta",
      "descripcion": "Banco original de Daypo con la clave de corrección de su autor.",
      "actualizado": "23/12/2026",
      "fuente": {
        "nombre": "Daypo de Marta",
        "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html"
      },
      "preguntas": [
        {"id": "aso-administracion-marta-original-001", "pregunta": "1. ¿Cual es el puerto que utiliza el protocolo IPP?", "respuestas": ["3389", "445", "631", "515"], "correcta": 2},
        {"id": "aso-administracion-marta-original-002", "pregunta": "2. ¿Cómo se llama a un fichero en\nBATCH en Windows? Examen 2025 ", "respuestas": ["CALL", "ECHO", "CLS", "REM"], "correcta": 0},
        {"id": "aso-administracion-marta-original-003", "pregunta": "3. ¿Cuantos servidores se necesitan como mínimo para una granja de servidors?", "respuestas": ["3", "4", "2", "5"], "correcta": 0},
        {"id": "aso-administracion-marta-original-004", "pregunta": "4. ¿Cuál es el cmdlet en PowerShell que se utiliza para cambiar la política de ejecución para permitir la ejecución de scripts?", "respuestas": ["Enable-ExecutionPolicy", "Update-ExecutionPolicy", "Set-ExecutionPolicy", "Change-ExecutionPolicy"], "correcta": 2},
        {"id": "aso-administracion-marta-original-005", "pregunta": "5. ¿Cuál de los siguientes cmdlets se utiliza en PowerShell para obtener un valor introducido por el usuario?", "respuestas": ["Get-Host", "Get-Content", "Read-Content", "Read-Host"], "correcta": 3},
        {"id": "aso-administracion-marta-original-006", "pregunta": "6. ¿Qué operador de Power Shell se utiliza para la suma y también para concatenar cadenas o matrices? Examen 2025", "respuestas": ["+", "&", "-", "*"], "correcta": 0},
        {"id": "aso-administracion-marta-original-007", "pregunta": "7. ¿Que es un \"bosque\" en el contexto de los servicios de directorio?", "respuestas": ["Un servidor específico dentro del directorio", "Un tipo de dato almacenado en el directorio", "Una politica de seguridad", "Un conjunto de árboles de\ndominio con relaciones de\nconfianza"], "correcta": 3},
        {"id": "aso-administracion-marta-original-008", "pregunta": "8. ¿Que se necesita para que un script bash sea ejecutable?", "respuestas": ["Usar el comando exec al\nlanzarlo", "Cambiar sus permisos con\nchmod", "Renombrarlo con extension\n. exe", "Moverlo al directorio /bin"], "correcta": 1},
        {"id": "aso-administracion-marta-original-009", "pregunta": "9. Unidad básica que utiliza el sistema operativo para asignar el uso del procesador?", "respuestas": ["Proceso", "Tubería ", "Multithreading", "Hilo"], "correcta": 3},
        {"id": "aso-administracion-marta-original-010", "pregunta": "10. ¿Qué orden se utiliza en bash para conectar la salida de una orden con la entrada de otra? Examen 2025 ", "respuestas": ["Merge", "Tubería ", "Link", "Join"], "correcta": 1},
        {"id": "aso-administracion-marta-original-011", "pregunta": "11. ¿Cuál es el propósito principal de una impresora lógica? Examen 2025", "respuestas": ["Dirigir los trabajos a los dispositivos más adecuados\nindependientemente de su\nnaturaleza", "Representar una impresora\nfísica", "Actuar como servidor de impresión", "Ninguna es correcta "], "correcta": 1},
        {"id": "aso-administracion-marta-original-012", "pregunta": "12. ¿Que comando se utiliza para crear un par de claves RSA en LINUX?", "respuestas": ["ssh-keygen", "get-keygen", "ssd-keys", "list keys"], "correcta": 0},
        {"id": "aso-administracion-marta-original-013", "pregunta": "13. ¿Qué orden se utiliza en Bash para conectar la salida de una orden con la entrada de otra?", "respuestas": ["Merge", "Pipe (|) tubería ", "Join", "Link"], "correcta": 1},
        {"id": "aso-administracion-marta-original-014", "pregunta": "14. ¿Qué suele representar el punto (.) en una expresión regular?", "respuestas": ["Que un patrón determinado\ndebe encontrarse una o más\nveces", "Coincide con el final de una\nlínea.", "Cualquier carácter excepto el\nde nueva línea", "Tiene un significado literal."], "correcta": 2},
        {"id": "aso-administracion-marta-original-015", "pregunta": "15. ¿Cual es la licencia que se le aplica a un usuario itinerante?", "respuestas": ["ML de usuario", "CAL de usuario", "ML de dispositivo", "CAL de dispositivo"], "correcta": 1},
        {"id": "aso-administracion-marta-original-016", "pregunta": "16. ¿Qué comando se usa para mostrar procesos activos en un árbol? ", "respuestas": ["cmdtree", "tree", "pstree", "Ninguna es correcta"], "correcta": 2},
        {"id": "aso-administracion-marta-original-017", "pregunta": "17. ¿Qué hace chmod-x? ", "respuestas": ["asigna o cambia a permiso de escritura", "asigna o cambia a permiso de ejecucion y lectura", "asigna o cambia a permiso de\nejecución", "asigna o cambia a permiso de\nlectura"], "correcta": 2},
        {"id": "aso-administracion-marta-original-018", "pregunta": "18. Comando en bash que se utiliza para buscar en un archivo de texto utilizando expresiones regulares", "respuestas": ["Search", "Grep", "Locate", "Find "], "correcta": 1},
        {"id": "aso-administracion-marta-original-019", "pregunta": "19. ¿Que acción realiza el comando kill-9 en Linux?", "respuestas": ["Pausa un proceso", "Reiniciar un proceso", "Finalizar un proceso de\nmanera forzada", "Muestra información sobre un proceso"], "correcta": 2},
        {"id": "aso-administracion-marta-original-020", "pregunta": "20. ¿Que hace el siguiente código teniendo en cuenta que la nota de ciencias es 7\ny la nota de letras es 8?\n#!/bin/bash\n#Obtener la nota media echo -n \"Nota ciencias: \"\nread ciencias\necho -n \"Nota letras: \"\nread letras\nmedia=$(awk -v a=$ciencias -v\nb=$letras\n'BEGIN < print ((a + b) / 2) 3')", "respuestas": ["7", "8", "Devuelve error ", "7,5"], "correcta": 3},
        {"id": "aso-administracion-marta-original-021", "pregunta": "21. ¿Cual es la respuesta correcta sobre este código siendo numero=7?\n#!/ bin/bash\n#Verificar si el número es pas o impar if ((numero%2==)); then echo \"El número $numero es par\"\nelse\necho \"El numero $numero es impar\"\nfi \n\nExamen 2025", "respuestas": ["El código da error", "El numero es impar", "El numero es par", "Ninguna de correcta "], "correcta": 1},
        {"id": "aso-administracion-marta-original-022", "pregunta": "22. ¿Que licencia permite acceder a los recursos de un servidor en una red? EXAMEN 2025", "respuestas": ["Licencia de servidor ", "Licencia CAL (Client Access License)", "Licencia ML (User Management License) ", "Ninguna es correcta "], "correcta": 1},
        {"id": "aso-administracion-marta-original-023", "pregunta": "23. ¿Cuál NO es un filtro en LDAP? Examen 2025", "respuestas": ["*", "!", "+", "&"], "correcta": 2},
        {"id": "aso-administracion-marta-original-024", "pregunta": "24. ¿Cuál es el operador para ejecutar en segundo plano? Examen 2025 ", "respuestas": ["+", "|", "&", "=!"], "correcta": 2},
        {"id": "aso-administracion-marta-original-025", "pregunta": "#!/bin/bash\n\nedad=2\n\nif [ \"$edad\" -le 18 ]; then\n    echo \"Es menor de edad.\"\nelse\n    echo \"Es mayor de edad.\"\nfi\n\n¿Qué muestra el siguiente script si la variable edad tiene el valor 2? Examen 2025 \n", "respuestas": ["Es mayor de edad.", "Es menor de edad", "No muestra nada ", "Da error de sintaxis "], "correcta": 1},
        {"id": "aso-administracion-marta-original-026", "pregunta": "26. ¿Cuál es el protocolo más sencillo de implementar en Linux? Examen 2025", "respuestas": ["SMB", "LPD", "Ninguna ", "IPP"], "correcta": 1},
        {"id": "aso-administracion-marta-original-027", "pregunta": "27. ¿Qué unidad está diseñada por Microsoft principalmente para su uso en memorias flash? Examen 2025", "respuestas": ["exFAT", "FAT32", "NTFS", "NFS"], "correcta": 0},
        {"id": "aso-administracion-marta-original-028", "pregunta": "28. ¿Como se crea un comentario en BATCH? Examen 2025", "respuestas": ["//", "/*", "REM", "CALL"], "correcta": 2},
        {"id": "aso-administracion-marta-original-029", "pregunta": "29. ¿Cómo funciona o cuál es la característica principal de una GPU? Examen 2025", "respuestas": ["Hilos", "Tubería ", "En paralelo ", "Ethernet "], "correcta": 2},
        {"id": "aso-administracion-marta-original-030", "pregunta": "¿Que hace el comando get-command en powershell? Examen 2025", "respuestas": ["Muestra unos determinados\nvalores", "Ninguna es correcta", "Guarda valores ", "Mostrar la lista completa de powershell"], "correcta": 3},
        {"id": "aso-administracion-marta-original-031", "pregunta": "¿Qué significa \"cn\" en un servicio de directorio LDAP? Examen 2025", "respuestas": ["Componente de dominio (domain component)", "Ninguna es correcta", "Nombre común (name common)", "Componente de nombre (name component)"], "correcta": 2},
        {"id": "aso-administracion-marta-original-032", "pregunta": "32. ¿Cuál es un sistema de encriptación asimétrico? Examen 2025", "respuestas": ["3DES", "AES ", "ORSA ", "ECC"], "correcta": 3},
        {"id": "aso-administracion-marta-original-033", "pregunta": "33. ¿En qué consiste la resolución inversa de nombres? Examen 2025", "respuestas": ["A partir del nombre de anfitrión se obtiene su dirección IP", "El nombre de anfitrión se obtiene a partir del servidor de nombres (NS)", "A partir del registro AAAA se obtiene el nombre del anfitrión", "A partir de una dirección IP se\nobtiene el nombre del anfitrión"], "correcta": 3},
        {"id": "aso-administracion-marta-original-034", "pregunta": "34. ¿Qué protocolo criptográfico se utiliza habitualmente para acceder y gestionar de forma segura un dispositivo remoto? Examen 2025", "respuestas": ["IPSec", "SSL", "TLS", "SSH"], "correcta": 3},
        {"id": "aso-administracion-marta-original-035", "pregunta": "¿Qué protocolo permite acceder y controlar el escritorio de un ordenador remoto de manera segura independientemente de la plataforma? EXAMEN 2025", "respuestas": ["Telnet ", "VNC", "SSH", "RDP"], "correcta": 3},
        {"id": "aso-administracion-marta-original-036", "pregunta": "¿Qué nombre recibe el proceso que está en espera para ejecutarse en cuanto el procesador pueda asignarle los recursos necesarios? Examen 2025", "respuestas": ["Bloqueado ", "Preparado", "Suspendido ", "Esperando"], "correcta": 1},
        {"id": "aso-administracion-marta-original-037", "pregunta": "¿Qué opción permite administrar CUPS para aceptar trabajos de cualquier dirección? Examen 2025", "respuestas": ["--enable-anywhere", "--accept-from-any", "--remote-any", "--allow-all"], "correcta": 3},
        {"id": "aso-administracion-marta-original-038", "pregunta": "¿Cuál es el comando para listar todos los paquetes instalados en un sistema Linux usando apt? Examen 2025 ", "respuestas": ["apt-get list", "apt list --installed", "yum list installed", "dpkg -i"], "correcta": 1},
        {"id": "aso-administracion-marta-original-039", "pregunta": "Si ciencias=7 y letras=8, ¿qué resultado mostrará el echo del código?\nExamen 2025\n", "respuestas": ["Nota media: 7", "Nota media: 8 ", "Nota media: 7,5", "Da error "], "correcta": 0, "imagen": "aso-marta-039.jpg", "imagenAlt": "Captura original del código de la pregunta"}
      ]
    }
  ];
  for (const banco of [test, ...bancosOriginales]) {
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
