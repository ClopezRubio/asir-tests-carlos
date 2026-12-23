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
  for (const banco of [test, ...practicas]) {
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
      "importado": false,
      "edicionPropia": true
    },
    {
      "id": "daypo-aso-administracion-asir",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos - ASIR · JayCee",
      "preguntas": 174,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-asir.html",
      "importado": false,
      "edicionPropia": true
    },
    {
      "id": "daypo-aso-administracion-marta",
      "asignaturaId": "aso",
      "titulo": "Administración de Sistemas Operativos · Marta",
      "preguntas": 39,
      "url": "https://www.daypo.com/administracion-sistemas-operativos-36.html",
      "importado": false,
      "edicionPropia": true
    }
  ];
  data.enlacesDaypo ??= [];
  for (const enlace of enlaces) {
    if (!data.enlacesDaypo.some((item) => item.url === enlace.url)) {
      data.enlacesDaypo.push(enlace);
    }
  }
})();
