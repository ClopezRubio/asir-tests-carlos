(() => {
  "use strict";

  const data = window.ASIR_DATA;
  if (!data) return;

  const asignaturasNuevas = [
  {
    "id": "sad",
    "codigo": "SAD",
    "nombre": "Seguridad y Alta Disponibilidad",
    "descripcion": "Seguridad de sistemas, servicios y soluciones de alta disponibilidad.",
    "color": "#dc2626"
  },
  {
    "id": "sri",
    "codigo": "SRI",
    "nombre": "Servicios de Red e Internet",
    "descripcion": "Configuración y administración de servicios de red e Internet.",
    "color": "#0891b2"
  },
  {
    "id": "par",
    "codigo": "PAR",
    "nombre": "Planificación y Administración de Redes",
    "descripcion": "Diseño, direccionamiento y administración de redes locales.",
    "color": "#7c3aed"
  }
];
  asignaturasNuevas.forEach((asignatura) => {
    if (!data.asignaturas.some((item) => item.id === asignatura.id)) {
      data.asignaturas.push(asignatura);
    }
  });

  const testsActualizados = [
  {
    "id": "fh-examen-2026",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware · Examen 2026",
    "descripcion": "Banco completo de Fundamentos de Hardware importado de Daypo, con las 117 preguntas y corrección inmediata.",
    "actualizado": "12/12/2026",
    "fuente": {
      "nombre": "Daypo · Fundamentos de Hardware ASIR ILERNA 2026",
      "url": "https://www.daypo.com/fundamentos-hardware-asir-ilerna-examen-2026.html"
    },
    "preguntas": [
      {
        "id": "fh-001",
        "pregunta": "¿Cuál es la principal diferencia entre la arquitectura de Hardvard y la de von Neumann?",
        "respuestas": [
          "La arquitectura de Hardvard utiliza memorias rápidas, y la de von Neumann, memorias caché",
          "La arquitectura von Neumann utiliza buses de datos y la de Hardvard no",
          "La arquitectura de Hardvard usa memorias separadas para programa y datos",
          "La arquitectura von Neumann es Turing completa"
        ],
        "correcta": 2
      },
      {
        "id": "fh-002",
        "pregunta": "el conector USB Mini B es compatible con la versión 3.2 de este estándar de bus",
        "respuestas": [
          "Falso",
          "Verdadero",
          "Depende exclusivamente del sistema operativo",
          "Solo es compatible con USB 3.2 en equipos portátiles"
        ],
        "correcta": 0
      },
      {
        "id": "fh-003",
        "pregunta": "La unidad de control se ocupa principalmente de:",
        "respuestas": [
          "Dirigir la ejecución de las instrucciones",
          "Poner en contacto a la ALU con el bus de memoria",
          "Controlar la puesta en hora del reloj del sistema",
          "Poner en contacto a la CPU con el bus de direcciones"
        ],
        "correcta": 0
      },
      {
        "id": "fh-004",
        "pregunta": "la velocidad de reloj determina el ancho de banda del bus",
        "respuestas": [
          "Verdadero",
          "Falso",
          "Solo determina la capacidad de almacenamiento",
          "Solo influye en el tamaño físico del bus"
        ],
        "correcta": 0
      },
      {
        "id": "fh-005",
        "pregunta": "¿Qué tensiones proporciona una fuente de alimentación ATX estándar?",
        "respuestas": [
          "Entre 400 y 600 W.",
          "Cuatro voltajes: +12 V, -12 V, +5 V y +3,3 V.",
          "Tres líneas de 12, 5 y 3,3 voltamperios.",
          "Puede variar en función de la marca y el modelo."
        ],
        "correcta": 1
      },
      {
        "id": "fh-006",
        "pregunta": "¿Cuántos pines tienen los conectores molex de\nlas placas base modernas?",
        "respuestas": [
          "24 pines",
          "6 pines",
          "8 pines",
          "16 pines"
        ],
        "correcta": 0
      },
      {
        "id": "fh-007",
        "pregunta": "En un módulo de memoria\nRAM, latencia es:",
        "respuestas": [
          "El valor de CL proporcionado\npor el fabricante de la\nmemoria.",
          "La latencia de columna\nmultiplicada por la duración\ndel ciclo de reloj.",
          "Igual a la suma del tRAS\ny el tRP.",
          "Ninguna es correcta."
        ],
        "correcta": 1
      },
      {
        "id": "fh-008",
        "pregunta": "Los módulos reguladores de voltaje que incorporan las placas base tienen como misión:",
        "respuestas": [
          "Convertir las tensiones de la fuente de alimentación para obtener voltajes más limpios y consistentes.",
          "Fijar el procesador a su zócalo",
          "Distribuir la alimentación hacia el procesador o bien hacia los buses",
          "Alimentar constantemente al CPUo a la GPU"
        ],
        "correcta": 0
      },
      {
        "id": "fh-009",
        "pregunta": "Bash es:",
        "respuestas": [
          "Una GUI para Linux",
          "El CLI que se utiliza habitualmente en Linux",
          "Una evolución de la interfaz de línea de instrucciones Zhs",
          "Un kernel o núcleo del sistema"
        ],
        "correcta": 1
      },
      {
        "id": "fh-010",
        "pregunta": "¿Cuál es la definición de software libre?",
        "respuestas": [
          "Aquel que garantiza las libertades de uso, estudio, distribución y mejora",
          "El que se distribuye de forma gratuita",
          "El que libera su código permitiendo su mejora por parte de la comunidad",
          "Aquel que no tiene ningún tipo de restricción de acceso y uso"
        ],
        "correcta": 0
      },
      {
        "id": "fh-011",
        "pregunta": "La definición de ESP es:",
        "respuestas": [
          "Una carpeta especial de Windows donde se guarda la UEFI",
          "El cargador de arranque de Windows Vista en adelante",
          "El esquema de particiones EFI",
          "La partición de sistema EFI donde se ubica el cargador de arranque"
        ],
        "correcta": 3
      },
      {
        "id": "fh-012",
        "pregunta": "¿Que se permite hacer en un esquema MBR?",
        "respuestas": [
          "Reemplazar una partición primaria por una extendida",
          "Reemplazar una partición primaria por una lógica",
          "Ampliar hasta 246 el número de particiones primarias posibles",
          "Todas las respuestas son correcrtas"
        ],
        "correcta": 0
      },
      {
        "id": "fh-013",
        "pregunta": "¿Cuál es el nombre del software en red para Linux que permite a los clientes arracar sin disco?",
        "respuestas": [
          "DRBL",
          "UEFI",
          "PXE",
          "SFDK"
        ],
        "correcta": 0
      },
      {
        "id": "fh-014",
        "pregunta": "En relación a la clonación de discos, indica cuál de las siguientes afirmaciones es correcta:",
        "respuestas": [
          "Es posible clonar un disco en otro de mayor tamaño y viceversa siempre que el espacio requerido por los datos de origen no supere el espacio disponible en el destino",
          "Es posible clonar un disco en otro de mayor tamaño y viceversa siempre que tengan el mismo número de particiones",
          "Para clonar un disco en otro de menor capacidad, es necesario ajustar previamente el tamaño de las particiones del disco de origen al disco de destino",
          "Las clonaciones deben realizarse en discos de igual capacidad"
        ],
        "correcta": 0
      },
      {
        "id": "fh-015",
        "pregunta": "La configuración RAID que proporciona una mayor redundancia al soportar el fallo simultáneo de dos discos en el conjunto es:",
        "respuestas": [
          "RAID 4",
          "RAID 5",
          "RAID 6",
          "RAID 01"
        ],
        "correcta": 2
      },
      {
        "id": "fh-016",
        "pregunta": "Los SAI que solo actúan cuando se produce un corte de corriente eléctrica funcionan:",
        "respuestas": [
          "En paralelo",
          "En línea interactiva",
          "En línea",
          "En fuera de línea"
        ],
        "correcta": 3
      },
      {
        "id": "fh-017",
        "pregunta": "Respecto a los EPI, ¿cuál de estas no es una obligación del trabajador?",
        "respuestas": [
          "Asegurarse de que sus EPI cuenten con el distintivo CE",
          "Utilizarlos cuando los riesgos no sean evitables",
          "Cuidarlos y conservarlos",
          "Informar de daños o anomalías en el EPI"
        ],
        "correcta": 0
      },
      {
        "id": "fh-018",
        "pregunta": "¿Qué es el Overclocking?",
        "respuestas": [
          "Un sistema de refrigeración avanzado para computadoras.",
          "Un software para optimizar el sistema operativo",
          "Un método para reducir el consumo de energía del procesador.",
          "La práctica de aumentar la velocidad de reloj de un componente para mejorar su rendimiento."
        ],
        "correcta": 3
      },
      {
        "id": "fh-019",
        "pregunta": "¿Es recomendable optar, en la medida de los posible, por componentes que se pueden conectar en caliente?",
        "respuestas": [
          "Sí, ya que permiten la sustitución o adición de componentes sin apagar el sistema, lo que mejora la disponibilidad y facilita el mantenimiento.",
          "Sí, pero solo en sistemas de alta gama.",
          "No, ya que los componentes conectados en caliente son más propensos a fallos.",
          "No, ya que los componentes conectados en caliente consumen más energía."
        ],
        "correcta": 0
      },
      {
        "id": "fh-020",
        "pregunta": "¿Cuál es el componente encargado de sincronizar todas las operaciones del sistema en una CPU?",
        "respuestas": [
          "El acumulador",
          "El registro de estado",
          "El bus de control",
          "El reloj"
        ],
        "correcta": 3
      },
      {
        "id": "fh-021",
        "pregunta": "¿Qué es la memoria virtual?",
        "respuestas": [
          "Un tipo de memoria volátil",
          "Un tipo de memoria RAM",
          "Un tipo de memoria que utiliza el disco duro como extensión de la memoria RAM",
          "Un tipo de memoria ROM"
        ],
        "correcta": 2
      },
      {
        "id": "fh-022",
        "pregunta": "¿Qué organismo elabora los llamados convenios en materia laboral?",
        "respuestas": [
          "Agencia Europea para la Seguridad y la Salud en el Trabajo.",
          "Comisión Nacional de Seguridad y Salud en el Trabajo.",
          "Consejerías de trabajo de las comunidades autónomas",
          "La Organización Internacional del Trabajo."
        ],
        "correcta": 3
      },
      {
        "id": "fh-023",
        "pregunta": "¿Qué tipo de memória es la memória Caché",
        "respuestas": [
          "Una memória intermédia",
          "Un tipo de memória RAM",
          "Una memória no volatil",
          "Una memória con alta laténcia"
        ],
        "correcta": 0
      },
      {
        "id": "fh-024",
        "pregunta": "¿Qué es la Ley 31/1995, de 8 de noviembre?",
        "respuestas": [
          "La ley reguladora de la jurisdicción social",
          "La ley de estatuto básico del empleado público",
          "La ley de prevención de riesgos laborales",
          "La ley de igualdad efectiva entre hombres y mujeres"
        ],
        "correcta": 2
      },
      {
        "id": "fh-025",
        "pregunta": "¿Qué podemos encontrar en un CPD?",
        "respuestas": [
          "Equipos de usuario final",
          "Fuentes de alimentación redundantes",
          "Manuales de hardware de la empresa",
          "Folios de proyectos por desarrollar"
        ],
        "correcta": 1
      },
      {
        "id": "fh-026",
        "pregunta": "¿Qué es capaz de proteger una instantánea en el contexto de máquinas virtuales?",
        "respuestas": [
          "Solo los datos de la maquina virtual",
          "Solo la configuración del sistema operativo",
          "Solo los datos de la unidad anfitriona",
          "Tanto los datos de la máquina virtual como los de la unidad anfitriona"
        ],
        "correcta": 0
      },
      {
        "id": "fh-027",
        "pregunta": "¿Qué es un sistema operativo?",
        "respuestas": [
          "Un software que permite la gestión del hardware y las tareas de un ordenador",
          "Un conjunto de datos que procesan mediante un programa",
          "Un conjunto de programas que procesan datos para obtener un resultado determinado",
          "Un programa que se utiliza para realizar pruebas de integración"
        ],
        "correcta": 0
      },
      {
        "id": "fh-028",
        "pregunta": "¿Qué tipo de bus de datos podemos ver en la imagen?",
        "respuestas": [
          "Firewire",
          "USB-B",
          "USB-A",
          "USB-C"
        ],
        "correcta": 1
      },
      {
        "id": "fh-029",
        "pregunta": "¿Qué tipo de cable es el que se ve en la imagen?",
        "respuestas": [
          "Cable de ethernet cruzado",
          "Cable de ethernet estandar",
          "Cable de ethernet trenzado",
          "Cable Lan"
        ],
        "correcta": 1
      },
      {
        "id": "fh-030",
        "pregunta": "¿Qué tipo de Bus podemos ver en la imagen?",
        "respuestas": [
          "USB-C",
          "USB-B",
          "USB-A",
          "MiniUSB"
        ],
        "correcta": 2
      },
      {
        "id": "fh-031",
        "pregunta": "¿Qué tipo de conexión es la que se ve en la imagen?",
        "respuestas": [
          "DVI-D",
          "VGA",
          "HDMI",
          "DVI-I"
        ],
        "correcta": 0
      },
      {
        "id": "fh-032",
        "pregunta": "¿Qué tipo de ranura de expansión son la primera y la útlima (visto desde arriba), que aparece en la placa base?",
        "respuestas": [
          "PCIe y PCI",
          "RAM y PCI",
          "PCIe y Socket",
          "PCI y Nvme"
        ],
        "correcta": 0
      },
      {
        "id": "fh-033",
        "pregunta": "¿Qué tipo de bus de datos podemos ver en la imagen?",
        "respuestas": [
          "USB-B",
          "USB-C",
          "USB-A",
          "HDMI"
        ],
        "correcta": 1
      },
      {
        "id": "fh-034",
        "pregunta": "¿que tipo de cable es el que se ve en la imagen?",
        "respuestas": [
          "Cable ethernet Estandar",
          "Cable ethernet Cruzado",
          "Cable de cobre de red",
          "Cable Lan"
        ],
        "correcta": 1
      },
      {
        "id": "fh-035",
        "pregunta": "¿Qué es un Mainframe?",
        "respuestas": [
          "Un tipo de servidor pequeño y económico utilizado en redes domésticas",
          "Un tipo de ordenador de grandes dimensiones",
          "Un dispositivo de almacenamiento de datos portátil",
          "Un software de gestión de bases de datos"
        ],
        "correcta": 1
      },
      {
        "id": "fh-036",
        "pregunta": "¿Qué tipo de adaptador de red se incluye en la memoria de los equipos informáticos de escritorio?",
        "respuestas": [
          "Adaptador 4G",
          "Adaptador Bluetooth",
          "Adaptador Gigabit Ethernet a 1000Mbps",
          "Adaptador Wifi e802 y Bluetooth 5.1"
        ],
        "correcta": 2
      },
      {
        "id": "fh-037",
        "pregunta": "¿Cuál de los siguientes modos de direccionamiento permite acceder directamente al valor del dato, sin consultar la memoria?",
        "respuestas": [
          "Relativo",
          "Inmediato",
          "Indirecto",
          "Directo"
        ],
        "correcta": 1
      },
      {
        "id": "fh-038",
        "pregunta": "¿Qué es el modo de direccionamiento indirecto?",
        "respuestas": [
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en un registro y en la memoria RAM",
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en la memoria RAM",
          "Un modo de direccionamiento en el que la dirección del oprando se encuentra en un registro y en la memoria caché",
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en un registro"
        ],
        "correcta": 3
      },
      {
        "id": "fh-039",
        "pregunta": "¿que tipo de conexion es el que se ve en la imagen?",
        "respuestas": [
          "HDMI",
          "VGA",
          "DVI-I",
          "DVI-D"
        ],
        "correcta": 2
      },
      {
        "id": "fh-040",
        "pregunta": "¿En qué normativa se regula el uso de los Equipos de Protección Individual (EPI)?",
        "respuestas": [
          "Ley de Seguridad Laboral 1982",
          "Real Decreto 154/2015, de 20 de febrero",
          "Real Decreto 773/1997, de 30 de mayo",
          "Código de Conducta de Seguridad en el Trabajo"
        ],
        "correcta": 2
      },
      {
        "id": "fh-041",
        "pregunta": "¿Qué tipo de operaciones realizaba la unidad aritmética central en la máquina de von Neumann?",
        "respuestas": [
          "Sumas y restas",
          "Adición, sustracción, multiplicación, división y raíz cuadrada",
          "Sumas, restas y operaciones lógicas",
          "Funciones exclusivamente trigonométricas"
        ],
        "correcta": 1
      },
      {
        "id": "fh-042",
        "pregunta": "El EPI que se usa en informática y telecomunicaciones es:",
        "respuestas": [
          "Integral",
          "General",
          "Parcial",
          "Específico"
        ],
        "correcta": 2
      },
      {
        "id": "fh-043",
        "pregunta": "¿Qué es un entorno de desarrollo integrado (IDE) en el contexto de la programación?",
        "respuestas": [
          "Un conjunto de programas que procesan datos para obtener un resultado determinado",
          "Un software que proporciona herramientas para el desarrollo de programas, como editores de código, depuradores y\ncompiladores",
          "Un programa que se utiliza para realizar pruebas de integración",
          "Un software que permite la gestión del hardware y las tareas de un ordenador"
        ],
        "correcta": 1
      },
      {
        "id": "fh-044",
        "pregunta": "¿Cuál es el nombre del software en red para Linux que permite a los clientes arrancar sin disco?",
        "respuestas": [
          "Samba",
          "DRBL",
          "NFS",
          "APACHE"
        ],
        "correcta": 1
      },
      {
        "id": "fh-045",
        "pregunta": "¿Cuál es la característica clave de la arquitectura de von Neumann?",
        "respuestas": [
          "Un tipo de procesador",
          "Uso exclusivo de cintas perforadas para almacenar programas",
          "Utiliza memorias separadas para programas y datos",
          "Permite el uso de programas almacenados en la misma RAM que los datos"
        ],
        "correcta": 3
      },
      {
        "id": "fh-046",
        "pregunta": "¿Qué es RAID?",
        "respuestas": [
          "Un sistema de almacenamiento en la nube.",
          "Un tipo de memoria RAM de alta velocidad.",
          "Un sistema de protección contra malware.",
          "Un sistema de almacenamiento que utiliza múltiples discos duros para mejorar la velocidad y la redundancia"
        ],
        "correcta": 3
      },
      {
        "id": "fh-047",
        "pregunta": "¿Qué es el firmware?",
        "respuestas": [
          "Un tipo de software que controla el hardware de un dispositivo",
          "Un tipo de software que controla el software de un dispositivo",
          "Un tipo de hardware que controla el hardware de un dispositivo",
          "Un tipo de hardware que controla el software de un dispositivo"
        ],
        "correcta": 0
      },
      {
        "id": "fh-048",
        "pregunta": "¿Qué es el chipset de la placa base?",
        "respuestas": [
          "Un conjunto de chips que se encargan de procesar las imágenes en el monitor",
          "Un conjunto de chips que se encargan de la gestión de los recursos del sistema",
          "Un conjunto de chips que se encargan de la gestión de la energía",
          "Un conjunto de chips que se encargan de almacenar datos de forma permanente en el sistema"
        ],
        "correcta": 1
      },
      {
        "id": "fh-049",
        "pregunta": "¿Qué es la desfragmentación del disco duro?",
        "respuestas": [
          "Un proceso para organizar los archivos en el disco duro para mejorar el rendimiento",
          "El proceso de convertir un disco duro mecánico en un disco duro sólido",
          "El proceso de crear una copia exacta de los datos del disco duro en otro dispositivo",
          "El proceso de borrar todos los archivos del disco para mejorar el rendimiento"
        ],
        "correcta": 0
      },
      {
        "id": "fh-050",
        "pregunta": "¿Qué es el bus ISA?",
        "respuestas": [
          "Un bus de expansión utilizado en los ordenadores portátiles",
          "Un bus de expansión utilizado en los primeros ordenadores personales",
          "Un bus de expansión utilizado en los dispositivos móviles",
          "Un bus de expansión utilizado en los servidores"
        ],
        "correcta": 1
      },
      {
        "id": "fh-051",
        "pregunta": "¿Qué organismo elabora los llamados convenios en materia laboral?",
        "respuestas": [
          "Agencia Europea para la Seguridad y la Salud en el Trabajo.",
          "Comisión Nacional de Seguridad y Salud en el Trabajo.",
          "Las consejerías de trabajo de las comunidades autónomas.",
          "La Organización Internacional del Trabajo."
        ],
        "correcta": 3
      },
      {
        "id": "fh-052",
        "pregunta": "¿Que es NTFS?",
        "respuestas": [
          "Un formato de archivos de grandes capacidades de Windows",
          "Un formato de archivos de máximo 4GB",
          "Un formato de archivos de grandes capacidades de Linux",
          "Un formato de archivos de MacOS"
        ],
        "correcta": 0
      },
      {
        "id": "fh-053",
        "pregunta": "Los SAI que solo actúan cuando se produce un corte de corriente eléctrica funcionan:",
        "respuestas": [
          "Con doble conversión",
          "En línea",
          "Fuera de línea",
          "En modo interactivo"
        ],
        "correcta": 2
      },
      {
        "id": "fh-054",
        "pregunta": "¿Qué es un puerto en un ordenador?",
        "respuestas": [
          "Un dispositivo de almacenamiento de datos",
          "Un dispositivo de entrada y salida de datos",
          "Un canal por donde circula la información que comparten dos programas",
          "Un componente que controla la velocidad del procesador"
        ],
        "correcta": 2
      },
      {
        "id": "fh-055",
        "pregunta": "¿Qué es la virtualización?",
        "respuestas": [
          "El proceso de ejecutar un sistema operativo en hardware físico sin ninguna capa adicional.",
          "La utilización de una sola computadora para realizar múltiples tareas al mismo tiempo.",
          "Un proceso para crear una maquina virtual que simula un sistema informático completo",
          "El proceso de realizar copias de seguridad de los datos en servidores remotos."
        ],
        "correcta": 2
      },
      {
        "id": "fh-056",
        "pregunta": "¿Qué tipos de aparatos pertenecen a la categoría de \"Aparatos de intercambio de temperatura\"?",
        "respuestas": [
          "Frigoríficos y congeladores",
          "Hornos y microondas",
          "Aspiradoras y robots de limpieza",
          "Lavadoras y secadoras"
        ],
        "correcta": 0
      },
      {
        "id": "fh-057",
        "pregunta": "¿Qué norma se utiliza generalmente para establecer los niveles de disponibilidad en los centros de proceso de datos?",
        "respuestas": [
          "ISO 27001",
          "GDPR",
          "TIA-942",
          "PCI-DSS"
        ],
        "correcta": 2
      },
      {
        "id": "fh-058",
        "pregunta": "¿Qué tipo de clientes se recomienda que tenga una solución de control remoto para diversos sistemas?",
        "respuestas": [
          "Clientes para Android únicamente",
          "Clientes para Windows únicamente",
          "Clientes para Linux únicamente",
          "Clientes para diversos sistemas, como Windows, Linux o Android, y que cumpla con todos los estándares de seguridad y provacidad recogidos en la RGPD"
        ],
        "correcta": 3
      },
      {
        "id": "fh-059",
        "pregunta": "¿Qué es la ESP?",
        "respuestas": [
          "Una carpeta especial de Windows donde se guarda la UEFI.",
          "El esquema de particiones EFI.",
          "La partición de sistema EFI donde se ubica el cargador de arranque.",
          "El cargador de arranque de Windows Vista en adelante."
        ],
        "correcta": 2
      },
      {
        "id": "fh-060",
        "pregunta": "¿Qué organismo es el encargado de controlar el cumplimiento de la normativa en materia de prevención de riesgos?",
        "respuestas": [
          "La Dirección General de la Policía",
          "El Ministerio de transparencia",
          "Inspección de trabajo y seguridad social",
          "La Seguridad Social"
        ],
        "correcta": 2
      },
      {
        "id": "fh-061",
        "pregunta": "Indica cuál de las siguientes afirmaciones es correcta:",
        "respuestas": [
          "En un disco duro con tres particiones primarias, todas son particiones activas.",
          "Los sistemas basados en UEFI utilizan un esquema de particiones MBR.",
          "El tamaño de las particiones es inamovible, no se puede aumentar ni reducir.",
          "En el esquema MBR podemos reemplazar una partición primaria por una extendida."
        ],
        "correcta": 3
      },
      {
        "id": "fh-062",
        "pregunta": "¿Qué es un clúster en el contexto de computación?",
        "respuestas": [
          "Un solo ordenador conectado a varios dispositivos de almacenamiento",
          "Un tipo de red local de ordenadores que no comparten recursos",
          "Un sistema de almacenamiento distribuido sin servidores",
          "Un conjunto de ordenadores unidos en red que se presentan y actúan como una única máquina"
        ],
        "correcta": 3
      },
      {
        "id": "fh-063",
        "pregunta": "¿Qué es una imagen del sistema?",
        "respuestas": [
          "Una copia exacta de las particiones donde está instalado el sistema operativo, incluyendo particiones ocultas",
          "Una copia del sistema operativo sin las particiones ocultas",
          "Un archivo que contiene únicamente los programas instalados",
          "Una copia de seguridad solo de los archivos personales del usuario"
        ],
        "correcta": 0
      },
      {
        "id": "fh-064",
        "pregunta": "¿Cuál es la principal causa de los accidentes laborales?",
        "respuestas": [
          "La falta de medidas de seguridad en el lugar de trabajo",
          "La falta de supervisión de los jefes",
          "La falta de interés de los trabajadores por su seguridad",
          "La falta de formación de los Trabajadores"
        ],
        "correcta": 0
      },
      {
        "id": "fh-065",
        "pregunta": "Definicion de rack",
        "respuestas": [
          "Armarios metálicos con bastidores denominados racks.",
          "Un software de gestión de servidores.",
          "Un dispositivo de almacenamiento en la nube.",
          "Un tipo de computadora portátil de alto rendimiento."
        ],
        "correcta": 0
      },
      {
        "id": "fh-066",
        "pregunta": "¿Qué función realiza la unidad de control (UC) de la CPU?",
        "respuestas": [
          "Configura los periféricos de entrada/salida",
          "Controla la temperatura del procesador",
          "Administra el almacenamiento externo del sistema",
          "Dirige la ejecución de las instrucciones"
        ],
        "correcta": 3
      },
      {
        "id": "fh-067",
        "pregunta": "¿Qué tipo de salidas de video son mas comunes en las tarjetas gráficas modernas?",
        "respuestas": [
          "RCA y Componentes",
          "DVI y SCART",
          "VGA y S-Video",
          "HDMI y Display Port"
        ],
        "correcta": 3
      },
      {
        "id": "fh-068",
        "pregunta": "¿Cuál es la definición correcta de enfermedad profesional?",
        "respuestas": [
          "Una enfermedad que es hereditaria y no está relacionada con el trabajo.",
          "Una enfermedad que se produce por causas relacionadas con el trabajo",
          "Una enfermedad que se transmite exclusivamente por contacto con personas infectadas.",
          "Una enfermedad que afecta a los trabajadores solo durante las horas laborales."
        ],
        "correcta": 1
      },
      {
        "id": "fh-069",
        "pregunta": "¿Qué es PATA (Parallel Advanced Technology Attachment )?",
        "respuestas": [
          "Una interfaz para conectar tarjetas gráficas modernas",
          "Un protocolo de red para comunicación entre computadoras",
          "Un tipo de conector USB de alta velocidad",
          "Una interfaz paralela para conectar discos duros y unidades ópticas"
        ],
        "correcta": 3
      },
      {
        "id": "fh-070",
        "pregunta": "Para una empresa que necesita tanto registrar y restringir el tráfico de la red como permitir a los empleados acceder a escritorios virtuales de manera remota, ¿qué combinación de servidores debería implementar?",
        "respuestas": [
          "Servidor web y servidor de imágenes.",
          "Servidor de correo electrónico y servidor de directorio.",
          "Servidor de escritorio remoto y virtualización y servidor de proxy.",
          "Servidor de base de datos y servidor de archivos."
        ],
        "correcta": 2
      },
      {
        "id": "fh-071",
        "pregunta": "¿Qué influyó en el diseño y evolución de las primeras máquinas precursoras?",
        "respuestas": [
          "La máquina conceptual ideada por Alan Turing en 1936",
          "Los trabajos de Charles Babbage en el siglo XVIII",
          "El desarrollo del sistema operativo UNIX",
          "La arquitectura de Steve Jobs propuesta en 1980"
        ],
        "correcta": 0
      },
      {
        "id": "fh-072",
        "pregunta": "¿Para qué se desarrolló originalmente la interfaz PATA?",
        "respuestas": [
          "Para conectar tarjetas gráficas al puerto AGP",
          "Para conectar unidades de almacenamiento al bus ISA",
          "Para conectar impresoras al puerto paralelo",
          "Para conectar dispositivos USB al sistema"
        ],
        "correcta": 1
      },
      {
        "id": "fh-073",
        "pregunta": "¿Cuál es la función principal de la interfaz Serial ATA (SATA)?",
        "respuestas": [
          "Conectar impresoras a través de puertos paralelos",
          "Conectar discos duros y unidades ópticas mediante una interfaz serial",
          "Conectar dispositivos por red local (LAN)",
          "Conectar monitores a tarjetas gráficas"
        ],
        "correcta": 1
      },
      {
        "id": "fh-074",
        "pregunta": "¿Cuál es la principal utilidad de la interfaz SCSI (Small Computer System Interface)?",
        "respuestas": [
          "Establecer conexiones inalámbricas entre computadoras",
          "Conectar teclados y ratones a través de puertos PS/2",
          "Conectar discos duros y otros periféricos de alto rendimiento",
          "Sustituir la conexión HDMI para salida de video"
        ],
        "correcta": 2
      },
      {
        "id": "fh-075",
        "pregunta": "¿Que significan las siglas CPU?",
        "respuestas": [
          "Central Processing Unit",
          "Central Processor Unit",
          "Control Processor Unit",
          "Control Parental Único"
        ],
        "correcta": 0
      },
      {
        "id": "fh-076",
        "pregunta": "¿Cual es el significado de CPD?",
        "respuestas": [
          "Un centro de producción de datos.",
          "Centro de procesamiento de datos.",
          "Un centro de programación de datos.",
          "Un centro de protección de datos."
        ],
        "correcta": 1
      },
      {
        "id": "fh-077",
        "pregunta": "¿Qué es el formato rápido en el proceso de formateo de una partición?",
        "respuestas": [
          "Un formato que elimina todos los datos anteriores que se pudieran haber almacenado en el disco.",
          "Un formato que prepara el sistema de archivos en la partición, pero no elimina los datos anteriores que se pudieran haber almacenado en el disco.",
          "Un formato que permite configurar la etiqueta del volumen y la compresión de los datos.",
          "Un formato que permite configurar el tamaño de la unidad de asignación."
        ],
        "correcta": 1
      },
      {
        "id": "fh-078",
        "pregunta": "¿Qué es el esquema de particiones GPT?",
        "respuestas": [
          "Un esquema de particiones obsoleto.",
          "Un esquema de particiones que permite crear hasta 128 particiones.",
          "Un esquema de particiones que solo permite crear una partición.",
          "Un esquema de particiones que permite crear hasta 4 particiones primarias."
        ],
        "correcta": 1
      },
      {
        "id": "fh-079",
        "pregunta": "¿Cuál es el nivel de disponibilidad mínimo en un CPD que cumple la normativa TIA 942?",
        "respuestas": [
          "99,56%",
          "99,74%",
          "99,67%",
          "99,98%"
        ],
        "correcta": 2
      },
      {
        "id": "fh-080",
        "pregunta": "¿Qué es la BIOS?",
        "respuestas": [
          "Un sistema operativo.",
          "Un programa que se encarga de la gestión de arranque del sistema",
          "Un programa que se encarga de la gestión de los recursos del sistema.",
          "Un programa que se encarga de la gestión de la energía."
        ],
        "correcta": 1
      },
      {
        "id": "fh-081",
        "pregunta": "¿Qué nombre recibe el componente del sistema que se encarga de las operaciones aritméticas y lógicas?",
        "respuestas": [
          "Registro de instrucciones",
          "Registro de direcciones",
          "Unidad aritmético-lógica (ALU)",
          "Unidad de control"
        ],
        "correcta": 2
      },
      {
        "id": "fh-082",
        "pregunta": "¿Qué es el sistema de archivos APFS?",
        "respuestas": [
          "Un sistema de archivos utilizado por los sistemas operativos de Android.",
          "Un sistema de archivos utilizado por los sistemas operativos de Linux.",
          "Un sistema de archivos utilizado por los sistemas operativos de Microsoft.",
          "Un sistema de archivos utilizado por los sistemas operativos de Apple."
        ],
        "correcta": 3
      },
      {
        "id": "fh-083",
        "pregunta": "¿Qué opciones de formato de sistema de archivos ofrece el asistente para nuevo volumen simple?",
        "respuestas": [
          "NTFS y exFAT.",
          "FAT32 y exFAT.",
          "NTFS, FAT32 y exFAT.",
          "NTFS y FAT32."
        ],
        "correcta": 0
      },
      {
        "id": "fh-084",
        "pregunta": "¿Qué es la exportación/importación de una máquina virtual?",
        "respuestas": [
          "La posibilidad de instalar una máquina virtual en otro equipo.",
          "La posibilidad de mover una máquina virtual a otro equipo o de guardarla como copia de seguridad.",
          "La posibilidad de crear una copia de seguridad de una máquina virtual.",
          "La posibilidad de actualizar una máquina virtual a una versión más reciente."
        ],
        "correcta": 1
      },
      {
        "id": "fh-085",
        "pregunta": "¿Qué temperatura es ideal para una sala con racks?",
        "respuestas": [
          "23-25 grados",
          "21-23 grados",
          "17-19 grados",
          "19-21 grados"
        ],
        "correcta": 1
      },
      {
        "id": "fh-086",
        "pregunta": "¿Cuál es la diferencia entre una partición primaria y una partición extendida?",
        "respuestas": [
          "Una partición primaria es una sección del disco duro que puede contener un sistema operativo o datos, y una partición extendida es una sección del disco duro que solo puede contener datos.",
          "Una partición primaria es una sección del disco duro que puede contener un sistema operativo, mientras que una partición extendida es una sección del disco duro que solo puede contener datos.",
          "Una partición primaria es una sección del disco duro que solo puede contener datos, mientras que una partición extendida es una sección del disco duro que puede contener un sistema operativo.",
          "Una partición primaria es una sección del disco duro que solo puede contener un sistema operativo, mientras que una partición extendida es una sección del disco duro que puede contener un sistema operativo o datos."
        ],
        "correcta": 0
      },
      {
        "id": "fh-087",
        "pregunta": "¿Qué es una copia de respaldo incremental?",
        "respuestas": [
          "Una copia de respaldo de aquellos archivos que hayan sido modificados desde la última copia de seguridad completa.",
          "Una copia de respaldo de sólo aquellos archivos que se hayan modificado desde la última copia realizada, ya sea incremental o completa.",
          "Una copia de respaldo que incluye todos los archivos contenidos en la ubicación que se desea respaldar.",
          "Una copia de respaldo que incluye solo los archivos eliminados desde la última copia de respaldo completa o incremental."
        ],
        "correcta": 1
      },
      {
        "id": "fh-088",
        "pregunta": "¿Qué es software libre?",
        "respuestas": [
          "El que libera su código permitiendo su mejora por parte de la comunidad.",
          "Aquel que no tiene ningún tipo de restricción de acceso y uso.",
          "El que se distribuye de forma gratuita.",
          "Aquel que garantiza las libertades de uso, estudio, distribución y mejora."
        ],
        "correcta": 3
      },
      {
        "id": "fh-089",
        "pregunta": "¿Cuántas unidades de disco idénticas son necesarias como mínimo para configurar una solucion RAID 5?",
        "respuestas": [
          "3",
          "4",
          "5",
          "6"
        ],
        "correcta": 0
      },
      {
        "id": "fh-090",
        "pregunta": "¿Qué es una imagen de software?",
        "respuestas": [
          "El proceso de crear una copia de seguridad de un sistema operativo y sus aplicaciones.",
          "Una fotografía de un programa de ordenador.",
          "Una copia exacta de un sistema operativo y sus aplicaciones.",
          "Una copia de seguridad de un sistema operativo y sus aplicaciones."
        ],
        "correcta": 2
      },
      {
        "id": "fh-091",
        "pregunta": "Según lo que dicta la normativa, el trabajador adquiere, en el uso de los EPIS, dos tipos de obligaciones:",
        "respuestas": [
          "De carácter subsidiario y propio.",
          "De carácter profesional y propio.",
          "De carácter personal e intransferible.",
          "De carácter subsidiario y público."
        ],
        "correcta": 0
      },
      {
        "id": "fh-092",
        "pregunta": "¿Cuál es el modo de funcionamiento de las controladoras SATA que aprovecha las características avanzadas del SATA y permite que la controladora integrada incremente el rendimiento de las unidades de almacenamiento optimizando el orden de las instrucciones?",
        "respuestas": [
          "IDE o legado",
          "SCSI",
          "AHCI o nativo",
          "RAID"
        ],
        "correcta": 2
      },
      {
        "id": "fh-093",
        "pregunta": "¿Qué es el protocolo DHCP?",
        "respuestas": [
          "Un protocolo de red que permite a los dispositivos obtener una dirección IP automáticamente.",
          "Un protocolo de enrutamiento que permite a los dispositivos comunicarse entre sí.",
          "Un protocolo de transferencia de archivos que permite la descarga de archivos desde un servidor remoto.",
          "Un protocolo de red que permite a los dispositivos obtener una dirección IP estáticamente."
        ],
        "correcta": 0
      },
      {
        "id": "fh-094",
        "pregunta": "¿Qué es una instantánea?",
        "respuestas": [
          "Es una copia del estado de un sistema de software en un momento determinado.",
          "Es el equivalente de la copia de seguridad para las máquinas virtuales, ya que la copia de seguridad sólo se permite a máquinas físicas.",
          "Es una copia del completa de los datos de la máquina anfitrión y de la máquina virtual.",
          "Es una copia del estado de la máquina virtual en el momento de su creación."
        ],
        "correcta": 0
      },
      {
        "id": "fh-095",
        "pregunta": "¿Qué es la memoria VRAM?",
        "respuestas": [
          "Es la memoria utilizada por los dispositivos de entrada y salida.",
          "La utilizada por el procesador.",
          "La memoria utilizada por el sistema operativo.",
          "La memoria RAM utilizada por la tarjeta gráfica."
        ],
        "correcta": 3
      },
      {
        "id": "fh-096",
        "pregunta": "¿Qué es el kernel del sistema operativo?",
        "respuestas": [
          "Un programa que se encarga de la gestión de la energía.",
          "Un programa que se encarga de la gestión del arranque del sistema.",
          "El núcleo del sistema operativo.",
          "Un programa que se encarga de la gestión de los recursos del sistema."
        ],
        "correcta": 2
      },
      {
        "id": "fh-097",
        "pregunta": "¿Qué no ofrecen los software de virtualización?",
        "respuestas": [
          "Gestión Remota",
          "Exportación",
          "Copias de seguridad",
          "Instantaneas"
        ],
        "correcta": 0
      },
      {
        "id": "fh-098",
        "pregunta": "¿Cuál es el mínimo de memoria VRAM recomendado para manejar gráficos a 1080p?",
        "respuestas": [
          "100MB",
          "4GB",
          "2GB",
          "1GB"
        ],
        "correcta": 1
      },
      {
        "id": "fh-099",
        "pregunta": "La Organización Internacional del Trabajo, en el convenio 155, habla sobre la salud y la seguridad de los trabajadores y del medio ambiente en el que se desarrolla la actividad laboral.",
        "respuestas": [
          "Verdadero",
          "Falso",
          "El convenio 155 se refiere únicamente a salarios",
          "El convenio 155 no trata el entorno laboral"
        ],
        "correcta": 0
      },
      {
        "id": "fh-100",
        "pregunta": "¿Cuál es la principal causa de los accidentes laborales?",
        "respuestas": [
          "La falta de supervisión por parte de los jefes.",
          "La falta de medidas de seguridad en el centro de trabajo.",
          "La falta de interés de los trabajadores por su seguridad.",
          "Falta de formación de los trabajadadores."
        ],
        "correcta": 1
      },
      {
        "id": "fh-101",
        "pregunta": "Los principales objetivos de la Directiva 2012/19/UE son:",
        "respuestas": [
          "Contribuir a la producción y el consumo sostenibles",
          "Hacer un uso más eficiente de los recursos",
          "Mejorar el comportamiento medioambiental de todos los actores implicados",
          "Todas son correctas"
        ],
        "correcta": 3
      },
      {
        "id": "fh-102",
        "pregunta": "Uno de los principales objetivos de la Directiva 2012/19/UE son:",
        "respuestas": [
          "Contribuir a la producción y el consumo sostenibles",
          "Controlar el cumplimiento de la normativa en materia de prevención de riesgos laborales",
          "Intercambiar información y experiencias entre todos los interesados en la promoción de la salud en el trabajo",
          "El análisis y el estudio de las condiciones de seguridad y salud en el trabajo, así como la promoción y el apoyo para su mejora."
        ],
        "correcta": 0
      },
      {
        "id": "fh-103",
        "pregunta": "¿Qué característica corresponde al esquema de particiones MBR?",
        "respuestas": [
          "Utiliza exclusivamente sistemas UEFI",
          "Permite reemplazar una partición primaria por una extendida",
          "No admite particiones lógicas",
          "Permite hasta 128 particiones"
        ],
        "correcta": 1
      },
      {
        "id": "fh-104",
        "pregunta": "¿Qué tipo de servidor gestiona credenciales y privilegios de acceso?",
        "respuestas": [
          "Servidor web",
          "Servidor de directorio",
          "Servidor de archivos",
          "Servidor proxy"
        ],
        "correcta": 1
      },
      {
        "id": "fh-105",
        "pregunta": "¿En qué unidad se mide la altura de un rack?",
        "respuestas": [
          "Pulgadas",
          "Vatios",
          "Unidades U",
          "Centímetros"
        ],
        "correcta": 2
      },
      {
        "id": "fh-106",
        "pregunta": "¿Qué es e lmodo de direccionamiento indirecto?",
        "respuestas": [
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en la memoria RAM",
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en un registro y en la memoria RAM",
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en un registro",
          "Un modo de direccionamiento en el que la dirección del operando se encuentra en un registro y en la memoria caché"
        ],
        "correcta": 2
      },
      {
        "id": "fh-107",
        "pregunta": "¿Qué característica distingue al bus PCI Express?",
        "respuestas": [
          "Enlaces serie punto a punto",
          "Transmisión en paralelo",
          "Uso de líneas de datos compartidas",
          "Baja velocidad de transferencia"
        ],
        "correcta": 0
      },
      {
        "id": "fh-108",
        "pregunta": "¿Qué es Bash?",
        "respuestas": [
          "El kernel de Linux",
          "Un gestor de ventanas",
          "Una interfaz gráfica de Windows",
          "Un intérprete de línea de comandos en Linux"
        ],
        "correcta": 3
      },
      {
        "id": "fh-109",
        "pregunta": "¿Cómo se instalan habitualmente los programas en Linux?",
        "respuestas": [
          "Mediante archivos .exe",
          "Desde repositorios de software",
          "Copiando archivos manualmente",
          "Usando el registro del sistema"
        ],
        "correcta": 1
      },
      {
        "id": "fh-110",
        "pregunta": "¿Qué tipo de copia de seguridad guarda todos los archivos seleccionados?",
        "respuestas": [
          "Completa",
          "Selectiva",
          "Incremental",
          "Diferencial"
        ],
        "correcta": 0
      },
      {
        "id": "fh-111",
        "pregunta": "¿Qué método permite guardar el estado de una máquina virtual en un momento concreto?",
        "respuestas": [
          "Clonación",
          "Instantanea",
          "Migración P2V",
          "Exportación"
        ],
        "correcta": 1
      },
      {
        "id": "fh-112",
        "pregunta": "¿Qué herramienta se utiliza en Linux para crear y restaurar imágenes de disco?",
        "respuestas": [
          "CloneZilla",
          "BitLocker",
          "Bash",
          "UFW"
        ],
        "correcta": 0
      },
      {
        "id": "fh-113",
        "pregunta": "¿Qué es una imagen del sistema?",
        "respuestas": [
          "Una copia solo de archivos personales",
          "Una sincronización en la nube",
          "Una copia exacta de las particiones del sistema",
          "Una copia incremental de datos"
        ],
        "correcta": 2
      },
      {
        "id": "fh-114",
        "pregunta": "¿Qué tipo de servidor gestiona credenciales y privilegios de acceso?",
        "respuestas": [
          "Servidor proxy",
          "Servidor de directorio",
          "Servidor web",
          "Servidor de archivos"
        ],
        "correcta": 1
      },
      {
        "id": "fh-115",
        "pregunta": "¿Qué dispositivo mantiene alimentados los equipos ante un corte eléctrico?",
        "respuestas": [
          "Transformador",
          "Estabilizador",
          "SAI",
          "Grupo electrógeno"
        ],
        "correcta": 2
      },
      {
        "id": "fh-116",
        "pregunta": "¿Qué componente del sistema operativo se ejecuta en modo privilegiado?",
        "respuestas": [
          "El shell",
          "El gestor de archivos",
          "La interfaz gráfica",
          "El kernel"
        ],
        "correcta": 3
      },
      {
        "id": "fh-117",
        "pregunta": "¿Qué ventaja principal ofrece un clúster de servidores?",
        "respuestas": [
          "Reducción del número de usuarios",
          "Menor consumo eléctrico",
          "Mayor complejidad de gestión",
          "Alta disponibilidad del servicio"
        ],
        "correcta": 3
      }
    ]
  },
  {
    "id": "iso-examen-2026",
    "asignaturaId": "iso",
    "titulo": "ISO · Examen 2026",
    "descripcion": "Banco completo de Implantación de Sistemas Operativos importado de Daypo, con las 98 preguntas y corrección inmediata.",
    "actualizado": "12/12/2026",
    "fuente": {
      "nombre": "Daypo · ISO ASIR ILERNA 2026",
      "url": "https://www.daypo.com/implementacion-sistemas-operativos-iso-asir-ilerna-examen-2026.html"
    },
    "preguntas": [
      {
        "id": "iso-001",
        "pregunta": "¿Qué instrucción en Linux se utiliza para modificar la prioridad de un proceso?",
        "respuestas": [
          "priority",
          "Renice",
          "Set-Priority",
          "Nice"
        ],
        "correcta": 1
      },
      {
        "id": "iso-002",
        "pregunta": "¿Qué comando en Linux se usa para gestionar volúmenes lógicos en LVM?",
        "respuestas": [
          "mount.",
          "lvcreate.",
          "vgcreate",
          "pvdisplay"
        ],
        "correcta": 1
      },
      {
        "id": "iso-003",
        "pregunta": "¿Qué ocurre cuando se establece una política de bloqueo de cuentas en un dominio?",
        "respuestas": [
          "Las cuentas se bloquean tras un número predefinido de intentos de inicio de sesión fallidos.",
          "Las cuentas se eliminan automáticamente",
          "Se restablecen las contraseñas a valores por defecto",
          "Los registros de inicio de sesión se desactivan"
        ],
        "correcta": 0
      },
      {
        "id": "iso-004",
        "pregunta": "En Windows, ¿dónde se encuentra el Administrador de dispositivos?",
        "respuestas": [
          "Sistema > Administrar dispositivos",
          "Herramientas administrativas > Servicios",
          "Panel de Control > Administrador de dispositivos",
          "Inicio > Configuración > Dispositivos"
        ],
        "correcta": 2
      },
      {
        "id": "iso-005",
        "pregunta": "¿Qué tipo de licencia permite la modificación y redistribución del software bajo las mismas condiciones que el original?",
        "respuestas": [
          "Licencia BSD",
          "Licencia por volumen",
          "Licencia OEM",
          "Licencia GPL"
        ],
        "correcta": 3
      },
      {
        "id": "iso-006",
        "pregunta": "¿Qué comando en Linux nos permite ver la lista de todos los procesos en ejecución?",
        "respuestas": [
          "netstat",
          "top",
          "ls",
          "ps -e"
        ],
        "correcta": 3
      },
      {
        "id": "iso-007",
        "pregunta": "¿Qué instrucción de Linux se utiliza para enviar una señal para forzar la terminación de un proceso?",
        "respuestas": [
          "kill -9 PID",
          "stop PID",
          "exit PID",
          "terminate PID"
        ],
        "correcta": 0
      },
      {
        "id": "iso-008",
        "pregunta": "En una jerarquía de dominios, ¿qué es un subdominio?",
        "respuestas": [
          "Un dominio que se usa solo para autenticar usuarios remotos",
          "Un dominio que no tiene controladores de dominio",
          "Un dominio que forma parte de otro dominio principal, permitiendo una mejor organización",
          "Un dominio que está desconectado de la red principal"
        ],
        "correcta": 2
      },
      {
        "id": "iso-009",
        "pregunta": "¿Cuál es la principal diferencia entre un grupo de trabajo y un dominio en la administración de red?",
        "respuestas": [
          "El dominio opera únicamente en redes locales",
          "Ambos son iguales en administración",
          "El dominio tiene un control de acceso centralizado, mientras que en un grupo de trabajo no hay control central",
          "Un grupo de trabajo es más seguro que un dominio"
        ],
        "correcta": 2
      },
      {
        "id": "iso-010",
        "pregunta": "¿Qué protocolo se utiliza comúnmente en dominios para la gestión de directorios?",
        "respuestas": [
          "IPX/SPX",
          "FTP",
          "HTTP",
          "LDAP"
        ],
        "correcta": 3
      },
      {
        "id": "iso-011",
        "pregunta": "¿Qué herramienta se utiliza para modificar las cuentas de equipo en Active Directory?",
        "respuestas": [
          "Usuarios y Equipos de Active Directory (dsa.msc)",
          "Gestor de Dispositivos",
          "Panel de Control de Windows",
          "Centro de Administración de Active Directory"
        ],
        "correcta": 0
      },
      {
        "id": "iso-012",
        "pregunta": "¿Cuál de las siguientes opciones NO es una herramienta para asegurar un sistema operativo?",
        "respuestas": [
          "Herramientas de configuración segura",
          "Herramientas de antivirus",
          "Herramientas de control de acceso",
          "Herramientas de auditoría de seguridad"
        ],
        "correcta": 3
      },
      {
        "id": "iso-013",
        "pregunta": "¿Cuál es el objetivo principal del proceso de arranque en un sistema operativo?",
        "respuestas": [
          "Inicializar la BIOS",
          "Cargar el sistema operativo en memoria",
          "Ejecutar aplicaciones de usuario",
          "Comprobar la velocidad de conexión"
        ],
        "correcta": 1
      },
      {
        "id": "iso-014",
        "pregunta": "¿Qué nombre recibe el archivo que contiene las configuraciones de arranque del sistema operativo en Windows?",
        "respuestas": [
          "system.cfg",
          "bootmgr",
          "grub.cfg",
          "BCD (Boot Configuration Data)"
        ],
        "correcta": 3
      },
      {
        "id": "iso-015",
        "pregunta": "¿Cuál es el nombre del proceso anfitrión de servicios en Windows?",
        "respuestas": [
          "taskhost.exe",
          "svchost.exe",
          "services.exe",
          "processhost.exe"
        ],
        "correcta": 1
      },
      {
        "id": "iso-016",
        "pregunta": "¿Qué tipo de proceso crea un servicio en segundo plano en Linux?",
        "respuestas": [
          "Container",
          "Process",
          "Daemon",
          "Thread"
        ],
        "correcta": 2
      },
      {
        "id": "iso-017",
        "pregunta": "En Linux, ¿qué comando se utiliza para obtener la información sobre el hardware conectado?",
        "respuestas": [
          "lspci",
          "dmesg",
          "uname",
          "hwinfo"
        ],
        "correcta": 0
      },
      {
        "id": "iso-018",
        "pregunta": "¿Qué instrucción en Linux se utiliza para modificar la prioridad de un proceso?",
        "respuestas": [
          "priority",
          "renice",
          "nice",
          "set-priority"
        ],
        "correcta": 1
      },
      {
        "id": "iso-019",
        "pregunta": "¿Cuál de las siguientes es una técnica para garantizar la tolerancia a fallos en software?",
        "respuestas": [
          "Uso de hardware redundante en servidores.",
          "Instalación de sistemas operativos adicionales.",
          "Optimización de configuraciones del sistema operativo.",
          "Implementación de copias de seguridad."
        ],
        "correcta": 3
      },
      {
        "id": "iso-020",
        "pregunta": "¿Qué comando en Linux se usa para gestionar volúmenes lógicos en LVM?",
        "respuestas": [
          "lvcreate",
          "pvdisplay",
          "mount",
          "vgcreate"
        ],
        "correcta": 0
      },
      {
        "id": "iso-021",
        "pregunta": "¿Cuál de las siguientes afirmaciones sobre las unidades organizativas (OU) en Active Directory es correcta?",
        "respuestas": [
          "Las OU no pueden contener otros contenedores",
          "Las OU no se pueden usar para delegar autoridad administrativa",
          "Las OU son contenedores que solo pueden contener usuarios",
          "Las OU permiten organizar objetos y aplicar políticas de grupo a múltiples usuarios y recursos"
        ],
        "correcta": 3
      },
      {
        "id": "iso-022",
        "pregunta": "¿Qué permite el protocolo LDAP en un entorno de red?",
        "respuestas": [
          "Transferencia de correo electrónico",
          "Gestión centralizada de servicios de directorio y autenticación de usuarios",
          "Acceso remoto a otras redes",
          "Transferencia de archivos"
        ],
        "correcta": 1
      },
      {
        "id": "iso-023",
        "pregunta": "¿Cuál es la principal diferencia entre un grupo de trabajo y un dominio en la administración de red?",
        "respuestas": [
          "El dominio opera únicamente en redes locales",
          "Un grupo de trabajo es más seguro que un dominio",
          "Ambos son iguales en administración",
          "El dominio tiene un control de acceso centralizado, mientras que en un grupo de trabajo no hay control central"
        ],
        "correcta": 3
      },
      {
        "id": "iso-024",
        "pregunta": "En un dominio de Active Directory, ¿dónde se encuentran por defecto las cuentas de equipo cuando se crean?",
        "respuestas": [
          "En el contenedor llamado Computers.",
          "En la configuración avanzada",
          "En la Unidad Organizativa especificada",
          "En la papelera de reciclaje"
        ],
        "correcta": 0
      },
      {
        "id": "iso-025",
        "pregunta": "El asistente para la delegación de control se utiliza desde:",
        "respuestas": [
          "El complemento Usuarios y Equipos de Active Directory (dsa.msc)",
          "La Configuración del Sistema",
          "El Panel de Control",
          "La Consola de Administración Remota"
        ],
        "correcta": 0
      },
      {
        "id": "iso-026",
        "pregunta": "En términos de monitorización del rendimiento, ¿qué significa el término 'umbral'?",
        "respuestas": [
          "Límite establecido para activar una alerta",
          "Promedio de uso de recursos",
          "Registro de eventos críticos",
          "Valor mínimo aceptable para funciones"
        ],
        "correcta": 0
      },
      {
        "id": "iso-027",
        "pregunta": "¿Qué función tiene el Visor de eventos en Windows?",
        "respuestas": [
          "Registrar y visualizar sucesos del sistema",
          "Gestionar usuarios y grupos",
          "Actualizar controladores de dispositivos",
          "Administrar recursos de hardware"
        ],
        "correcta": 0
      },
      {
        "id": "iso-028",
        "pregunta": "¿Qué tipo de monitorización permite el análisis estadístico a lo largo del tiempo en un sistema?",
        "respuestas": [
          "Monitorización en tiempo real",
          "Análisis de rendimiento inmediato",
          "Monitorización continuada",
          "Monitorización de eventos"
        ],
        "correcta": 2
      },
      {
        "id": "iso-029",
        "pregunta": "¿Cuál de los siguientes eventos se monitoriza para gestionar la disponibilidad de recursos en tiempo real?",
        "respuestas": [
          "Instalaciones de software",
          "Accesos no autorizados",
          "Rendimiento del equipo",
          "Errores aplicativos"
        ],
        "correcta": 2
      },
      {
        "id": "iso-030",
        "pregunta": "¿Qué función cumple el Registro de Windows en la administración del sistema operativo?",
        "respuestas": [
          "Almacena configuraciones y opciones de software",
          "Actualizar software de manera programada",
          "Ejecutar aplicaciones automáticamente",
          "Proteger contra amenazas externas"
        ],
        "correcta": 0
      },
      {
        "id": "iso-031",
        "pregunta": "¿Cuáles son los dos tipos de OU (Unidades Organizativas)?",
        "respuestas": [
          "De cuentas y de recursos",
          "Manuales y automáticas",
          "Estáticas y dinámicas",
          "Primarias y secundarias"
        ],
        "correcta": 0
      },
      {
        "id": "iso-032",
        "pregunta": "¿Cuál de las siguientes opciones es un software válido para crear instalaciones desatendidas en Ubuntu?",
        "respuestas": [
          "Gimp",
          "Kickstart",
          "VLC Media Player",
          "Brasero"
        ],
        "correcta": 1
      },
      {
        "id": "iso-033",
        "pregunta": "¿Qué tipo de ACE se utiliza para denegar derechos de acceso a un administrador de confianza?",
        "respuestas": [
          "ACE de acceso permitido (DACL).",
          "ACE de acceso genérico.",
          "ACE de auditoría del sistema (SACL).",
          "ACE de acceso denegado (DACL)."
        ],
        "correcta": 3
      },
      {
        "id": "iso-034",
        "pregunta": "¿Cuál es una unidad organizativa en el active directory?",
        "respuestas": [
          "Una dirección de red que sirve de conexión a un equipo para salir a otra red.",
          "Un contenedor lógico usado para organizar y gestionar relaciones en un dominio.",
          "Conjuntos de reglas y configuraciones para garantizar la seguridad en la red",
          "Un contenedor físico"
        ],
        "correcta": 1
      },
      {
        "id": "iso-035",
        "pregunta": "Que significan las siglas WSDD en Linux?",
        "respuestas": [
          "Web System Data Distributor",
          "Windows Service Domain Deployment",
          "Web Services Dynamic Discovery",
          "World Services Domain Deployment"
        ],
        "correcta": 2
      },
      {
        "id": "iso-036",
        "pregunta": "¿Qué es %windir%?",
        "respuestas": [
          "Un programa que se ejecuta para actualizar Windows.",
          "La carpeta donde se almacenan todos los documentos de usuario.",
          "El archivo donde se guardan los programas de terceros.",
          "La variable que representa el directorio de instalación de Windows."
        ],
        "correcta": 3
      },
      {
        "id": "iso-037",
        "pregunta": "Significado de CPU",
        "respuestas": [
          "Controler Process Unit",
          "Central Processing Unit",
          "Control Processing United",
          "Control Processing Unit"
        ],
        "correcta": 1
      },
      {
        "id": "iso-038",
        "pregunta": "¿Que herramienta configura directivas locales de seguridad?",
        "respuestas": [
          "gpedit.msc",
          "cmd.exe",
          "secpol.msc",
          "msconfig"
        ],
        "correcta": 2
      },
      {
        "id": "iso-039",
        "pregunta": "¿Qué es un token de acceso en Windows?",
        "respuestas": [
          "Un mecanismo de autenticación que contiene permisos y privilegios de un usuario.",
          "Un servicio de respaldo de datos en Windows.",
          "Un identificador único para cada usuario en el sistema.",
          "Una politica de gestión de contraseñas donde se impone un límite mínimo de caracteres para la resolución de contraseñas"
        ],
        "correcta": 0
      },
      {
        "id": "iso-040",
        "pregunta": "¿Cuál es el demonio de descubrimiento de servicios web recomendado para recuperar la funcionalidad de SMB en Windows?",
        "respuestas": [
          "wsdd",
          "smbd",
          "smbdiscovery",
          "wsddiscovery"
        ],
        "correcta": 0
      },
      {
        "id": "iso-041",
        "pregunta": "¿Qué significa el acrónimo GPO?",
        "respuestas": [
          "Global protocol operations",
          "Group policy object",
          "Group profile options",
          "General protocol output"
        ],
        "correcta": 1
      },
      {
        "id": "iso-042",
        "pregunta": "¿Qué comando se utiliza para montar un recurso compartido en una unidad en Windows desde el símbolo del sistema (CMD)?",
        "respuestas": [
          "mount -o anon",
          "ping",
          "ssh -i",
          "mount | grep nfs"
        ],
        "correcta": 0
      },
      {
        "id": "iso-043",
        "pregunta": "¿En qué archivo se configuran las búsquedas DNS en Linux?",
        "respuestas": [
          "/etc/hosts",
          "/etc/resolv.conf",
          "/etc/nsswitch.conf",
          "/etc/hostname"
        ],
        "correcta": 2
      },
      {
        "id": "iso-044",
        "pregunta": "Que significan las siglas WSDD en Linux?",
        "respuestas": [
          "Windows Service Domain Deployment",
          "Web Services Dynamic Discovery",
            "Windows Service Device Directory",
          "Web System Data Distributor"
        ],
        "correcta": 1
      },
      {
        "id": "iso-045",
        "pregunta": "¿Cuál es el comando adecuado para añadir un usuario a Samba en un sistema Linux?",
        "respuestas": [
          "sudo useradd usuario",
          "sudo smbpasswd -a usuario",
          "sudo smbadd -u usuario",
          "sudo adduser usuario"
        ],
        "correcta": 1
      },
      {
        "id": "iso-046",
        "pregunta": "¿Qué es un token de acceso en Windows?",
        "respuestas": [
          "Un servicio de respaldo de datos en Windows",
          "Un identificador único para cada usuario en el sistema",
          "Un mecanismo de autenticación que contiene permisos y privilegios de un usuario",
          "Un agente que monitoriza en tiempo real donde hace click el usuario"
        ],
        "correcta": 2
      },
      {
        "id": "iso-047",
        "pregunta": "¿Qué contienen las listas de control de acceso ACL en Windows?",
        "respuestas": [
          "Contraseñas de usuario",
          "Entradas de control de acceso ACE",
          "Nombres de grupos de trabajo",
          "Configuraciones de red"
        ],
        "correcta": 1
      },
      {
        "id": "iso-048",
        "pregunta": "¿Cuál es el orden en el cual se realiza la resolución de nombres en Windows?",
        "respuestas": [
          "Consultar la cache de nombres y el archivo hosts, en segundo lugar el servidor DNS y si ambos fracasan, pasa a probar con la resolución de nombres NetBIOS",
          "Consultar primero el servidor DNS, luego la resolución de nombres NetBIOS y por último lugar la caché de nombres",
          "Consulta primero el archivo hosts, luego el servidor DNS y si falla, la resolución de nombres NetBIOS",
          "Consultar primero el servidor DNS, luego la caché de nombres y el archivo host y si ambos fallan, consultar la resolución de nombres NetBIOS"
        ],
        "correcta": 0
      },
      {
        "id": "iso-049",
        "pregunta": "¿Donde se ubica el archivo host en Windows?",
        "respuestas": [
          "C:\\Windows\\System32",
          "C:\\Windows\\System32\\drivers",
          "C:\\Windows\\System32\\hostinger",
          "C:\\Windows\\System32\\drivers\\etc"
        ],
        "correcta": 3
      },
      {
        "id": "iso-050",
        "pregunta": "¿Cuál de las siguientes afirmaciones sobre el testigo o token de acceso en Windows es verdadera?",
        "respuestas": [
          "Se crea al iniciar el sistema operativo",
          "Se replica en cada proceso que ejecuta un usuario",
          "Contiene información sobre todos los usuarios del dominio",
          "Contiene información sobre el sistema operativo"
        ],
        "correcta": 1
      },
      {
        "id": "iso-051",
        "pregunta": "¿Cuál de las siguientes opciones suele requerir una licencia de servidor?",
        "respuestas": [
          "Navegadores Web",
          "Servidores de bases de datos",
          "Sistemas operativos de estaciones de trabajo",
          "Aplicaciones de procesamiento de texto"
        ],
        "correcta": 1
      },
      {
        "id": "iso-052",
        "pregunta": "¿En que anillo de protección se encuentra la ejecución de apps Windows?",
        "respuestas": [
          "Anillo 1",
          "Anillo 2",
          "Anillo 3",
          "Anillo 0"
        ],
        "correcta": 2
      },
      {
        "id": "iso-053",
        "pregunta": "En una instalación desatendida de Windows, para un equipo con UEFI, ¿Cuántas particiones debenos crear como mínimo y con qué valor de tipo?",
        "respuestas": [
          "Tres: EFI, MSR y Windows",
          "Cuatro: EFI, MSR y dos de tipo primario",
          "Dos: MSR y una de tipo primario",
          "Cuatro: WinRe, EFI, MSR y Windows"
        ],
        "correcta": 3
      },
      {
        "id": "iso-054",
        "pregunta": "¿Cual es el proposito de la cuenta de equipo de Windows?",
        "respuestas": [
          "Autenticar el equipo dentro del dominio",
          "Almacenar perfiles móviles y configuraciones de usuario",
          "Gestionar permisos de archivos y carpetas de los usuarios locales",
          "Permitir el inicio de sesión interactivo"
        ],
        "correcta": 0
      },
      {
        "id": "iso-055",
        "pregunta": "¿Que es Mercurial?",
        "respuestas": [
          "Un sistema de control de versiones centralizado",
          "Una herramienta exclusiva para gestionar repositorios remotos",
          "Un lenguaje de programación orientado a la gestión de versiones",
          "Un sistema de control de versiones distribuido, similar a Git"
        ],
        "correcta": 3
      },
      {
        "id": "iso-056",
        "pregunta": "Para crear un recurso compartido en Windows, se debe:",
        "respuestas": [
          "Seleccionar la carpeta que quieres compartir, ir a Propiedades, pestaña Compartir y configurar los permisos",
          "Instalar un programa adicional de terceros para habilitar el recurso compartido",
          "Modificar el registro de Windows para crear un recurso compartido manualmente",
          "Usar únicamente la línea de comandos sin acceder a las propiedades de la carpeta"
        ],
        "correcta": 0
      },
      {
        "id": "iso-057",
        "pregunta": "Para que Windows Server Update Services (WSUS) funcione correctamente, es necesario:",
        "respuestas": [
          "Que Internet Information Services (IIS) esté instalado y configurado",
          "Tener obligatoriamente SQL Server instalado en la misma máquina",
          "Que el servicio de impresión de Windows esté habilitado",
          "Una cuenta de dominio con permisos de administrador local en todos los clientes"
        ],
        "correcta": 0
      },
      {
        "id": "iso-058",
        "pregunta": "Cuando un usuario inicia sesión por primera vez con un perfil móvil en Windows:",
        "respuestas": [
          "Se crea automáticamente una carpeta en el contenedor de perfiles del servidor",
          "El usuario debe crear manualmente su carpeta en el servidor antes de iniciar sesión",
          "Se almacena el perfil únicamente en el equipo local y no en el servidor",
          "El sistema solicita al usuario seleccionar qué carpetas sincronizar con el servidor"
        ],
        "correcta": 0
      },
      {
        "id": "iso-059",
        "pregunta": "¿Es posible anidar una OU dentro de otra OU en Active Directory?",
        "respuestas": [
          "Sí, se pueden anidar OUs para organizar jerarquías y delegar administración",
          "No, las OUs solo pueden contener usuarios y equipos, nunca otras OUs",
          "Solo se puede anidar OUs si pertenecen a distintos dominios",
          "Sí, pero esto crea automáticamente un bucle que impide aplicar políticas de grupo"
        ],
        "correcta": 0
      },
      {
        "id": "iso-060",
        "pregunta": "En Linux, el directorio /etc se utiliza para:",
        "respuestas": [
          "Almacenar la configuración del sistema y aplicaciones",
          "Guardar los archivos personales de los usuarios",
          "Almacenar los binarios ejecutables del sistema",
          "Contener los dispositivos montados y los puntos de montaje"
        ],
        "correcta": 0
      },
      {
        "id": "iso-061",
        "pregunta": "Los scripts de inicio y apagado en Windows se ejecutan con la cuenta:",
        "respuestas": [
          "Sistema local",
          "Administrador del dominoi",
          "Usuario registrado",
          "Invitado"
        ],
        "correcta": 0
      },
      {
        "id": "iso-062",
        "pregunta": "Una CAL de usuario (Client Access License) permite:",
        "respuestas": [
          "Que un usuario acceda a todos los equipos de la red",
          "Que un equipo acceda a cualquier servidor de la red",
          "Acceder únicamente al servidor donde se compró la CAL",
          "Administrar cuentas de usuario del dominio"
        ],
        "correcta": 0
      },
      {
        "id": "iso-063",
        "pregunta": "En Windows, la variable %windir% indica:",
        "respuestas": [
          "La ruta del directorio de instalación de Windows",
          "La ruta del directorio de documentos del usuario",
          "La ruta temporal de descargas de Internet",
          "La ubicación de los archivos de registro del sistema"
        ],
        "correcta": 0
      },
      {
        "id": "iso-064",
        "pregunta": "En Windows, las carpetas o unidades que terminan con $ (Ejemplo: C$) son:",
        "respuestas": [
          "Recursos compartidos ocultos",
          "Atajos a aplicaciones del sistema",
          "Directorios temporales",
          "Carpetas de solo lectura para invitados"
        ],
        "correcta": 0
      },
      {
        "id": "iso-065",
        "pregunta": "Los scripts de Windows se pueden asociar a los siguientes eventos:",
        "respuestas": [
          "Encendido, apagado, inicio de sesión y cierre de sesión",
          "Instalación de programas, actualización de drivers, apagado y cierre de sesión",
          "Inicio de sesión, cierre de sesión, suspensión y hibernación",
          "Encendido, reinicio, bloqueo de pantalla y cierre de sesión"
        ],
        "correcta": 0
      },
      {
        "id": "iso-066",
        "pregunta": "En Active Directory, normalizar un DN (Distinguished Name) consiste en:",
        "respuestas": [
          "Eliminar espacios después de una coma",
          "Cambiar el nombre de dominio principal",
          "Convertir el DN a mayúsculas",
          "Eliminar usuarios duplicados del directorio"
        ],
        "correcta": 0
      },
      {
        "id": "iso-067",
        "pregunta": "En Windows Server, los protocolos que se pueden usar para replicar datos son:",
        "respuestas": [
          "RCP y SMTP",
          "FTP y HTTP",
          "TCP/IP",
          "BOB y POP"
        ],
        "correcta": 0
      },
      {
        "id": "iso-068",
        "pregunta": "Para restringir los horarios de inicio de sesión en un dominio, se utiliza:",
        "respuestas": [
          "El Editor de directivas de grupo (GPO)",
          "El Administrador de tareas de Windows",
          "El Panel de control de usuarios locales",
          "La línea de comandos"
        ],
        "correcta": 0
      },
      {
        "id": "iso-069",
        "pregunta": "¿Cuál es el comando que elimina un directorio vacío tanto en Windows como en Linux?",
        "respuestas": [
          "rmdir",
          "rm",
          "erase",
          "rm del"
        ],
        "correcta": 0
      },
      {
        "id": "iso-070",
        "pregunta": "El demonio smbd en Linux/Unix se utiliza para:",
        "respuestas": [
          "Dar acceso remoto a archivos e impresoras compartidas (Samba)",
          "Gestionar servicios web en Apache",
          "Controlar la base de datos de usuarios locales",
          "Sincronizar la hora del sistema con servidores NTP"
        ],
        "correcta": 0
      },
      {
        "id": "iso-071",
        "pregunta": "Una licencia ML por usuario permite:",
        "respuestas": [
          "Que un usuario acceda a cualquier OS desde cualquier dispositivo",
          "Que un dispositivo acceda a un único servidor",
          "Que un usuario acceda solo desde un equipo específico",
          "Que un dispositivo acceda a varios servidores sin límite de usuarios"
        ],
        "correcta": 0
      },
      {
        "id": "iso-072",
        "pregunta": "¿Cuál de las siguientes no es una variable de entorno de Windows?",
        "respuestas": [
          "%userdata%",
          "%windir%",
          "%temp%",
          "%userprofile%"
        ],
        "correcta": 0
      },
      {
        "id": "iso-073",
        "pregunta": "¿Cuáles de los siguientes son sistemas de control de versiones?",
        "respuestas": [
          "Monotone",
          "Mercurial",
          "Git",
          "Todas son correctas"
        ],
        "correcta": 3
      },
      {
        "id": "iso-074",
        "pregunta": "Las variables de entorno en Windows se utilizan para:",
        "respuestas": [
          "Facilitar la configuración y acceso a rutas y parámetros del sistema",
          "Almacenar contraseñas de usuario",
          "Ejecutar automáticamente programas al iniciar sesión",
          "Registrar eventos del sistema en el visor de eventos"
        ],
        "correcta": 0
      },
      {
        "id": "iso-075",
        "pregunta": "La instalación desatendida se utiliza para:",
        "respuestas": [
          "Ahorrar tiempo y recursos",
          "Obligar al usuario a configurar manualmente cada opción",
          "Instalar solo programas de terceros",
          "Actualizar Windows automáticamente sin reiniciar"
        ],
        "correcta": 0
      },
      {
        "id": "iso-076",
        "pregunta": "Un grupo de trabajo en Windows se caracteriza por:",
        "respuestas": [
          "No tener administración centralizada",
          "Gestionar usuarios y permisos desde un servidor central",
          "Requerir controladores de dominio para funcionar",
          "Permitir iniciar sesión solo con cuentas de administrador"
        ],
        "correcta": 0
      },
      {
        "id": "iso-077",
        "pregunta": "Un dominio en Windows se caracteriza por:",
        "respuestas": [
          "Tener administración centralizada",
          "No permitir iniciar sesión con cuentas de usuario",
          "Requerir controladores de dominio para funcionar",
          "No puede aplicar políticas de seguridad a los equipos"
        ],
        "correcta": 0
      },
      {
        "id": "iso-078",
        "pregunta": "En UltraVNC, el Server se debe instalar en:",
        "respuestas": [
          "Los equipos que se quieren controlar",
          "El ordenador desde el que se va a conectar",
          "En el equipo denominado controlador",
          "Solo en servidores con Windows Server"
        ],
        "correcta": 0
      },
      {
        "id": "iso-079",
        "pregunta": "En UltraVNC, el Viewer se debe instalar en:",
        "respuestas": [
          "El equipo controlador",
          "Todos los equipos de la red que se quieran controlar",
          "Solo en servidores con Windows Server",
          "En cualquier dispositivo con Linux"
        ],
        "correcta": 0
      },
      {
        "id": "iso-080",
        "pregunta": "El demonio WSDD sirve para:",
        "respuestas": [
          "Descubrir servicios web en la red",
          "Administrar usuarios locales del sistema",
          "Sincronizar la hora con servidores NTP",
          "Controlar el firewall y puertos abiertos"
        ],
        "correcta": 0
      },
      {
        "id": "iso-081",
        "pregunta": "¿Cuál es la principal desventaja de RAID 0?",
        "respuestas": [
          "Todas las configuraciones de RAID son más costosas que RAID 0.",
          "No ofrece redundancia; si un disco falla, se pierden todos los datos.",
          "Requiere un mínimo de tres discos para su funcionamiento.",
          "Reduce tanto el rendimiento como la capacidad de almacenamiento."
        ],
        "correcta": 1
      },
      {
        "id": "iso-082",
        "pregunta": "¿Qué función desempeña un controlador de dominio (DC)?",
        "respuestas": [
          "Proteger los equipos contra virus",
          "Administrar la autenticación y el acceso a los recursos de la red",
          "Crear cuentas de usuario locales",
          "Realizar copias de seguridad de los datos"
        ],
        "correcta": 1
      },
      {
        "id": "iso-083",
        "pregunta": "¿Qué herramienta se utiliza para modificar las cuentas de equipo en Active Directory?",
        "respuestas": [
          "Centro de Administración de Active Directory",
          "Panel de Control de Windows",
          "Gestor de Dispositivos",
          "Usuarios y Equipos de Active Directory (dsa.msc)"
        ],
        "correcta": 3
      },
      {
        "id": "iso-084",
        "pregunta": "¿Qué implica la clasificación de licencias de acceso al cliente (CAL)?",
        "respuestas": [
          "Define los derechos de copia de un software",
          "Permite el acceso de un usuario o dispositivo a un servidor específico",
          "Es un modelo de licenciamiento de software libre",
          "Esquemas de seguridad para los usuarios conectados"
        ],
        "correcta": 1
      },
      {
        "id": "iso-085",
        "pregunta": "¿Cuál es uno de los roles de los servidores WSUS?",
        "respuestas": [
          "Gestionar las configuraciones de software en Linux.",
          "Proporcionar soporte técnico a usuarios finales.",
          "Distribuir actualizaciones a los equipos de la red.",
          "Realizar copias de seguridad de datos."
        ],
        "correcta": 2
      },
      {
        "id": "iso-086",
        "pregunta": "¿Cuál es el archivo que se utiliza en Linux para mostrar la lista de usuarios y grupos del sistema?",
        "respuestas": [
          "/etc/shadow",
          "/etc/login.defs",
          "/etc/group",
          "/etc/passwd"
        ],
        "correcta": 3
      },
      {
        "id": "iso-087",
        "pregunta": "En Windows, ¿qué herramienta se utiliza para gestionar servicios en el sistema?",
        "respuestas": [
          "diskmgmt.msc",
          "services.msc",
          "taskmgr",
          "cmd"
        ],
        "correcta": 1
      },
      {
        "id": "iso-088",
        "pregunta": "¿Qué ocurre cuando se establece una política de bloqueo de cuentas en un dominio?",
        "respuestas": [
          "Los registros de inicio de sesión se desactivan",
          "Las cuentas se bloquean tras un número predefinido de intentos de inicio de sesión fallidos",
          "Las cuentas se eliminan automáticamente",
          "Se restablecen las contraseñas a valores por defecto"
        ],
        "correcta": 1
      },
      {
        "id": "iso-089",
        "pregunta": "¿Qué función desempeña un controlador de dominio (DC)?",
        "respuestas": [
          "Administrar la autenticación y el acceso a los recursos de la red.",
          "Realizar copias de seguridad de los datos",
          "Proteger los equipos contra virus",
          "Crear cuentas de usuario locales"
        ],
        "correcta": 0
      },
      {
        "id": "iso-090",
        "pregunta": "En un proceso de monitorización, ¿qué tipo de evento indica la necesidad de una intervención inmediata?",
        "respuestas": [
          "Información",
          "Resumen",
          "Excepción",
          "Alerta"
        ],
        "correcta": 2
      },
      {
        "id": "iso-091",
        "pregunta": "En un entorno mixto de Windows y Linux, ¿cuál es la mejor opción para compartir recursos?",
        "respuestas": [
          "FTP",
          "SMBv1",
          "Samba",
          "NFS"
        ],
        "correcta": 2
      },
      {
        "id": "iso-092",
        "pregunta": "¿Cuál es una ventaja del RAID 1?",
        "respuestas": [
          "Incrementa la capacidad de almacenamiento total en un 50%.",
          "Permite recuperación de datos en caso de falla de un disco.",
          "Reduce el costo en comparación con RAID 0.",
          "Mejora el rendimiento a través de la escritura paralela."
        ],
        "correcta": 1
      },
      {
        "id": "iso-093",
        "pregunta": "¿Qué permite la opción 'resize2fs' en Linux después de modificar un volumen LVM?",
        "respuestas": [
          "Eliminar el volumen lógico.",
          "Aumentar el tamaño físico del volumen físico.",
          "Formatear el volumen con un nuevo sistema de archivos.",
          "Redimensionar el sistema de archivos del volumen lógico."
        ],
        "correcta": 3
      },
      {
        "id": "iso-094",
        "pregunta": "¿Cuál es la función de un maestro de esquema en Active Directory?",
        "respuestas": [
          "Crear nuevos dominios",
          "Actualizar y mantener el esquema que define los tipos de objetos y atributos en el directorio",
          "Gestión de contraseñas de los usuarios",
          "Eliminar usuarios del sistema"
        ],
        "correcta": 1
      },
      {
        "id": "iso-095",
        "pregunta": "¿Cuál es el resultado de aplicar una ACE de acceso denegado en la DACL?",
        "respuestas": [
          "Invalida cualquier ACE de permiso conflictiva para el mismo usuario",
          "Deshabilita la cuenta de usuario temporalmente",
          "Permite acceso total a los derechos de usuario",
          "Incrementa el nivel de acceso del usuario"
        ],
        "correcta": 0
      },
      {
        "id": "iso-096",
        "pregunta": "¿Qué ventaja tiene NFS en comparación con Samba en un entorno Linux completo?",
        "respuestas": [
          "Mayor facilidad de implementación.",
          "Compatibilidad con Windows.",
          "Soporte para enlaces simbólicos.",
          "Mejor rendimiento con operaciones cortas de lectura."
        ],
        "correcta": 2
      },
      {
        "id": "iso-097",
        "pregunta": "¿Cómo se llama el proceso que el sistema operativo asigna al procesador para su ejecución?",
        "respuestas": [
          "Hilo",
          "Proceso",
          "Programa",
          "Tarea"
        ],
        "correcta": 0
      },
      {
        "id": "iso-098",
        "pregunta": "¿Cuál es el servicio que genera una base de datos?",
        "respuestas": [
          "DNS Dinámico",
          "DNS Estático",
          "TCP/IP",
          "DHCP"
        ],
        "correcta": 0
      }
    ]
  },
  {
    "id": "gbd-examen-2026",
    "asignaturaId": "gbd",
    "titulo": "GBD · Examen 2026",
    "descripcion": "Banco completo de Gestión de Bases de Datos importado de Daypo, con las 93 preguntas y corrección inmediata.",
    "actualizado": "12/12/2026",
    "fuente": {
      "nombre": "Daypo · GBD ASIR ILERNA 2026",
      "url": "https://www.daypo.com/gestion-bases-datos-asir-ilerna-examen-2026.html"
    },
    "preguntas": [
      {
        "id": "gbd-001",
        "pregunta": "¿Cuál es el efecto de la siguiente consulta SQL?\n\nDELETE FROM empleados WHERE salario < 30000;",
        "respuestas": [
          "Elimina todas las filas de la tabla empleados.",
          "Elimina las filas de la tabla empleados sin aplicar ninguna condición.",
          "Elimina las filas de la tabla empleados donde el salario es mayor o igual a 30000.",
          "Elimina las filas de la tabla empleados donde el salario es menor a 30000."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-002",
        "pregunta": "¿Qué es una entidad débil?",
        "respuestas": [
          "Cuando el grado de una relación es de 4",
          "Cantidad de veces que las entidades de una relación intervienen en ellas",
          "Cuando el grado de una relación es de 1",
          "Está condicionada a la existencia de otra, con la que está relacionada"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-003",
        "pregunta": "Orden para insertar registros",
        "respuestas": [
          "FROM",
          "INSERT",
          "SET",
          "BIGINT"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-004",
        "pregunta": "Dentro del principio de confidencialidad,¿Que es el control de acceso obligado?",
        "respuestas": [
          "Los usuarios acceden con una identificación que les permite gestionar solo algunos datos y llevar a cabo ciertas operaciones",
          "Pasa por la creación de usuarios que se han de autentificar cada vez que quieren entrar al sistema",
          "Permite recuperar su funcionalidad en el más corto periodo de tiempo posible",
          "Es más avanzado y utiliza un sistema de seguridad multinivel, que da a cada usuario y objeto un nivel de seguridad"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-005",
        "pregunta": "En el modelo relacional, ¿Que es una vista?",
        "respuestas": [
          "Una representación física de datos almacenados",
          "Un atributo en una tabla.",
          "Una restricción de integridad.",
          "Una representación lógica de datos almacenados en una o más tablas."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-006",
        "pregunta": "En el lenguaje TCL, ¿Que hace la orden COMMIT?",
        "respuestas": [
          "Guarda permanentemente los cambios en los RAID",
          "Guarda permanentemente los cambios realizados en la base de datos",
          "Guarda temporalmente los cambios realizados en la base de datos",
          "Guarda permanentemente los cambios en los centros de respaldo"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-007",
        "pregunta": "¿Que hace el lenguaje de control de datos (DCL)?",
        "respuestas": [
          "Se usa para otorgar y revocar permisos con los operadores GRANT, REVOKE, COMMIT y ROLLBACK",
          "Se usa para modificar, eliminar, cambiar los datos",
          "Se usa para realizar operaciones transaccionales con los operadores BEGIN, COMMIT, ROLLBACK y SAVEPOINT",
          "Se usa para modificar el estado de la base de datos con los operadores INSERT, SELECT, UPDATE y DELETE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-008",
        "pregunta": "¿Cuál de las siguientes afirmaciones describe correctamente una base de datos?",
        "respuestas": [
          "Un sistema operativo que organiza el hardware",
          "Un conjunto de datos organizados y almacenados en un soporte informático no volátil",
          "Un programa para diseñar gráficos",
          "Una colección de archivos temporales en memoria RAM"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-009",
        "pregunta": "¿Cuál de las siguientes NO es una cualidad de una base de datos?",
        "respuestas": [
          "Integridad",
          "Consistencia",
          "Redundancia",
          "Obsolescencia"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-010",
        "pregunta": "¿Qué significa DDL en el contexto de una SGBD?",
        "respuestas": [
          "Data Documentation Language",
          "Data Definition Language",
          "Data Distribution Logic",
          "Discovery Dynamo Lunar"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-011",
        "pregunta": "¿Cuál de los siguientes lenguajes está asociado al conrol de transacciones en un SGBD?",
        "respuestas": [
          "DDL",
          "TCL",
          "DCL",
          "DRS"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-012",
        "pregunta": "¿Cuál es la característica principal de un diccionario off-line?",
        "respuestas": [
          "Interviene en el uso dinámico de los datos",
          "Trabaja junto al compilador para evitar la definición de datos en el programa",
          "No interviene en el uso dinámico de los datos",
          "Incorpora la definición de datos directamente en el programa"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-013",
        "pregunta": "¿Qué objetivo principal tiene el diseño lógico en la creación de una base de datos?",
        "respuestas": [
          "Crear una interfaz gráfica para administrar los datos",
          "Obtener tablas a partir del modelo entidad-relación y aplicar normalización para corregir errores de diseño",
          "Implementar la base de datos en un sevridor físico",
          "Generar automáticamente consultas SQL para acceder a los datos"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-014",
        "pregunta": "¿Qué tipo de atributo toma más de un valor para cada ocurrencia de la entidad?",
        "respuestas": [
          "Simple",
          "Multivaluado",
          "Obligatorio",
          "Derivado"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-015",
        "pregunta": "¿Qué asegura la restricción de valor único (UNIQUE) en una base de datos?",
        "respuestas": [
          "Que cada valor en una columna sea único y no se repita entre filas.",
          "Que no se puedan insertar filas con valores nulos.",
          "Que los valores en una columna sigan una regla predefinida.",
          "Que las claves foráneas coincidan con claves primarias en otra tabla"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-016",
        "pregunta": "¿Cuál es la herramienta gráfica asociada con PostgreSQL?",
        "respuestas": [
          "SQL Admin",
          "MySQL Server",
          "PgAdmin",
          "Oracle GUI"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-017",
        "pregunta": "¿Qué hace la siguiente sentencia SQL?\n\nINSERT INTO persona (dni, nombre)\nVALUES ('12345678X', 'Donald D. Chamberlin');",
        "respuestas": [
          "Inserta un nuevo valor en la columna dni y actualiza la columna nombre.",
          "Inserta un nuevo registro en la tabla persona con los valores dni = '12345678X' y nombre = 'Donald D. Chamberlin'.",
          "Actualiza los valores de las columnas dni y nombre en la tabla persona.",
          "Elimina el registro donde dni = '12345678X' y nombre = 'Donald D. Chamberlin'."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-018",
        "pregunta": "¿Qué hace la siguiente sentencia SQL?\n\nSELECT nombre || ' ' || apellidos Persona, o.profesion\nFROM persona p\nFULL OUTER JOIN entrevista e ON p.dni = e.dni\nFULL OUTER JOIN oferta o ON e.idOFerta = o.idOferta;",
        "respuestas": [
          "Realiza un cruce entre las tablas persona, entrevista y oferta para obtener los nombres y apellidos concatenados, junto con la profesión, mostrando solo los registros coincidentes.",
          "Realiza un cruce entre las tablas persona, entrevista y oferta para obtener los nombres completos y las profesiones, mostrando todos los registros de las tres tablas, incluso si no tienen coincidencias.",
          "Muestra los registros de la tabla persona que tienen coincidencias con las tablas entrevista y oferta, pero sin incluir los valores nulos.",
          "Realiza un cruce entre persona y entrevista con un INNER JOIN y entre entrevista y oferta con un LEFT JOIN"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-019",
        "pregunta": "¿Qué propiedad de las transacciones asegura que, en caso de fallo del sistema, la operación no quede a medias?",
        "respuestas": [
          "Atomicidad",
          "Consistencia",
          "Durabilidad",
          "Aislamiento"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-020",
        "pregunta": "¿Qué hace la función ROUND en SQL?",
        "respuestas": [
          "Redondea un número hacia abajo.",
          "Redondea un número al número entero más cercano.",
          "Redondea un número a la cantidad de decimales que se indique.",
          "DRecorta el número a la cantidad de decimales que se indique."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-021",
        "pregunta": "¿Cuáles son las dos partes principales de una función?",
        "respuestas": [
          "La declaración y el retorno de valores.",
          "La cabecera y el cuerpo.",
          "Los parámetros y las variables locales.",
          "El nombre y el tipo de retorno."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-022",
        "pregunta": "¿Qué significa la excepción NO_DATA_FOUND en una sentencia SQL SELECT?",
        "respuestas": [
          "La consulta devolvió más de una fila cuando solo se esperaba una.",
          "La consulta encontró varias filas que coinciden con el criterio de búsqueda.",
          "La consulta fue exitosa, pero con un error en los valores retornados.",
          "La consulta no ha encontrado datos porque no existen filas que cumplan el criterio dado."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-023",
        "pregunta": "¿Qué es un atributo multivaluado?",
        "respuestas": [
          "Permite registrar solo un valor en el",
          "Es un atributo simple",
          "Permite registrar más de un valor en el",
          "Es un atributo compuesto"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-024",
        "pregunta": "¿Que hace el lenguaje de manipulación de datos (DML)?",
        "respuestas": [
          "Se usa para otorgar y revocar permisos con los operadores GRANT, REVOKE, COMMIT y ROLLBACK",
          "Se usa para realizar operaciones transaccionales con los operadores BEGIN, COMMIT, ROLLBACK y SAVEPOINT",
          "Se usa para aumentar la seguridad",
          "Se usa para modificar el estado de la base de datos con los operadores INSERT, SELECT, UPDATE y DELETE"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-025",
        "pregunta": "¿Que hace el lenguaje transaccional (TCL)?",
        "respuestas": [
          "Se usa para otorgar y revocar permisos con los operadores GRANT, REVOKE, COMMIT y ROLLBACK",
          "Se usa para modificar, eliminar, cambiar los datos",
          "Se usa para realizar operaciones transaccionales con los operadores BEGIN, COMMIT, ROLLBACK y SAVEPOINT",
          "Se usa para modificar el estado de la base de datos con los operadores INSERT, SELECT, UPDATE y DELETE"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-026",
        "pregunta": "¿Cuál es la característica principal de un diccionario on-line?",
        "respuestas": [
          "Interviene en el uso dinámico de los datos",
          "Trabaja junto al compilador para evitar la definición de datos en el programa",
          "No interviene en el uso dinámico de los datos",
          "Incorpora la definición de datos directamente en el programa"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-027",
        "pregunta": "¿Qué característica es común entre las amenazas intencionadas?",
        "respuestas": [
          "Sus responsables suelen ser expertos en tecnología y con intención de causar daño.",
          "Son causadas por errores humanos, fallos técnicos o errores en el sistema.",
          "Ocurren de manera accidental y no tienen consecuencias graves.",
          "Solo afectan a la disponibilidad de los datos."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-028",
        "pregunta": "¿Qué significa el concepto de seguridad en el contexto de bases de datos?",
        "respuestas": [
          "Proteger la base de datos contra ataques externos.",
          "Evitar la pérdida de datos, independientemente del tipo de ataque o situación.",
          "Asegurar que solo los usuarios autorizados puedan acceder a la base de datos.",
          "Realizar copias de seguridad periódicas de la base de datos."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-029",
        "pregunta": "¿Que son las relaciones reflexivas?",
        "respuestas": [
          "Cantidad de veces que las entidades de una relación intervienen en ellas",
          "Cuando la existencia de una entidad está condicionada a la existencia de otra",
          "Son de grado 1, es decir, únicamente participa en la relación una entidad",
          "Son de grado 2, es decir, participa en mas de una relación"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-030",
        "pregunta": "¿Que sentencia específica una columna en una sentencia UPDATE?",
        "respuestas": [
          "SELECT",
          "SET",
          "BIGINT",
          "FLOAT"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-031",
        "pregunta": "¿Desde qué año entra en vigor el Reglamento General de Protección de Datos (RGPD)?",
        "respuestas": [
          "2016",
          "2018",
          "2012",
          "1999"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-032",
        "pregunta": "¿Que son los datos consolidados en el contexto de bases de datos?",
        "respuestas": [
          "Resultado del proceso de reunir las entidades y los atributos en un almacén de datos",
          "Resultado del proceso de reunir las datos y los atributos en un almacén de datos",
          "Resultado del proceso de reunir las entidades y los recursos en un almacén de datos",
          "Resultado del proceso de reunir las tablas y los atributos en un almacén de datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-033",
        "pregunta": "Son las cantidades mínima y máxima de ocasiones que una entidad puede intervenir en la misma relación",
        "respuestas": [
          "Cardinalidad",
          "Grado",
          "Modelo relacional",
          "Primera forma normal"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-034",
        "pregunta": "El operador que se usa para dar valor a una variable local es:",
        "respuestas": [
          ":=",
          ";=",
          "!=",
          ";"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-035",
        "pregunta": "¿Qué hace el objeto SEQUENCE?",
        "respuestas": [
          "Se usa para generar automáticamente números secuenciales",
          "Se usa para generar automáticamente números primos",
          "Se usa para generar automáticamente números pares e impares",
          "Se usa para generar automáticamente números aleatorios"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-036",
        "pregunta": "Dentro de una base de datos relacional, ¿Qué es la restricción de integridad referencial?",
        "respuestas": [
          "Ejecuta la consulta y llena el cursor con las filas del resultado",
          "Garantiza que el acceso a los datos y a las comunicaciones está protegido ante personas no autorizadas",
          "Una clave foránea debe existir siempre como clave primaria en la tabla a la que hace referencia",
          "Valida las reglas de negocio del modelo relacional"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-037",
        "pregunta": "¿Qué son los datos consolidados en el contexto de bases de datos?",
        "respuestas": [
          "Datos que se almacenan en formato binario.",
          "Datos que se almacenan temporalmente.",
          "Resultado del proceso de reunir las entidades y los atributos en un almacen de datos",
          "Datos que se replican en diferentes sitios."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-038",
        "pregunta": "¿Qué conceptos integran el conocido \"The big three CIA\" en seguridad de la información?",
        "respuestas": [
          "Confidencialidad, Información, Disponibilidad",
          "Confidencialidad, Autenticidad, Acceso",
          "Control, Integridad, Acceso",
          "Confidencialidad, Integridad, Disponibilidad"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-039",
        "pregunta": "¿Qué es un plan de ejecución?",
        "respuestas": [
          "Es la organización de los datos en una tabla en PSQL",
          "Es la lista de instrucciones que PSQL necesita ejecutar, una tras otra, para llevar a cabo una consulta",
          "Es la lista de instrucciones que PSQL necesita comprobar",
          "Es la lista de instrucciones que debe comprobar SQL antes de iniciar una transacción"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-040",
        "pregunta": "El principio de confidencialida consta de 3 controles",
        "respuestas": [
          "Acceso abierto, Acceso discrecional y Acceso obligado",
          "Acceso global, Acceso discrecional y Acceso híbrido",
          "Acceso global, Acceso discrecional y Acceso obligado",
          "Acceso global, Acceso discrecional y Acceso restringido"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-041",
        "pregunta": "¿Cuál es la normativa actual sobre protección de datos?",
        "respuestas": [
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 9 de mayo de 2018.",
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 25 de mayo de 2018.",
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 7 de mayo de 2019.",
          "Reglamento General de Protección de Datos (RGPD), en vigor desde el 25 de mayo de 1999"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-042",
        "pregunta": "En el cliente psql, ¿cuáles son los dos tipos de órdenes que se pueden ejecutar?",
        "respuestas": [
          "Órdenes SQL que terminan en \";\" y órdenes propias de cliente que comienzan con \"\\\".",
          "Órdenes SQL que comienzan con \"\\\" y órdenes de cliente que terminan en \";\".",
          "Órdenes de administración que comienzan con \"\\\" y órdenes SQL que terminan en \";\".",
          "Órdenes de servidor que terminan en \";\" y órdenes propias de cliente que comienzan con \"\\\"."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-043",
        "pregunta": "¿Qué se obtiene en la fase 3 del diseño lógico de una base de datos?",
        "respuestas": [
          "El modelo de red",
          "El modelo Entidad-Relación",
          "El modelo Relacional",
          "El modelo jerárquico"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-044",
        "pregunta": "¿Qué hace la orden UPDATE?",
        "respuestas": [
          "Esta sentencia es útil para borrar filas",
          "Modificar registros en una tabla de la base de datos",
          "Garantiza que solo se inicia lo que se puede acabar.",
          "Asegura que la operación se ha realizado o no y ante un fallo del sistema no puede quedar a medias"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-045",
        "pregunta": "¿Qué tipo de amenaza es una amenaza accidental?",
        "respuestas": [
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por algún corte la red debido a una tormenta",
          "Pueden tener consecuencias dramáticas pues los responsables de estas acostumbran a ser expertos en tecnología que, además, llevan a cabo sus acciones de forma malintencionada",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por alguna falta de precaución, por algún error humano involuntario o por algún fallo técnico",
          "Son actuaciones que pueden perjudicar la estabilidad y la integridad de la base de datos por algún ladrón de datos"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-046",
        "pregunta": "¿Cuál es un campo numérico?",
        "respuestas": [
          "INTEGER",
          "FLOAT",
          "REAL y DOUBLE PRECISION",
          "DATE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-047",
        "pregunta": "¿Qué bucle ejecuta una instrucción tantas veces como se evalue a verdadera su condición?",
        "respuestas": [
          "WHILE",
          "FOR",
          "CURSOR",
          "MOD"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-048",
        "pregunta": "¿Qué tipo de dato en PostgreSQL se utiliza para almacenar texto de longitud variable?",
        "respuestas": [
          "INTEGER",
          "DATE",
          "BOOLEAN",
          "VARCHAR"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-049",
        "pregunta": "¿Qué objetivo principal tiene la normalización en el diseño de bases de datos?",
        "respuestas": [
          "Un proceso para agregar redundancias y anomalias en una base de datos.",
          "Un proceso para crear tablas adicionales en una base de datos.",
          "Un proceso para eliminar tablas en una base de datos",
          "Un proceso para eliminar redundancias y anomalías en una base de datos."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-050",
        "pregunta": "¿Qué tipo de control de acceso gestiona las actividades del usuario después de entrar al sistema?",
        "respuestas": [
          "Control de acceso discrecional",
          "Control de acceso técnico",
          "Control de acceso obligatorio",
          "Control de acceso global"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-051",
        "pregunta": "¿Con qué instrucción se hace el filtro de filas en UPDATE?",
        "respuestas": [
          "SET",
          "BIGINT",
          "WHERE",
          "INTEGER"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-052",
        "pregunta": "Un modelo relacional se encuentra en primera forma normal si...",
        "respuestas": [
          "Existe algún atributo con mas de un valor.",
          "existe algun atributo compuesto",
          "No existe ningún atributo con más de un valor",
          "No existe ningún atributo nulo"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-053",
        "pregunta": "Cuando se hace una consulta, pueden aparecer filas duplicadas, podemos filtrar filas repetidas de manera que solo aparezcan una vez, usando el operador...",
        "respuestas": [
          "DISTINCT",
          "WHERE",
          "SET",
          "BIGINT"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-054",
        "pregunta": "En las funciones de acceso a la BD, para nombrar las variables locales se tiene en cuenta la siguiente convención",
        "respuestas": [
          "variable_",
          "v_",
          "p_",
          "_v"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-055",
        "pregunta": "¿Que derecho protege a los ciudadanos para asegurar que sus datos no están siendo utilizados?",
        "respuestas": [
          "Derecho de acceso",
          "Derecho de limitación",
          "Derecho de oposición",
          "Derecho de eliminación"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-056",
        "pregunta": "Dentro de una transacción, para que sirve la sentencia ROLLBACK?",
        "respuestas": [
          "Para cambiar datos en la transacción",
          "Para revertir los cambios de la transacción",
          "Para realizar cambios en la transacción",
          "Para volver al inicio del trabajo"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-057",
        "pregunta": "¿Qué tipo de integridad impide la inclusión de valores nulos en claves primarias de las relaciones?",
        "respuestas": [
          "Integridad referencial",
          "Integridad de datos",
          "Integridad semántica",
          "Integridad de entidades"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-058",
        "pregunta": "En el principio de confidencialidad ¿Qué acceso controla los movimientos del usuario después que ha ingresado?",
        "respuestas": [
          "Control de acceso global",
          "Control de acceso discrecional",
          "Control de acceso real",
          "Control de acceso obligado"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-059",
        "pregunta": "¿Cuál es el propósito de la cláusula INNER JOIN en SQL?",
        "respuestas": [
          "Filtrar filas en una consulta SELECT.",
          "Combinar datos de dos o más tablas en una consulta.",
          "Agrupar filas en función de una columna.",
          "Ordenar filas en función de una columna."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-060",
        "pregunta": "En las funciones de acceso a la BD, para nombrar los parámetros se tiene en cuenta la siguiente convención",
        "respuestas": [
          "p_",
          "parameter_",
          "v_",
          "q_"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-061",
        "pregunta": "Una de las principales caracteristicas de una base de datos son las restricciones semánticas, que aseguran...",
        "respuestas": [
          "Que los datos de la base de datos tenga una coherencia, como por ejemplo que el peso de un producto no pueda ser inferior a cero",
          "Que no exista una redundancia lógica dentro de una base de datos",
          "Que haya una independencia física y lógica entre los datos",
          "Que el conjunto de datos sean únicos y integrados con los mismos datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-062",
        "pregunta": "Esta cláusula especifica de donde queremos sacar la información:",
        "respuestas": [
          "FROM",
          "SET",
          "UPDATE",
          "WHERE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-063",
        "pregunta": "¿Qué hace la clausula ORDER BY?",
        "respuestas": [
          "Ordena los resultados de una consulta solo en una columna",
          "Ordena los resultados de una consulta en función de una o varias columnas",
          "Describe los resultados de una consulta en función de una o varias columnas",
          "Se utiliza para filtrar el valor de un campo que se encuentra en un rango de valores"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-064",
        "pregunta": "Que cláusula se usa para comparar los resultados de dos consultas y devolver las filas que están presentes en el primer conjunto de resultados, pero no en el segundo",
        "respuestas": [
          "EXCEPT",
          "VARCHAR",
          "BIGINT",
          "UNIQUE"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-065",
        "pregunta": "Qué NO ocurre en las bases de datos en relación con los metadatos?",
        "respuestas": [
          "Los datos se encuentran autodocumentados",
          "Cualquier cambio en la documentación se refleja en el sistema.",
          "La documentación completa se almacena junto con los datos",
          "Los datos se almacenan en ficheros separados de su descripción"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-066",
        "pregunta": "Cuál es la fase 1 de la creación de la base de datos?",
        "respuestas": [
          "Diseño logico",
          "Modelo relacional",
          "Recopilación de requisitos",
          "Diseño físico"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-067",
        "pregunta": "Si una empresa tiene varias sucursales y cada sucursal maneja sus propias cuentas y clientes, ¿qué modelo de datos sería menos eficiente para evitar redundancia cuando un cliente tiene cuentas en múltiples sucursales?",
        "respuestas": [
          "Modelo documental",
          "Modelo de red",
          "Modelo jerárquico",
          "Modelo relacional"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-068",
        "pregunta": "¿Cuál de los siguientes modelos de datos utiliza principios matemáticos como relaciones para representar los datos?",
        "respuestas": [
          "Modelo jerárquico",
          "Modelo orientalo a objetos",
          "Modelo relacional",
          "Modelo de red"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-069",
        "pregunta": "¿Qué representa el grado de una relación en el modelo entidad-relación?",
        "respuestas": [
          "La cantidad mínima y máxima de veces que una entidad puede participar en una relación",
          "La representación gráfica de la relación entre las entidades",
          "La cantidad de entidades involucradas en la relación",
          "El nombre de la relación entre las entidades"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-070",
        "pregunta": "¿Por qué es importante seleccionar cuidadosamente una clave primaria para una tabla en una base de datos?",
        "respuestas": [
          "Para evitar la creación de índices adicionales",
          "Para mejorar el rendimiento de las consultas",
          "Para garantizar la unicidad de cada fila",
          "Para permitir valores nulos en la columna"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-071",
        "pregunta": "¿Cuál es el propósito principal de las pruebas de integración en el contexto de una base de datos?",
        "respuestas": [
          "Optimizar el rendimiento del sistema",
          "Verificar que los componentes de la base de datos funiconen juntos correctamente",
          "Evaluar la velocidad de respuesta de las consultas",
          "Probar cada función individualmente para verificar su funcionamiento"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-072",
        "pregunta": "¿Cuál de las siguientes afirmaciones es correcta respecto a la operación de TRUNCATE en bases de datos?",
        "respuestas": [
          "TRUNCATE es más lenta que DELETE, ya que realiza más comprobaciones.",
          "TRUNCATE elimina todas las filas de una tabla de forma rápida, pero no permite especificar filas en concreto.",
          "TRUNCATE es una operación de tipo DML, mientras que DELETE es una operación de tipo DDL.",
          "TRUNCATE permite eliminar solo las filas que cumplen con ciertos criterios, como en la instrucción DELETE."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-073",
        "pregunta": "¿Cuál de las siguientes afirmaciones sobre las palabras reservadas en un lenguaje de programación es correcta?",
        "respuestas": [
          "Las palabras reservadas son utilizadas para almacenar datos, no para realizar operaciones o consultas.",
          "Las palabras reservadas no tienen un significado especial en el lenguaje y pueden ser usadas como nombres de variables.",
          "Las palabras reservadas tienen un significado especial en el lenguaje y se recomienda escribirlas en mayúsculas.",
          "Las palabras reservadas deben escribirse en minúsculas para evitar confusión con otros comandos."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-074",
        "pregunta": "¿Cuál de las siguientes afirmaciones describe correctamente una ventaja de utilizar una subconsulta en lugar de un JOIN en SQL?",
        "respuestas": [
          "Las subconsultas siempre son más fáciles de escribir y entender que los JOINs.",
          "Las subconsultas pueden proporcionar resultados más rápidos al procesar grandes volúmenes de datos.",
          "Las subconsultas son más eficientes en términos de rendimiento que los JOINs.",
          "Las subconsultas pueden ser utilizadas en cualquier parte de una consulta SQL, mientras que los JOINs tienen restricciones."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-075",
        "pregunta": "Si tu empresa requiere que múltiples usuarios accedan y modifiquen la base de datos al mismo tiempo sin que los cambios de unos interfieran con los de otros, ¿qué función del SGBD es crucial para asegurar que esto ocurra de manera correcta?",
        "respuestas": [
          "Función de manipulación de datos",
          "Función de definición de datos",
          "Función de consulta de datos",
          "Función de control de transacciones de datos"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-076",
        "pregunta": "Si un analista de datos necesita obtener rápidamente datos específicos de varias tablas interrelacionadas, ¿cuál sería la característica más imporante del SGBD que facilitaría esta tarea?",
        "respuestas": [
          "Función de consulta de datos",
          "Definición de datos",
          "Función de control de datos",
          "Función de manipulación de datos"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-077",
        "pregunta": "¿Qué comando SQL utilizarías para eliminar una columna de una tabla existente en una base de datos?",
        "respuestas": [
          "DROP COLUMN",
          "REMOVE COLUMN",
          "DELETE COLUMN",
          "ALTER TABLE DROP COLUMN"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-078",
        "pregunta": "¿Cuál de las siguientes opciones describe mejor una estructura física de almacenamiento en una base de datos relacional?",
        "respuestas": [
          "Tablas y particiones",
          "Índices y visitas",
          "Consultas y procedimientos almacenados",
          "Archivos y directorios"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-079",
        "pregunta": "En una base de datos de pedidos y clientes, ¿cuál de las siguientes consultas SQL selecciona todos los clientes que no tienen ningún pedido registrado?",
        "respuestas": [
          "SELECT c.nombre\n\nFROM clientes c\n\nLEFT JOIN pedidos p ON c.id_cliente = p.id_cliente\n\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\n\nFROM clientes c\n\nRIGHT JOIN pedidos p ON c.id_cliente = p.id_cliente\n\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\n\nFROM clientes c\n\nJOIN pedidos p ON c.id_cliente = p.id_cliente\n\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\n\nFROM clientes c\n\nINNER JOIN pedidos p ON c.id_cliente = p.id_cliente\n\nWHERE p.id_pedido IS NULL;"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-080",
        "pregunta": "¿Cuáles son los tres principios de la seguridad con los que debe contar un sistema de bases de datos?",
        "respuestas": [
          "Confidencialidad, integridad y modularidad",
          "Confidencialidad, disponibilidad y modularidad",
          "Condifencialidad, integridad y disponibilidad",
          "Modularidad, confidencialidad y aplicabilidad"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-081",
        "pregunta": "En una base de datos de pedidos y clientes, ¿cuál de las siguientes consultas SQL selecciona todos los clientes que no tienen ningún pedido registrado?",
        "respuestas": [
          "SELECT c.nombre\nFROM clientes c\nLEFT JOIN pedidos p ON c.id_cliente = p.id_cliente\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\nFROM clientes c\nRIGHT JOIN pedidos p ON c.id_cliente = p.id_cliente\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\nFROM clientes c\nJOIN pedidos p ON c.id_cliente = p.id_cliente\nWHERE p.id_pedido IS NULL;",
          "SELECT c.nombre\nFROM clientes c\nINNER JOIN pedidos p ON c.id_cliente = p.id_cliente\nWHERE p.id_pedido IS NULL;"
        ],
        "correcta": 0
      },
      {
        "id": "gbd-082",
        "pregunta": "¿Cuál es la función principal del comando RETURN en una función PL/pgSQL?",
        "respuestas": [
          "Definir el tipo de dato de retorno de la función",
          "Finalizar la ejecución de la función sin devolver ningún valor",
          "Terminar la ejecución de la función y devolver un valor especificado",
          "Iniciar la ejecución de la función"
        ],
        "correcta": 2
      },
      {
        "id": "gbd-083",
        "pregunta": "¿Cuál es el propósito de la función SUBSTR en PL/pgSQL?",
        "respuestas": [
          "Extrae una subcadena de la cadena principal, especificando desde qué posición y cuántos caracteres.",
          "Calcula la longitud de una cadena.",
          "Convierte una subcadena en mayúsculas o minúsculas.",
          "Reemplaza una subcadena dentro de la cadena principal."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-084",
        "pregunta": "¿Cuál de las siguientes afirmaciones es correcta respecto a una función en programación en PL/pgSQL?",
        "respuestas": [
          "El cuerpo de una función siempre debe contener la zona de declaración de variables locales DECLARE.",
          "La cabecera de una función solo incluye el nombre y el tipo de datos que retorna.",
          "La zona de declaración de variables locales DECLARE en el cuerpo de una función es opcional y se utiliza solo si hay variables locales.",
          "La cabecera de una función consiste únicamente en el nombre y los parámetros."
        ],
        "correcta": 2
      },
      {
        "id": "gbd-085",
        "pregunta": "¿Qué tipo de copia de seguridad incluye todos los archivos modificados desde la última copia completa?",
        "respuestas": [
          "Completa",
          "Combinada",
          "Incremental",
          "Diferencial"
        ],
        "correcta": 3
      },
      {
        "id": "gbd-086",
        "pregunta": "Cuando se transfieren datos de una base de datos SQL Server a una base de datos MySQL, ¿cuál sería un desafío común y cómo se podría mitigar?",
        "respuestas": [
          "Las diferencias en los tipos de datos; se debe mapear cada tipo de datos de origen a un tipo compatible en el destino.",
          "La estructura de las tablas; se debe crear manualmente una nueva estructura en la base de datos destino antes de la transferencia.",
          "La compatibilidad con SQL; se deben convertir las consultas SQL del servidor de origen a un formato universal.",
          "La cantidad de datos; se debe limitar la transferencia de datos a pequeños lotes para evitar pérdidas."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-087",
        "pregunta": "Al importar datos de un archivo CSV a una base de datos, el administrador se da cuenta de que algunos campos están desalineados debido a separadores de comas en los datos. ¿Cuál sería la mejor práctica para evitar este problema al preparar el archivo para la importación?",
        "respuestas": [
          "Dividir los datos en varios archivos más pequeños para manejar el problema manualmente",
          "Cambiar el delimitador de comas a un punto y coma para evitar confusiones.",
          "Convertir el archivo CSV en un archivo de texto plano con columnas fijas.",
          "Usar comillas dobles para encapsular los campos de texto que contienen comas."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-088",
        "pregunta": "En la creación de una función en PL/pgSQL, ¿qué significa la declaración RETURNS VOID?",
        "respuestas": [
          "La función devuelve un valor de tipo \"void\" si se encuentra un error.",
          "La función devuelve un valor de tipo \"void\".",
          "La función devuelve un valor nulo.",
          "La función no devuelve ningún valor."
        ],
        "correcta": 0
      },
      {
        "id": "gbd-089",
        "pregunta": "¿Cuál es la función principal del comando RETURN en una función PL/pgSQL?",
        "respuestas": [
          "Definir el tipo de dato de retorno de la función.",
          "Finalizar la ejecución de la función sin devolver ningún valor.",
          "Iniciar la ejecución de la función.",
          "Terminar la ejecución de la función y devolver un valor especificado."
        ],
        "correcta": 3
      },
      {
        "id": "gbd-090",
        "pregunta": "¿Cuál es la legislación principal que regula la protección de datos personales en la Unión Europea y que se aplica en España desde 2018?",
        "respuestas": [
          "Ley Orgánica 15/1999, de 13 de diciembre, de Protección de Datos de Carácter Personal.",
          "Reglamento (UE) 2016/679 del Parlamento Europeo relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales.",
          "Ninguna de las anteriores.",
          "Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y Garantía de los Derechos Digitales."
        ],
        "correcta": 1
      },
      {
        "id": "gbd-091",
        "pregunta": "¿Qué comando en PostgreSQL se utiliza para realizar una copia de seguridad de una base de datos completa?",
        "respuestas": [
          "COPY DATABASE nombre_de_bd TO 'archivo.sql'",
          "pg_dump nombre_de_bd > archivo.sql",
          "save database nombre_de_bd to 'archivo.sql'",
          "BACKUP DATABASE nombre_de_bd TO 'archivo.sql'"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-092",
        "pregunta": "¿Que es la clave ajena?",
        "respuestas": [
          "En base de datos relacionales, se usa para relacionar dos cadenas de números",
          "En base de datos relacionales, se usa para relacionar dos tablas",
          "En base de datos relacionales, se usa para relacionar dos claves",
            "En base de datos relacionales, se usa para ordenar los registros de una tabla"
        ],
        "correcta": 1
      },
      {
        "id": "gbd-093",
        "pregunta": "Con que instrucción se hace el filtro de filas en UPDATE?",
        "respuestas": [
          "BIGINT",
          "SET",
          "INTEGER",
          "WHERE"
        ],
        "correcta": 3
      }
    ]
  },
  {
    "id": "fh-fundamentos-hardware-19",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware · 99 preguntas",
    "descripcion": "Segundo banco prioritario de Fundamentos de Hardware, importado completo y preparado para practicar.",
    "actualizado": "12/12/2026",
    "fuente": {
      "nombre": "Daypo · Fundamentos de Hardware 19",
      "url": "https://www.daypo.com/fundamentos-hardware-19.html"
    },
    "preguntas": [
      {
        "id": "fh19-001",
        "pregunta": "El EPI que se usa en informática y telecomunicaciones es:  EXAM",
        "respuestas": [
          "Integral",
          "Parcial",
          "General",
          "Especifico"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-002",
        "pregunta": "¿Qué es el Overclocking? EXAM",
        "respuestas": [
          "La práctica de aumentar la velocidad de reloj de un componente para mejorar su rendimiento.",
          "Un método para reducir el consumo de energía del procesador.",
          "Un sistema de refrigeración avanzado para computadoras.",
          "Un software para optimizar el sistema operativo"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-003",
        "pregunta": "¿Qué norma se utiliza generalmente para establecer los niveles de disponibilidad en los centros de proceso de datos?  EXAM",
        "respuestas": [
          "ISO 27001",
          "TIA-942",
          "PCI-DSS",
          "GDPR"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-004",
        "pregunta": "Bash es. EXAM",
        "respuestas": [
          "El CLI que se utiliza habitualmente en Linux.",
          "Un tipo de hardware especializado en redes.",
          "Un software antivirus de código abierto.",
          "Un lenguaje de programación orientado a objetos."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-005",
        "pregunta": "¿Cuál es el nombre del software en red para Linux que permite a los clientes arrancar sin disco? EXAM",
        "respuestas": [
          "Samba",
          "NFS",
          "DRBL",
          "Apache"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-006",
        "pregunta": "La configuración RAID que proporciona una mayor redundancia al soportar el fallo simultaneo de dos discos en el conjunto es: EXAM",
        "respuestas": [
          "RAID 1",
          "RAID 6",
          "Ninguna de las otras son correctas",
          "RAID 5"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-007",
        "pregunta": "Los SAI que solo actúan cuando se produce un corte de corriente eléctrica funcionan: EXAM",
        "respuestas": [
          "En modo interactivo",
          "Fuera de línea",
          "En línea",
          "Con doble conversión."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-008",
        "pregunta": "El EPI que se usa en informática y telecomunicaciones es:  EXAM",
        "respuestas": [
          "Asegurarse de que los EPI cuentan con el distintivo CE.",
          "Usar los EPI correctamente según las instrucciones recibidas.",
          "Devolver los EPI después de su uso cuando sea necesario.",
          "Informar de cualquier defecto o daño en los EPI."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-009",
        "pregunta": "¿Qué organismo elabora los llamados convenios en materia laboral? EXAM",
        "respuestas": [
          "La Organización Mundial del Comercio (OMC)",
          "La Organización Internacional del Trabajo (OIT)",
          "La Organización de las Naciones Unidas (ONU)",
          "El Fondo Monetario Internacional (FMI)"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-010",
        "pregunta": "¿Qué tipo de adaptador de red se incluye en la memoria de los equipos informáticos de escritorio? EXAM",
        "respuestas": [
          "Adaptador Wi-Fi",
          "Adaptador Gigabit Ethernet a 1000 Mbps",
          "Adaptador Bluetooth",
          "Adaptador 4G"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-011",
        "pregunta": "¿Cuál es la ley de prevención de riesgos laborales? EXAM",
        "respuestas": [
          "Seguridad en el Empleo",
          "Una ley que promueve la seguridad y salud de los trabajadores",
          "Seguridad en el Trabajo",
          "Condiciones Laborales"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-012",
        "pregunta": "¿Qué es la virtualización? EXAM",
        "respuestas": [
          "Un proceso para crear una maquina virtual que simula un sistema informático completo",
          "La utilización de una sola computadora para realizar múltiples tareas al mismo tiempo.",
          "El proceso de ejecutar un sistema operativo en hardware físico sin ninguna capa adicional.",
          "El proceso de realizar copias de seguridad de los datos en servidores remotos."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-013",
        "pregunta": "¿Cuál es la definición correcta de enfermedad profesional? EXAM",
        "respuestas": [
          "Una enfermedad que se produce por causas relacionadas con el trabajo",
          "Una enfermedad que se transmite exclusivamente por contacto con personas infectadas.",
          "Una enfermedad que es hereditaria y no está relacionada con el trabajo.",
          "Una enfermedad que afecta a los trabajadores solo durante las horas laborales."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-014",
        "pregunta": "¿Qué es la desfragmentación del disco duro? EXAM",
        "respuestas": [
          "El proceso de borrar todos los archivos del disco para mejorar el rendimiento",
          "El proceso de crear una copia exacta de los datos del disco duro en otro dispositivo",
          "Un proceso para organizar los archivos en el disco duro para mejorar el rendimiento",
          "El proceso de convertir un disco duro mecánico en un disco duro sólido"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-015",
        "pregunta": "¿Qué tipo de salidas de video son mas comunes en las tarjetas gráficas modernas? EXAM",
        "respuestas": [
          "RCA y Componentes",
          "DVI y SCART",
          "VGA y S-Video",
          "HDMI y Display Port"
        ],
        "correcta": 3
      },
      {
        "id": "fh19-016",
        "pregunta": "¿Qué organismo es el encargado de controlar el cumplimiento de la normativa en materia de prevención de riesgos? EXAM",
        "respuestas": [
          "El Ministerio de Sanidad",
          "La Seguridad Social",
          "Inspección de trabajo y seguridad social",
          "La Dirección General de la Policía"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-017",
        "pregunta": "¿Qué es RAID? EXAM",
        "respuestas": [
          "Un sistema de almacenamiento que utiliza múltiples discos duros para mejorar la velocidad y la redundancia",
          "Un sistema de almacenamiento en la nube.",
          "Un tipo de memoria RAM de alta velocidad.",
          "Un sistema de protección contra malware."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-018",
        "pregunta": "¿Qué es un mainframe? EXAM",
        "respuestas": [
          "Un tipo de servidor pequeño y económico utilizado en redes domésticas.",
          "Un tipo de ordenador de grandes dimensiones.",
          "Un dispositivo de almacenamiento de datos portátil.",
          "Un software de gestión de bases de datos."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-019",
        "pregunta": "¿Cuál es la principal causa de los accidentes laborales?  EXAM",
        "respuestas": [
          "La falta de formación de los Trabajadores",
          "La falta de supervisión de los jefes",
          "La falta de medidas de seguridad en el lugar de trabajo",
          "La falta de interés de los trabajadores por su seguridad"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-020",
        "pregunta": "Definicion de rack EXAM",
        "respuestas": [
          "Un tipo de computadora portátil de alto rendimiento.",
          "Un dispositivo de almacenamiento en la nube.",
          "Armarios metálicos con bastidores denominados racks.",
          "Un software de gestión de servidores."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-021",
        "pregunta": "Es recomendable optar, en la medida de los posible, por componentes que se pueden conectar en caliente; EXAM",
        "respuestas": [
          "No, ya que los componentes conectados en caliente son más propensos a fallos.",
          "Sí, pero solo en sistemas de alta gama.",
          "Sí, ya que permiten la sustitución o adición de componentes sin apagar el sistema, lo que mejora la disponibilidad y facilita el mantenimiento.",
          "No, ya que los componentes conectados en caliente consumen más energía."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-022",
        "pregunta": "¿Qué no permite hacer la Virtualización?  EXAM",
        "respuestas": [
          "Exportar/importar",
          "Copias de seguridad",
          "Asistencia Remota",
          "Instantánea"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-023",
        "pregunta": "¿Qué tipo de bus de datos podemos ver en la imagen?  EXAM",
        "respuestas": [
          "USB-Z",
          "USB-B",
          "USB-A",
          "Firewire"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-024",
        "pregunta": "¿Qué tipo de ranura de expansión es la utlima (cuarta), visto desde arriba, que aparece en la placa base? EXAM",
        "respuestas": [
          "Socket del procesador",
          "PCIe",
          "PCI",
          "Memoria RAM"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-025",
        "pregunta": "¿Qué tipo de bus de datos podemos ver en la imagen? EXAM",
        "respuestas": [
          "USB-B",
          "USB-C",
          "MicroUSB",
          "USB-A"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-026",
        "pregunta": "¿Qué tipo de Bus podemos ver en la imagen? EXAM",
        "respuestas": [
          "USB-A",
          "USB-C",
          "MicroUSB",
          "USB-B"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-027",
        "pregunta": "¿que tipo de cable es el que se ve en la imagen? EXAM",
        "respuestas": [
          "Cable Lan",
          "Cable ethernet Estandar",
          "Cable ethernet Cruzado",
          "Cable de cobre"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-028",
        "pregunta": "¿Cuántos pines tienen los conectores molex de las placas base mas modernas?",
        "respuestas": [
          "8 pines",
          "24 pines",
          "15 pines",
          "6 pines"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-029",
        "pregunta": "¿Qué tipo de cuestionarios se pueden utilizar para evaluar la satisfacción con los equipos y las soluciones de software \nimplantadas?",
        "respuestas": [
          "Cuestionario sobre la experiencia de usuario en redes sociales",
          "Cuestionario de nivel de satisfacción con los equipos y las soluciones de software implantadas",
          "Cuestionario sobre la calidad del servicio de atención al cliente",
          "Cuestionario sobre las áreas de mejora de las aplicaciones instaladas"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-030",
        "pregunta": "¿Qué es la memoria virtual?",
        "respuestas": [
          "Un tipo de memoria que utiliza el disco duro como extensión de la memoria RAM",
          "Un tipo de memoria RAM",
          "Un tipo de memoria ROM",
          "Un tipo de memoria volátil"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-031",
        "pregunta": "¿Cómo se denomina el grupo electrógeno o batería que alimenta a un ordenador en caso de caída del suministro eléctrico?",
        "respuestas": [
          "Servidor de alimentación inteligente, o SAI.",
          "Sistema de alimentación ininterrumpida, o SAI.",
          "Energía ininterrumpida del dispositivo (Uninterrupted Device Power, o UDP).",
          "Voltaje sobre IP (Voltage over IP, o VolP)."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-032",
        "pregunta": "¿Qué es un entorno de desarrollo integrado (IDE) en el contexto de la programación?",
        "respuestas": [
          "Un software que permite la gestión del hardware y las tareas de un ordenador",
          "Un conjunto de programas que procesan datos para obtener un resultado determinado",
          "Un programa que se utiliza para realizar pruebas de integración",
          "Un software que proporciona herramientas para el desarrollo de programas, como editores de código, depuradores y \ncompiladores"
        ],
        "correcta": 3
      },
      {
        "id": "fh19-033",
        "pregunta": "Definicion de rack",
        "respuestas": [
          "Un tipo de computadora portátil de alto rendimiento.",
          "Un dispositivo de almacenamiento en la nube.",
          "Armarios metálicos con bastidores denominados racks.",
          "Un software de gestión de servidores."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-034",
        "pregunta": "¿Qué tipos de aparatos pertenecen a la categoría de \"Aparatos de intercambio de temperatura\"?",
        "respuestas": [
          "Frigoríficos y congeladores",
          "Aspiradoras y robots de limpieza",
          "Hornos y microondas",
          "Lavadoras y secadoras"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-035",
        "pregunta": "¿Qué es un periférico?",
        "respuestas": [
          "Un dispositivo que se conecta a la red",
          "Un dispositivo que se conecta a la placa base",
          "Un dispositivo que se conecta a la memoria RAM",
          "Un dispositivo que se conecta a la fuente de alimentación"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-036",
        "pregunta": "¿Qué es un archivo ejecutable en el contexto de la programación?",
        "respuestas": [
          "Un archivo que contiene el código y los recursos necesarios para ejecutar un programa",
          "Un conjunto de programas que procesan datos para obtener un resultado determinado",
          "Un archivo que contiene recursos comunes a todas las aplicaciones que funcionan bajo el mismo sistema operativo",
          "Un programa que se utiliza para realizar pruebas de integración"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-037",
        "pregunta": "¿Qué es un puerto en un ordenador?",
        "respuestas": [
          "Un dispositivo de entrada y salida de datos",
          "Un componente que controla la velocidad del procesador",
          "Un canal por donde circula la información que comparten dos programas",
          "Un dispositivo de almacenamiento de datos"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-038",
        "pregunta": "Para una empresa que necesita gestionar centralmente el almacenamiento de datos y controlar el acceso de los usuarios a \ndiferentes recursos de la red, ¿qué tipos de servidores serían más adecuados?",
        "respuestas": [
          "Servidor de directorio y servidor de archivos.",
          "Servidor de impresión y servidor de telefonía.",
          "Servidor de base de datos y servidor de proxy.",
          "Servidor de imágenes y servidor web."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-039",
        "pregunta": "¿Qué organismo elabora los llamados convenios en materia laboral?",
        "respuestas": [
          "Las consejerías de trabajo de las comunidades autónomas.",
          "La Organización Internacional del Trabajo.",
          "Agencia Europea para la Seguridad y la Salud en el Trabajo.",
          "Comisión Nacional de Seguridad y Salud en el Trabajo."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-040",
        "pregunta": "¿Qué es un sistema operativo?",
        "respuestas": [
          "Un programa que se utiliza para realizar pruebas de integración",
          "Un software que permite la gestión del hardware y las tareas de un ordenador",
          "Un conjunto de datos que se procesan mediante un programa",
          "Un conjunto de programas que procesan datos para obtener un resultado determinado"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-041",
        "pregunta": "¿Qué tipo de clientes se recomienda que tenga una solución de control remoto para diversos sistemas?",
        "respuestas": [
          "Clientes para Android únicamente",
          "Clientes para diversos sistemas, como Windows, Linux o Android, y que cumpla con todos los estándares de \nseguridad y privacidad recogidos en el RGPD",
          "Clientes para Windows únicamente",
          "Clientes para Linux únicamente"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-042",
        "pregunta": "¿Qué es un sistema de control de versiones en el contexto de la programación?",
        "respuestas": [
          "Un software que permite la gestión del hardware y las tareas de un ordenador",
          "Un software que permite el seguimiento de los cambios realizados en el código fuente de un programa",
          "Un canal por donde circula la información que comparten dos programas",
          "Un conjunto de programas que procesan datos para obtener un resultado determinado"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-043",
        "pregunta": "¿Qué es el socket de la placa base?",
        "respuestas": [
          "Un conector que permite conectar el procesador a la placa base",
          "Un conector que permite conectar la placa base a la red",
          "Un conector que permite conectar la placa base a la fuente de alimentación",
          "Un conector que permite conectar teclado y ratón a la placa base"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-044",
        "pregunta": "¿Qué es el particionado de discos?",
        "respuestas": [
          "La creación de imágenes de software",
          "La instalación de un sistema operativo",
          "La eliminación de archivos innecesarios",
          "La organización de un disco duro en secciones separadas"
        ],
        "correcta": 3
      },
      {
        "id": "fh19-045",
        "pregunta": "Para una empresa que necesita tanto registrar y restringir el tráfico de la red como permitir a los empleados acceder a \nescritorios virtuales de manera remota, ¿qué combinación de servidores debería implementar?",
        "respuestas": [
          "Servidor de base de datos y servidor de archivos.",
          "Servidor de escritorio remoto y virtualización y servidor de proxy.",
          "Servidor web y servidor de imágenes.",
          "Servidor de correo electrónico y servidor de directorio."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-046",
        "pregunta": "¿Qué es la memoria caché?",
        "respuestas": [
          "Un tipo de memoria RAM",
          "Un tipo de memoria ROM",
          "Un tipo de memoria intermedia",
          "Un tipo de memoria no aérea"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-047",
        "pregunta": "¿Qué es el chipset de la placa base?",
        "respuestas": [
          "Un conjunto de chips que se encargan de la gestión de los recursos del sistema",
          "Un conjunto de chips que se encargan de almacenar datos de forma permanente en el sistema",
          "Un conjunto de chips que se encargan de procesar las imágenes en el monitor",
          "Un conjunto de chips que se encargan de la gestión de la energía"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-048",
        "pregunta": "¿Qué tipo de pruebas se pueden realizar para comparar diferentes aplicaciones?",
        "respuestas": [
          "Pruebas de calidad de imagen",
          "Pruebas de rendimiento de aplicaciones competidoras",
          "Pruebas de velocidad de internet",
          "Pruebas de sonido"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-049",
        "pregunta": "¿Qué es un anfitrión en el contexto de la virtualización?",
        "respuestas": [
          "El software que se utiliza para crear y gestionar máquinas virtuales.",
          "El ordenador físico que aloja una o varias máquinas virtuales",
          "El sistema operativo que se ejecuta en una máquina virtual.",
          "El medio externo en el que se almacena una máquina virtual exportada."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-050",
        "pregunta": "¿Qué tipos de servidores son los más utilizados actualmente?",
        "respuestas": [
          "De correo electrónico y de instalación",
          "De correo electrónico y de virtualización",
          "De correo electrónico y de ofimática",
          "De normalización y de correo electrónico"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-051",
        "pregunta": "¿Qué tensiones proporciona una fuente de alimentación ATX estándar?",
        "respuestas": [
          "Cuatro voltajes: +12 V, -12 V, +5 V y +3,3 V.",
          "Puede variar en función de la marca y el modelo.",
          "Entre 400 y 600 W.",
          "Tres líneas de 12, 5 y 3,3 voltamperios."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-052",
        "pregunta": "¿Qué es la desfragmentación del disco duro?",
        "respuestas": [
          "Un proceso para eliminar archivos temporales que ocupan espacio en el disco duro",
          "Un proceso para crear una copia de seguridad del disco duro",
          "Un proceso para organizar los archivos en el disco duro para mejorar el rendimiento",
          "Un proceso para formatear el disco duro y borrar todos los datos"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-053",
        "pregunta": "¿Qué es el bus de datos?",
        "respuestas": [
          "Un programa que se encarga de la gestión de los recursos del sistema",
          "Un conjunto de cables que conectan los componentes del sistema",
          "Un programa que se encarga de la gestión de la energía",
          "Un programa que se encarga de la gestión del arranque del sistema"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-054",
        "pregunta": "¿Qué es el firmware?",
        "respuestas": [
          "Un tipo de software que controla el software de un dispositivo",
          "Un tipo de software que controla el hardware de un dispositivo",
          "Un tipo de hardware que controla el hardware de un dispositivo",
          "Un tipo de hardware que controla el software de un dispositivo"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-055",
        "pregunta": "¿Qué es el bus ISA?",
        "respuestas": [
          "Un bus de expansión utilizado en los dispositivos móviles",
          "Un bus de expansión utilizado en los primeros ordenadores personales",
          "Un bus de expansión utilizado en los servidores",
          "Un bus de expansión utilizado en los ordenadores portátiles"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-056",
        "pregunta": "¿Qué es la UEFI?",
        "respuestas": [
          "Un tipo de procesador",
          "Un firmware que ha sustituido al BIOS en los equipos modernos",
          "Un tipo de memoria RAM",
          "Un tipo de disco duro"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-057",
        "pregunta": "¿Cuál es la característica clave de la arquitectura de von Neumann? TEMA 1",
        "respuestas": [
          "Un tipo de procesador",
          "Permite el uso de programas almacenados en la misma RAM que los datos",
          "Utiliza memorias separadas para programas y datos",
          "Uso exclusivo de cintas perforadas para almacenar programas"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-058",
        "pregunta": "¿Qué función realiza la unidad de control (UC) de la CPU? TEMA1",
        "respuestas": [
          "Configura los periféricos de entrada/salida",
          "Dirige la ejecución de las instrucciones",
          "Administra el almacenamiento externo del sistema",
          "Controla la temperatura del procesador"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-059",
        "pregunta": "¿Cuál de los siguientes modos de direccionamiento permite acceder directamente al valor del dato, sin consultar la memoria? TEMA1",
        "respuestas": [
          "Relativo",
          "Inmediato",
          "Indirecto",
          "Directo"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-060",
        "pregunta": "¿Por qué motivo se considera que la memoria RAM es volátil? TEMA1",
        "respuestas": [
          "Porque pierde su contenido al desconectarse la CPU",
          "Porque pierde su contenido al apagarse el ordenador",
          "Un tipo de memoria RAM",
          "Un tipo de disco duro"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-061",
        "pregunta": "¿Cuál es el principal beneficio del uso de arquitectura de Harvard modificada frente a la von Neumann clásica? TEMA1",
        "respuestas": [
          "Utiliza un único bus para datos e instrucciones",
          "Se elimina el cuello de botella al usar buses separados para instrucciones y datos",
          "Menor consumo energético",
          "Un tipo de disco duro"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-062",
        "pregunta": "¿Cuál es el componente encargado de sincronizar todas las operaciones del sistema en una CPU? TEMA1",
        "respuestas": [
          "El registro de estado",
          "El reloj",
          "El bus de control",
          "El acumulador"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-063",
        "pregunta": "¿Qué nombre recibe el componente del sistema que se encarga de las operaciones aritméticas y lógicas? TEMA1",
        "respuestas": [
          "Registro de direcciones",
          "Unidad aritmético-lógica (ALU)",
          "Unidad de control",
          "Registro de instrucciones"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-064",
        "pregunta": "¿Cuál es la principal diferencia entre la arquitectura de Harvard y la de von Neumann?",
        "respuestas": [
          "La arquitectura de Harvard utiliza memorias rápidas, y la de von Neumann, memorias caché.",
          "La arquitectura von Neumann utiliza buses de datos, y la de Harvard no.",
          "La arquitectura de Harvard usa memorias separadas para programas y datos.",
          "La arquitectura von Neumann es Turing completa."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-065",
        "pregunta": "En un módulo de memoria RAM, latencia es:",
        "respuestas": [
          "El valor de CL proporcionado por el fabricante de la memoria.",
          "La latencia de columna multiplicada por la duración del ciclo de reloj.",
          "Igual a la suma del tRAS y el tRP.",
          "Ninguna de las anteriores."
        ],
        "correcta": 1
      },
      {
        "id": "fh19-066",
        "pregunta": "¿Qué es la ESP?",
        "respuestas": [
          "Una carpeta especial de Windows donde se guarda la UEFI.",
          "El cargador de arranque de Windows Vista en adelante.",
          "El esquema de particiones EFI.",
          "La partición de sistema EFI donde se ubica el cargador de arranque."
        ],
        "correcta": 3
      },
      {
        "id": "fh19-067",
        "pregunta": "Indica cuál de las siguientes afirmaciones es correcta:",
        "respuestas": [
          "Los sistemas basados en UEFI utilizan un esquema de particiones MBR.",
          "En un disco duro con tres particiones primarias, todas son particiones activas.",
          "En el esquema MBR podemos reemplazar una partición primaria por una extendida.",
          "El tamaño de las particiones es inamovible, no se puede aumentar ni reducir."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-068",
        "pregunta": "¿Cuál es el nombre del software en red para Linux que permite a los clientes arrancar sin disco?",
        "respuestas": [
          "DRBL.",
          "UEFI.",
          "PXE.",
          "Clonezilla"
        ],
        "correcta": 0
      },
      {
        "id": "fh19-069",
        "pregunta": "Indica cuál de las siguientes afirmaciones es correcta:",
        "respuestas": [
          "Es posible clonar un disco en otro de mayor tamaño y viceversa siempre que el espacio requerido por los datos de origen no supere el espacio disponible en el destino.",
          "Es posible clonar un disco en otro de mayor tamaño y viceversa siempre que tengan el mismo número de particiones.",
          "Para clonar un disco en otro de menor capacidad es necesario ajustar previamente el tamaño de las particiones del disco de origen al de destino.",
          "Las clonaciones deben realizarse en discos de igual capacidad."
        ],
        "correcta": 0
      },
      {
        "id": "fh19-070",
        "pregunta": "Un sistema de extracción de gases es un tipo de protección colectiva que pertenece al grupo de:",
        "respuestas": [
          "Protecciones en máquinas.",
          "Protecciones en trabajos en altura.",
          "Protecciones contra atmósferas contaminantes.",
          "Protecciones contra riesgos eléctricos."
        ],
        "correcta": 2
      },
      {
        "id": "fh19-071",
        "pregunta": "¿Quién propuso en 1945 el diseño teórico de una máquina basada en los trabajos de Turing?",
        "respuestas": [
          "Alan Turing",
          "Charles Babbage",
          "John von Neumann",
          "Konrad Zuse"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-072",
        "pregunta": "¿Qué tipo de operaciones realizaba la unidad aritmética central en la máquina de von Neumann?",
        "respuestas": [
          "Solo sumas y restas",
          "Sumas, restas y operaciones lógicas",
          "Adición, sustracción, multiplicación, división y raíz cuadrada",
          "Exclusivamente funciones trigonométricas"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-073",
        "pregunta": "¿Qué característica distingue al formato SO-DIMM respecto al DIMM?",
        "respuestas": [
          "Tiene un mayor ancho de datos",
          "Está diseñado para servidores de alto rendimiento",
          "Es una versión reducida del DIMM, pensada para portátiles",
          "Solo se utiliza en tarjetas gráficas dedicadas"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-074",
        "pregunta": "¿Qué tecla se suele utilizar para acceder a la configuración del BIOS o UEFI durante el arranque?",
        "respuestas": [
          "F12",
          "Esc",
          "Suprimir (Del)",
          "Tab"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-075",
        "pregunta": "¿Qué es el underclocking en un procesador?",
        "respuestas": [
          "Aumentar la velocidad del reloj por encima de la recomendada",
          "Desactivar núcleos para reducir el consumo",
          "Reducir la velocidad del reloj por debajo de la frecuencia nominal",
          "Cambiar la arquitectura del procesador"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-076",
        "pregunta": "¿Para qué sirve un compilador en un lenguaje de programación?",
        "respuestas": [
          "Para traducir código máquina a lenguaje natural",
          "Para ejecutar directamente el código fuente línea por línea",
          "Para convertir el código fuente en un archivo ejecutable en lenguaje máquina",
          "Para almacenar variables en la memoria RAM"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-077",
        "pregunta": "¿Qué es el benchmarking en el contexto del análisis de sistemas?",
        "respuestas": [
          "Un proceso para crear copias de seguridad automáticas",
          "Una técnica para ocultar procesos críticos del sistema",
          "Un método para optimizar gráficos en videojuegos",
          "Un proceso para medir y comparar parámetros críticos con buenas prácticas o competidores"
        ],
        "correcta": 3
      },
      {
        "id": "fh19-078",
        "pregunta": "¿Qué se entiende por aplicación ofimática?",
        "respuestas": [
          "Un programa utilizado para crear videojuegos",
          "Un software especializado en diseño gráfico",
          "Un programa utilizado en oficinas para gestionar tareas administrativas y de gestión",
          "Una herramienta para desarrollar sistemas operativos"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-079",
        "pregunta": "¿Por qué es recomendable realizar una copia de seguridad o crear un punto de restauración antes de utilizar utilidades de terceros en el sistema?",
        "respuestas": [
          "Para evitar la pérdida de datos al instalar nuevos programas",
          "Para asegurar que el sistema esté siempre actualizado",
          "Porque estas utilidades pueden intervenir sobre aspectos críticos del sistema",
          "Porque las utilidades de terceros siempre mejoran el rendimiento del sistema"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-080",
        "pregunta": "¿Por qué no se recomienda desfragmentar una unidad de estado sólido (SSD)?",
        "respuestas": [
          "Porque las unidades SSD no son compatibles con los sistemas operativos modernos",
          "Porque las SSD funcionan solo con almacenamiento secuencial, lo que lo hace más eficiente",
          "Porque la desfragmentación puede dañar las celdas de almacenamiento, limitando la vida útil del dispositivo",
          "Porque las unidades SSD no permiten realizar operaciones de lectura/escritura"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-081",
        "pregunta": "¿Qué es una imagen del sistema?",
        "respuestas": [
          "Una copia de seguridad solo de los archivos personales del usuario",
          "Una copia del sistema operativo sin las particiones ocultas",
          "Una copia exacta de las particiones donde está instalado el sistema operativo, incluyendo particiones ocultas",
          "Un archivo que contiene únicamente los programas instalados"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-082",
        "pregunta": "¿Qué es capaz de proteger una instantánea en el contexto de máquinas virtuales?",
        "respuestas": [
          "Solo los datos de la unidad anfitriona",
          "Tanto los datos de la máquina virtual como los de la unidad anfitriona",
          "Solo los datos de la máquina virtual",
          "Solo la configuración del sistema operativo"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-083",
        "pregunta": "¿Cuál es la principal diferencia entre una migración en caliente y una migración en frío?",
        "respuestas": [
          "En la migración en frío, el sistema de origen está en funcionamiento",
          "En la migración en caliente, el sistema de origen sigue funcionando, mientras que en la migración en frío, el sistema permanece inactivo",
          "En la migración en frío, la máquina de destino está apagada",
          "En la migración en caliente, la máquina de destino se apaga temporalmente"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-084",
        "pregunta": "¿Qué es un servidor en el contexto de redes?",
        "respuestas": [
          "Un ordenador que solo se conecta a internet para navegar",
          "Un ordenador que forma parte de una red y proporciona servicios a otros ordenadores (clientes)",
          "Un ordenador dedicado únicamente a almacenar archivos personales",
          "Un dispositivo que solo permite la comunicación entre impresoras"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-085",
        "pregunta": "¿Qué es un clúster en el contexto de computación?",
        "respuestas": [
          "Un solo ordenador conectado a varios dispositivos de almacenamiento",
          "Un conjunto de ordenadores unidos en red que se presentan y actúan como una única máquina",
          "Un sistema de almacenamiento distribuido sin servidores",
          "Un tipo de red local de ordenadores que no comparten recursos"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-086",
        "pregunta": "¿Cuál es la principal diferencia entre las configuraciones RAID 5 y RAID 6?",
        "respuestas": [
          "RAID 5 requiere un mínimo de 2 unidades y RAID 6 un mínimo de 3 unidades",
          "RAID 5 requiere un mínimo de 3 unidades, mientras que RAID 6 necesita 4 y puede resistir el fallo simultáneo de dos unidades",
          "RAID 5 escribe los datos de paridad por duplicado, mientras que RAID 6 solo lo hace una vez",
          "RAID 6 utiliza solo discos duros SSD, mientras que RAID 5 usa discos duros tradicionales"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-087",
        "pregunta": "¿Qué significa la sigla SAI (UPS en inglés)?",
        "respuestas": [
          "Sistema de Almacenamiento Inteligente",
          "Sistema de Alimentación Ininterrumpida",
          "Uninterruptible Power Supply (UPS), o Sistema de Alimentación Ininterrumpida",
          "Unidad de Procesamiento Secuencial de Información"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-088",
        "pregunta": "¿Qué es un equipo de protección individual?",
        "respuestas": [
          "Un equipo utilizado solo en actividades deportivas",
          "Un equipo destinado a ser llevado por el trabajador para protegerlo de riesgos que puedan amenazar su seguridad o salud",
          "Un dispositivo de control para gestionar equipos informáticos",
          "Un sistema para almacenar información en la nube"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-089",
        "pregunta": "¿En qué normativa se regula el uso de los Equipos de Protección Individual (EPI)?",
        "respuestas": [
          "Ley de Seguridad Laboral 1982",
          "Real Decreto 773/1997, de 30 de mayo",
          "Código de Conducta de Seguridad en el Trabajo",
          "Real Decreto 154/2015, de 20 de febrero"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-090",
        "pregunta": "¿Qué tipo de Equipos de Protección Individual (EPI) se utilizan en el sector de la informática y las comunicaciones?",
        "respuestas": [
          "Equipos de protección total",
          "Equipos de protección parcial",
          "Equipos de protección médica",
          "Equipos de protección contra incendios"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-091",
        "pregunta": "¿que tipo de cable es el que se ve en la imagen? EXAM",
        "respuestas": [
          "Cable Lan",
          "Cable ethernet Estandar",
          "Cable ethernet Cruzado",
          "Cable de cobre"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-092",
        "pregunta": "¿Qué influyó en el diseño y evolución de las primeras máquinas precursoras?",
        "respuestas": [
          "La arquitectura de Steve Jobs propuesta en 1980",
          "La máquina conceptual ideada por Alan Turing en 1936",
          "Los trabajos de Charles Babbage en el siglo XVIII",
          "El desarrollo del sistema operativo UNIX"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-093",
        "pregunta": "¿que tipo de conexion es el que se ve en la imagen?",
        "respuestas": [
          "VGA",
          "DVI-D",
          "DVI-I",
          "HDMI"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-094",
        "pregunta": "¿que tipo de conexion es el que se ve en la imagen?",
        "respuestas": [
          "VGA",
          "DVI-D",
          "DVI-I",
          "HDMI"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-095",
        "pregunta": "¿Qué significan las siglas CPU en inglés?",
        "respuestas": [
          "Computer Processing Unit",
          "Central Processing Unit",
          "Central Processor Unit",
          "Control Processing Unit"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-096",
        "pregunta": "¿Qué es PATA (Parallel Advanced Technology Attachment )?",
        "respuestas": [
          "Un protocolo de red para comunicación entre computadoras",
          "Una interfaz paralela para conectar discos duros y unidades ópticas",
          "Un tipo de conector USB de alta velocidad",
          "Una interfaz para conectar tarjetas gráficas modernas"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-097",
        "pregunta": "¿Cuál es la función principal de la interfaz Serial ATA (SATA)?",
        "respuestas": [
          "Conectar dispositivos por red local (LAN)",
          "Conectar impresoras a través de puertos paralelos",
          "Conectar discos duros y unidades ópticas mediante una interfaz serial",
          "Conectar monitores a tarjetas gráficas"
        ],
        "correcta": 2
      },
      {
        "id": "fh19-098",
        "pregunta": "¿Cuál es la principal utilidad de la interfaz SCSI (Small Computer System Interface)?",
        "respuestas": [
          "Conectar teclados y ratones a través de puertos PS/2",
          "Conectar discos duros y otros periféricos de alto rendimiento",
          "Establecer conexiones inalámbricas entre computadoras",
          "Sustituir la conexión HDMI para salida de video"
        ],
        "correcta": 1
      },
      {
        "id": "fh19-099",
        "pregunta": "¿Para qué se desarrolló originalmente la interfaz PATA?",
        "respuestas": [
          "Para conectar impresoras al puerto paralelo",
          "Para conectar unidades de almacenamiento al bus ISA",
          "Para conectar dispositivos USB al sistema",
          "Para conectar tarjetas gráficas al puerto AGP"
        ],
        "correcta": 1
      }
    ]
  }
];
  testsActualizados.forEach((test) => {
    const indice = data.tests.findIndex((item) => item.id === test.id);
    if (indice >= 0) data.tests[indice] = test;
    else data.tests.push(test);
  });

  data.enlacesDaypo = [
  {
    "id": "daypo-01",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware · Examen 2026",
    "preguntas": 117,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/fundamentos-hardware-asir-ilerna-examen-2026.html",
    "importado": true
  },
  {
    "id": "daypo-02",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware · ILERNA",
    "preguntas": 95,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/fundamentos-hardware-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-03",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware · Word",
    "preguntas": 65,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/asir-ilerna-fundamentos-hardware-word.html",
    "importado": false
  },
  {
    "id": "daypo-04",
    "asignaturaId": "fh",
    "titulo": "Fundamentos de Hardware 19",
    "preguntas": 99,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/fundamentos-hardware-19.html",
    "importado": true
  },
  {
    "id": "daypo-05",
    "asignaturaId": "iso",
    "titulo": "ISO · Examen 2026",
    "preguntas": 98,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/implementacion-sistemas-operativos-iso-asir-ilerna-examen-2026.html",
    "importado": true
  },
  {
    "id": "daypo-06",
    "asignaturaId": "iso",
    "titulo": "Preparación examen ISO B",
    "preguntas": 134,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/preparacion-examen-iso-b-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-07",
    "asignaturaId": "iso",
    "titulo": "Preguntas de exámenes anteriores",
    "preguntas": 57,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/68879.html",
    "importado": true
  },
  {
    "id": "daypo-08",
    "asignaturaId": "iso",
    "titulo": "Examen ASIR ILERNA 2024",
    "preguntas": 90,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/examen-asir-ilerna-2024.html",
    "importado": false
  },
  {
    "id": "daypo-09",
    "asignaturaId": "gbd",
    "titulo": "GBD · Examen 2026",
    "preguntas": 93,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/gestion-bases-datos-asir-ilerna-examen-2026.html",
    "importado": true
  },
  {
    "id": "daypo-10",
    "asignaturaId": "gbd",
    "titulo": "Gestión de Bases de Datos · Exam",
    "preguntas": 96,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/gestion-base-datos-exam.html",
    "importado": false
  },
  {
    "id": "daypo-11",
    "asignaturaId": "gbd",
    "titulo": "Gestión de Bases de Datos · ILERNA",
    "preguntas": 106,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/gestion-base-datos-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-12",
    "asignaturaId": "sad",
    "titulo": "Seguridad y Alta Disponibilidad · Exam",
    "preguntas": 152,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/seguridad-alta-disponibilidad-exam.html",
    "importado": false
  },
  {
    "id": "daypo-13",
    "asignaturaId": "sad",
    "titulo": "Seguridad y Alta Disponibilidad ASIR 1",
    "preguntas": 151,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/seguridad-alta-disponibilidad-asir-1.html",
    "importado": false
  },
  {
    "id": "daypo-14",
    "asignaturaId": "sad",
    "titulo": "Daypo completa SAD 2026",
    "preguntas": 232,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/daypo-completa-sad-2026-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-15",
    "asignaturaId": "sad",
    "titulo": "Preguntas examen SAD ILERNA",
    "preguntas": 232,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/asir-preguntas-examen-sad-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-16",
    "asignaturaId": "sad",
    "titulo": "Examen 2026 SAD ILERNA",
    "preguntas": 26,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/examen-2026-asir-sad-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-17",
    "asignaturaId": "sad",
    "titulo": "ASIR · Examen SAD",
    "preguntas": 131,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/asir-examen-sad.html",
    "importado": false
  },
  {
    "id": "daypo-18",
    "asignaturaId": "sri",
    "titulo": "Servicios de Red e Internet · Exam",
    "preguntas": 127,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/servicios-red-e-internet-exam.html",
    "importado": false
  },
  {
    "id": "daypo-19",
    "asignaturaId": "sri",
    "titulo": "SRI ILERNA · Difíciles examen 2026",
    "preguntas": 34,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/sri-ilerna-dificiles-examen-2026.html",
    "importado": false
  },
  {
    "id": "daypo-20",
    "asignaturaId": "sri",
    "titulo": "Preguntas examen SRI ILERNA",
    "preguntas": 159,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/asir-preguntas-examen-sri-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-21",
    "asignaturaId": "sri",
    "titulo": "Servicios de Redes e Internet ASIR",
    "preguntas": 140,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/servicios-redes-e-internet-asir.html",
    "importado": false
  },
  {
    "id": "daypo-22",
    "asignaturaId": "par",
    "titulo": "Preguntas examen PAR ILERNA",
    "preguntas": 208,
    "prioridad": "Muy importante",
    "url": "https://www.daypo.com/asir-preguntas-examen-par-ilerna.html",
    "importado": false
  },
  {
    "id": "daypo-23",
    "asignaturaId": "par",
    "titulo": "Planificación y Administración de Redes ASIR 1",
    "preguntas": 148,
    "prioridad": "Muy recomendable",
    "url": "https://www.daypo.com/planificacion-administracion-redes-asir-1.html",
    "importado": false
  }
];
})();

