(function () {
  window.ASIR_DATA.tests.push({
    id: "iso-daypo-68879",
    asignaturaId: "iso",
    titulo: "Preguntas de exámenes anteriores",
    descripcion: "Test de ISO de KA-EL, revisado con los dos volúmenes actualizados del manual de ILERNA. Se han corregido opciones defectuosas y añadido distractores donde Daypo ofrecía menos de cuatro respuestas.",
    fuente: {
      nombre: "Daypo · KA-EL",
      url: "https://www.daypo.com/68879.html"
    },
    actualizado: "18 noviembre 2026",
    preguntas: [
      { id: "iso-68879-001", pregunta: "¿Qué representa la variable %windir%?", respuestas: ["El directorio donde está instalado Windows","La carpeta de documentos del usuario","El actualizador de Windows","La carpeta de programas de terceros"], correcta: 0,
        explicacion: "%windir% representa la ruta de instalación de Windows. Se puede usar en scripts sin presuponer la letra de unidad.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":124}
      },
      { id: "iso-68879-002", pregunta: "¿Cuál es el grupo de trabajo predeterminado de Windows?", respuestas: ["NetBIOS","WORKGROUP","WINDOWS","LOCALGROUP"], correcta: 1,
        explicacion: "WORKGROUP es el grupo de trabajo predeterminado de Windows en el escenario local que describe el manual. Su nombre se puede cambiar.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":192}
      },
      { id: "iso-68879-003", pregunta: "¿Qué es un token de acceso en Windows?", respuestas: ["Un objeto de seguridad con la identidad, los grupos y los privilegios del usuario.","Un identificador del equipo","Un servicio de copia de seguridad","Una licencia de Windows"], correcta: 0,
        explicacion: "El token reúne los identificadores del usuario y sus grupos, y sus privilegios. Los permisos efectivos se calculan al comprobar el recurso, con su DACL.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"67, 131"}
      },
      { id: "iso-68879-004", pregunta: "¿Qué comando añade un usuario existente a la base de usuarios de Samba?", respuestas: ["sudo smbpasswd -a usuario","sudo adduser usuario","sudo useradd usuario","sudo smbadd -u usuario"], correcta: 0,
        explicacion: "smbpasswd -a registra un usuario existente en la base de autenticación de Samba, con la contraseña que se utilizará para el acceso SMB.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"194–195"}
      },
      { id: "iso-68879-005", pregunta: "¿Cuál es el orden general de preferencia de las ACE en una DACL?", respuestas: ["ACE explícitas antes que heredadas; dentro de cada nivel, denegación antes que permiso","Permisos antes que denegaciones y luego herencia","Heredadas antes que explícitas","El orden no afecta al resultado"], correcta: 0,
        explicacion: "Las entradas explícitas se evalúan antes que las heredadas. Dentro de cada nivel del orden canónico suelen situarse primero las denegaciones.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"132–133"}
      },
      { id: "iso-68879-006", pregunta: "¿Qué es una lista de control de acceso o ACL?", respuestas: ["Una lista de entradas ACE que define permisos o auditorías sobre un objeto","Una lista de todos los archivos","Una tabla de direcciones IP","Un registro de contraseñas"], correcta: 0,
        explicacion: "Una ACL es un conjunto de entradas ACE. En Windows, una DACL controla accesos y una SACL permite configurar la auditoría.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"131–132"}
      },
      { id: "iso-68879-007", pregunta: "¿Qué ACE se usa para denegar derechos de acceso?", respuestas: ["ACE de acceso denegado en una DACL","ACE de auditoría del sistema en una SACL","ACE de acceso permitido","ACE de acceso genérico"], correcta: 0,
        explicacion: "Una ACE de acceso denegado en la DACL rechaza los derechos indicados para el usuario o grupo que identifica.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":132}
      },
      { id: "iso-68879-008", pregunta: "¿Qué acción sobre una cuenta de equipo impide temporalmente que se autentique en el dominio sin eliminarla?", respuestas: ["Cambiar su nombre","Deshabilitar la cuenta","Modificar la contraseña de un usuario","Moverla a otra OU"], correcta: 1,
        explicacion: "Deshabilitar conserva el objeto de equipo en Active Directory, pero impide que la máquina se autentique con esa cuenta hasta que se habilite.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"127–128"}
      },
      { id: "iso-68879-009", pregunta: "¿Qué significan las siglas ACL?", respuestas: ["Access Control List","Access Check Loop","Access Control Level","Authorized Connection Link"], correcta: 0,
        explicacion: "ACL significa Access Control List, o lista de control de acceso. Contiene las entradas que se aplican al objeto protegido.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":131}
      },
      { id: "iso-68879-010", pregunta: "¿Qué comprueba Windows cuando un proceso intenta acceder a un objeto protegible?", respuestas: ["Solo la máscara del usuario","Las ACE de la DACL del objeto","El SID del administrador del dominio","Solo las ACE de la SACL"], correcta: 1,
        explicacion: "El sistema compara los identificadores del token con las ACE de la DACL y determina si se pueden conceder los derechos solicitados.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"131–133"}
      },
      { id: "iso-68879-011", pregunta: "¿Qué comando de CMD conecta un recurso compartido de red a una unidad de Windows?", respuestas: ["net use Z: \\\\servidor\\recurso","mount -o anon","mount | grep nfs","ssh -i recurso"], correcta: 0,
        explicacion: "net use asigna una ruta UNC de un recurso SMB a una letra de unidad. El recurso queda accesible con esa letra si las credenciales y permisos lo permiten."
      },
      { id: "iso-68879-012", pregunta: "¿Qué demonio de descubrimiento de servicios web puede recuperar la detección de recursos SMB desde Windows?", respuestas: ["smbdiscovery","smbd","wsddiscovery","wsdd"], correcta: 3,
        explicacion: "wsdd implementa WS-Discovery para anunciar el servidor a clientes compatibles y recuperar su presencia en la vista de red.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":200}
      },
      { id: "iso-68879-013", pregunta: "¿En qué directorio se encuentra el archivo hosts de Windows?", respuestas: ["C:\\Windows\\System32\\drivers\\etc","C:\\Windows\\System\\drivers","C:\\Windows\\System32","C:\\Windows\\etc"], correcta: 0,
        explicacion: "Windows guarda hosts en System32/drivers/etc dentro de su carpeta de instalación. Se utiliza para asociar nombres de host con direcciones sin consultar DNS.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":125}
      },
      { id: "iso-68879-014", pregunta: "¿Qué servicio permite que los clientes registren y actualicen automáticamente sus datos en un servidor DNS?", respuestas: ["DNS dinámico","DNS estático","DNNO","WINS estático"], correcta: 0,
        explicacion: "DNS dinámico permite enviar al servidor actualizaciones de registros. Por ejemplo, un equipo puede actualizar el nombre que apunta a su nueva IP."
      },
      { id: "iso-68879-015", pregunta: "¿Cuál es el orden básico de resolución de nombres de host en Windows?", respuestas: ["Caché local, archivo hosts y servidor DNS","DNS, NetBIOS y caché","DNS, caché y archivo hosts","Archivo hosts, DNS y después caché"], correcta: 0,
        explicacion: "Windows comprueba la caché del cliente y las entradas de hosts antes de consultar el servidor DNS, en el orden básico del temario.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":125}
      },
      { id: "iso-68879-016", pregunta: "¿En qué archivo se configura normalmente el orden de las búsquedas de nombres en Linux?", respuestas: ["/etc/nsswitch.conf","/etc/resolv.conf","/etc/hostname","/etc/hosts"], correcta: 0,
        explicacion: "La entrada hosts de /etc/nsswitch.conf indica qué fuentes consultar y en qué orden, por ejemplo archivos locales y DNS.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":125}
      },
      { id: "iso-68879-017", pregunta: "¿Qué afirmación sobre el token de acceso de Windows es correcta?", respuestas: ["Se crea únicamente al arrancar el sistema","Contiene información del sistema operativo","Incluye a todos los usuarios del dominio","Cada proceso iniciado por el usuario recibe un token asociado"], correcta: 3,
        explicacion: "El proceso recibe un token que representa el contexto de seguridad del usuario que lo inició. Ese contexto se usa para comprobar accesos.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"67, 131"}
      },
      { id: "iso-68879-018", pregunta: "¿Qué contienen las ACL de Windows?", respuestas: ["Entradas de control de acceso o ACE","Configuraciones de red","Nombres de grupos de trabajo","Contraseñas"], correcta: 0,
        explicacion: "Las ACE son las entradas individuales de la lista. Cada una relaciona una identidad con unos derechos y un tipo de acceso o auditoría.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"131–132"}
      },
      { id: "iso-68879-019", pregunta: "¿Qué herramienta permite configurar las directivas locales de seguridad?", respuestas: ["secpol.msc","gpedit.msc","cmd.exe","services.msc"], correcta: 0,
        explicacion: "secpol.msc abre la consola de directivas de seguridad local. Permite revisar y establecer directivas de cuenta y otras opciones de seguridad.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":242}
      },
      { id: "iso-68879-020", pregunta: "¿Qué significa GPO?", respuestas: ["Group Profile Options","Global Protocol Operations","Group Policy Object","General Permission Object"], correcta: 2,
        explicacion: "GPO significa Group Policy Object, u objeto de directiva de grupo. Reúne configuraciones de equipos o usuarios.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":223}
      },
      { id: "iso-68879-021", pregunta: "¿Qué significan las siglas del protocolo WS-Discovery que implementa wsdd?", respuestas: ["Web Services Dynamic Discovery","Windows Service Domain Deployment","Web System Data Distributor","Windows Secure Device Driver"], correcta: 0,
        explicacion: "WS-Discovery es la abreviatura del protocolo Web Services Dynamic Discovery. wsdd es el nombre de una implementación como demonio.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":200}
      },
      { id: "iso-68879-022", pregunta: "¿Qué define una ACE dentro de una ACL?", respuestas: ["Permisos, denegaciones o auditorías para una entidad de seguridad concreta","Reglas predeterminadas del cortafuegos","Contraseñas de usuario","Rutas de red"], correcta: 0,
        explicacion: "Una ACE indica a qué entidad se aplica, qué derechos cubre y si los permite, los deniega o los audita.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"131–132"}
      },
      { id: "iso-68879-023", pregunta: "¿Qué información puede predefinirse mediante una plantilla de cuenta de usuario?", respuestas: ["Los grupos a los que pertenecerá el usuario y otras propiedades comunes","La política completa del dominio","La contraseña de todos los administradores","La dirección IP del controlador de dominio"], correcta: 0,
        explicacion: "Las plantillas permiten repetir pertenencias a grupos y otras propiedades comunes. Los datos personales de la cuenta nueva se completan por separado.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"104–106"}
      },
      { id: "iso-68879-024", pregunta: "¿Qué significan las siglas HTML?", respuestas: ["HyperText Markup Language","HyperText Management Language","HyperTool Markup Language","HyperTransfer Mapping Language"], correcta: 0,
        explicacion: "HTML significa HyperText Markup Language, o lenguaje de marcas de hipertexto. Sus etiquetas describen la estructura del contenido web.",
        referencia: {"libro":"Implantación de Aplicaciones Web","edicion":"1.ª ed. (septiembre de 2023)","pagina":106}
      },
      { id: "iso-68879-025", pregunta: "¿Cuál es el propósito principal de las plantillas de cuenta de Active Directory?", respuestas: ["Agilizar la creación de cuentas con propiedades predeterminadas","Crear automáticamente GPO","Configurar únicamente perfiles móviles","Administrar la seguridad física"], correcta: 0,
        explicacion: "Crear cuentas a partir de una plantilla ahorra introducir las mismas propiedades y reduce diferencias accidentales entre cuentas equivalentes.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"104–106"}
      },
      { id: "iso-68879-026", pregunta: "¿Qué es una unidad organizativa en Active Directory?", respuestas: ["Un contenedor lógico para organizar y administrar objetos de un dominio","Una puerta de enlace","Un conjunto de reglas de cortafuegos","Una partición de disco"], correcta: 0,
        explicacion: "Una OU permite agrupar y administrar objetos dentro del dominio. Puede contener usuarios, equipos, grupos y otras unidades organizativas.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":93}
      },
      { id: "iso-68879-027", pregunta: "¿Cómo gestiona un sistema operativo móvil el consumo de energía?", respuestas: ["Ajusta recursos como CPU y pantalla para ahorrar batería","Reinicia el equipo cuando baja la batería","Desactiva siempre la red","Borra datos temporales continuamente"], correcta: 0,
        explicacion: "El sistema puede reducir el consumo de CPU y pantalla y limitar actividad en segundo plano para alargar la duración de la batería."
      },
      { id: "iso-68879-028", pregunta: "¿Qué factor es especialmente importante al usar virtualización?", respuestas: ["El número de periféricos","Los recursos físicos del anfitrión, especialmente CPU y RAM","El color de la carcasa","El sistema de archivos del teclado"], correcta: 1,
        explicacion: "El anfitrión reparte CPU y memoria entre el sistema principal y las máquinas virtuales. La carga total determina cuántos invitados pueden funcionar bien.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"32–36"}
      },
      { id: "iso-68879-029", pregunta: "¿Qué es una máquina virtual?", respuestas: ["Un sistema instalado físicamente sin hipervisor","Un entorno simulado por software que se comporta como un ordenador","Una red privada","Una partición del anfitrión"], correcta: 1,
        explicacion: "Una máquina virtual presenta al sistema invitado hardware virtualizado. Así puede arrancar y ejecutar aplicaciones como si dispusiera de un equipo propio.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"32–34"}
      },
      { id: "iso-68879-030", pregunta: "¿Qué conviene comprobar si un servicio necesario no se inicia en Windows?", respuestas: ["El solucionador de sonido","Que el servicio esté habilitado y tenga el tipo de inicio adecuado","El fondo de escritorio","El perfil de otro usuario"], correcta: 1,
        explicacion: "En la consola de servicios se puede comprobar que el servicio no esté deshabilitado y que su modo de inicio sea el esperado. Si persiste el fallo, se revisan dependencias y registros.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"94–95"}
      },
      { id: "iso-68879-031", pregunta: "¿Qué hace la directiva de bloqueo de cuenta tras intentos fallidos?", respuestas: ["Borra la contraseña","Bloquea la cuenta después del número configurado de fallos","Envía siempre un correo","Reinicia el equipo"], correcta: 1,
        explicacion: "Tras llegar al umbral configurado de fallos consecutivos, Windows impide nuevos inicios hasta que se cumpla la duración o se desbloquee la cuenta.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":117}
      },
      { id: "iso-68879-032", pregunta: "¿Para qué sirve la directiva de longitud mínima de contraseña?", respuestas: ["Permitir cualquier contraseña","Exigir un número mínimo de caracteres","Limitar los cambios de contraseña","Bloquear la cuenta tras varios fallos"], correcta: 1,
        explicacion: "La longitud mínima obliga a que las contraseñas nuevas tengan al menos el número de caracteres configurado.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"115–117"}
      },
      { id: "iso-68879-033", pregunta: "¿Qué software puede desplegarse mediante una instalación desatendida si su instalador lo admite?", respuestas: ["Solo controladores certificados","Solo antivirus","Solo software libre","Cualquier tipo de software compatible"], correcta: 3,
        explicacion: "Un instalador compatible puede recibir sus opciones de forma anticipada por parámetros o un archivo de respuestas y ejecutar la instalación sin intervención.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"154–156"}
      },
      { id: "iso-68879-034", pregunta: "¿Qué método automatiza la instalación de Linux en distribuciones de la familia Red Hat?", respuestas: ["Kickstart","Brasero","VLC","GIMP"], correcta: 0,
        explicacion: "Kickstart automatiza la instalación en distribuciones de la familia Red Hat. Un archivo de configuración responde a las preguntas que mostraría el instalador."
      },
      { id: "iso-68879-035", pregunta: "¿Qué significan las siglas CPU?", respuestas: ["Central Processing Unit","Controller Process Unit","Control Processing Unit","Central Program Utility"], correcta: 0,
        explicacion: "CPU significa Central Processing Unit, o unidad central de procesamiento. Su función es ejecutar las instrucciones de los programas.",
        referencia: {"libro":"Fundamentos de Hardware","edicion":"2.ª ed. (marzo de 2025)","pagina":11}
      },
      { id: "iso-68879-036", pregunta: "¿Cuál de estas no es una topología de red habitual?", respuestas: ["Bus","Bucle","Estrella extendida","Estrella"], correcta: 1,
        explicacion: "Bus, estrella y estrella extendida describen configuraciones de red conocidas. El temario usa anillo para la topología cerrada y bucle para otros contextos de red.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"8–10"}
      },
      { id: "iso-68879-037", pregunta: "¿Qué protocolo se utiliza para enviar correo electrónico?", respuestas: ["SMTP","STPM","PMTP","SNMP"], correcta: 0,
        explicacion: "SMTP se utiliza para enviar o retransmitir correo. IMAP y POP se usan normalmente para acceder a los mensajes recibidos.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":90}
      },
      { id: "iso-68879-038", pregunta: "¿En qué anillo de protección se ejecutan normalmente las aplicaciones de usuario en Windows?", respuestas: ["Anillo 1","Anillo 3","Anillo 0","Anillo 2"], correcta: 1,
        explicacion: "El anillo 3 corresponde al modo usuario. Sus programas deben recurrir al sistema operativo para realizar operaciones privilegiadas.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":13}
      },
      { id: "iso-68879-039", pregunta: "¿Qué comando de Linux lista los módulos cargados del kernel?", respuestas: ["lsmod","ps -e","listmodul","modlist"], correcta: 0,
        explicacion: "lsmod muestra los módulos que el núcleo de Linux tiene cargados en ese momento, con información como su tamaño y uso.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":105}
      },
      { id: "iso-68879-040", pregunta: "¿Qué debe comprobarse antes de implantar un sistema operativo?", respuestas: ["Que el hardware cumpla los requisitos de CPU, RAM, almacenamiento y compatibilidad","Solo que el monitor esté encendido","Solo el número de cables","Únicamente la marca del procesador"], correcta: 0,
        explicacion: "Verificar CPU, RAM, espacio de disco y compatibilidad ayuda a evitar instalaciones que no puedan iniciarse o que no funcionen correctamente.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":42}
      },
      { id: "iso-68879-041", pregunta: "¿Qué tipo de servidor resuelve nombres de dominio?", respuestas: ["DHCP","DNS","DHS","SMTP"], correcta: 1,
        explicacion: "DNS proporciona registros que permiten traducir nombres de dominio en direcciones y localizar servicios.",
        referencia: {"libro":"Implantación de Sistemas Operativos – A","edicion":"2.ª ed. (marzo de 2025)","pagina":"123–125"}
      },
      { id: "iso-68879-042", pregunta: "¿En qué apartado de un documento técnico se describen problemas y soluciones?", respuestas: ["Procedimiento de instalación","Requisitos previos","Configuración y uso","Diagnóstico y solución de problemas"], correcta: 3,
        explicacion: "El apartado de diagnóstico reúne síntomas, comprobaciones y soluciones para que el lector pueda resolver incidencias recurrentes."
      },
      { id: "iso-68879-043", pregunta: "En una instalación desatendida de Windows con UEFI, ¿qué cuatro particiones requiere el esquema descrito en el manual?", respuestas: ["EFI, MSR y Windows","EFI, MSR y dos primarias genéricas","MSR y una primaria","WinRE, EFI, MSR y Windows"], correcta: 3,
        explicacion: "El ejemplo UEFI del libro separa la recuperación, la partición de sistema EFI, la reserva de Microsoft y la partición donde se instala Windows.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"158–159"}
      },
      { id: "iso-68879-044", pregunta: "¿Cuál es el propósito de una cuenta de equipo en un dominio de Windows?", respuestas: ["Dar acceso anónimo a carpetas","Organizar usuarios","Crear perfiles móviles","Autenticar la máquina en el dominio"], correcta: 3,
        explicacion: "La cuenta de equipo identifica a la máquina ante los controladores de dominio y permite que se autentique como miembro del dominio.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"127–128"}
      },
      { id: "iso-68879-045", pregunta: "¿Dónde se coloca autounattend.xml para que Windows lo detecte durante el arranque del instalador?", respuestas: ["En la carpeta raíz del medio de instalación arrancable","Dentro de System32","En cualquier carpeta","En la carpeta del usuario"], correcta: 0,
        explicacion: "Cuando se llama autounattend.xml y se guarda en la raíz del medio arrancable, el instalador de Windows puede detectarlo durante el inicio.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":162}
      },
      { id: "iso-68879-046", pregunta: "¿Qué perfil se almacena en el servidor y permite conservar el entorno del usuario al iniciar sesión en distintos equipos?", respuestas: ["Perfil móvil","Perfil local","Perfil de grupo","Perfil temporal"], correcta: 0,
        explicacion: "El perfil móvil se guarda en una ubicación del servidor y sigue al usuario cuando inicia sesión en equipos configurados del dominio.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"113–114"}
      },
      { id: "iso-68879-047", pregunta: "¿A qué grupo principal pertenecen por defecto las cuentas de equipo creadas al unir una máquina al dominio?", respuestas: ["Administradores","Equipos del dominio","Usuarios estándar","Operadores de copia"], correcta: 1,
        explicacion: "Los equipos miembros tienen normalmente Equipos del dominio como grupo principal. Los controladores pertenecen a los grupos que corresponden a su función.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"127–128"}
      },
      { id: "iso-68879-048", pregunta: "¿Para qué utiliza Windows el token de acceso?", respuestas: ["Para actualizar el sistema","Para habilitar el escritorio remoto","Solo para elevar privilegios","Para identificar al usuario, sus grupos y privilegios ante los recursos"], correcta: 3,
        explicacion: "Windows usa el token para saber quién realiza una operación y con qué grupos y privilegios se presenta ante el objeto protegido.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"67, 131"}
      },
      { id: "iso-68879-049", pregunta: "¿Qué información contiene principalmente un token de acceso?", respuestas: ["La contraseña en texto claro","La firma del antivirus","La clave de activación","La identidad del usuario, sus grupos y privilegios"], correcta: 3,
        explicacion: "El token contiene identificadores de usuario y grupos, privilegios y otros datos del contexto de seguridad de la sesión.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"67, 131"}
      },
      { id: "iso-68879-050", pregunta: "¿Cuáles son los tres estados principales de un archivo en Git?", respuestas: ["Modificado, preparado y confirmado","Escrito, probado y ejecutado","Nuevo, validado y compilado","Iniciado, subido y fusionado"], correcta: 0,
        explicacion: "Git distingue el directorio de trabajo, el área de preparación y el historial de commits. Corresponden a los estados modificado, preparado y confirmado. El libro Pro Git explica los tres estados en «What is Git?»."
      },
      { id: "iso-68879-051", pregunta: "¿Qué indica el estado modificado en Git?", respuestas: ["El archivo cambió en el directorio de trabajo y esos cambios aún no se han confirmado","Los cambios se compilaron en la nube","El repositorio acaba de clonarse","La firma digital se verificó"], correcta: 0,
        explicacion: "Modificado significa que el archivo cambió en el directorio de trabajo. Se usa git add para preparar la versión que se incluirá en un commit. El libro Pro Git explica el área de preparación en «What is Git?»."
      },
      { id: "iso-68879-052", pregunta: "¿Cuáles son los dos tipos de unidades organizativas descritos en el manual?", respuestas: ["Estáticas y dinámicas","Manuales y automáticas","Primarias y secundarias","De cuentas y de recursos"], correcta: 3,
        explicacion: "Según su finalidad, el libro distingue unidades de cuentas y unidades de recursos. Se pueden usar para aplicar criterios diferentes de organización.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":93}
      },
      { id: "iso-68879-053", pregunta: "¿Con qué protección se crean por defecto las OU en Active Directory?", respuestas: ["Sin restricciones","Con acceso total para todos","En modo solo lectura","Con protección contra eliminación accidental"], correcta: 3,
        explicacion: "Al crear la OU desde la consola, la protección contra eliminación accidental viene activada por defecto. Se puede desactivar si se requiere borrarla.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":95}
      },
      { id: "iso-68879-054", pregunta: "¿Qué describe mejor una OU en la administración de dominios?", respuestas: ["Un contenedor jerárquico para organizar y administrar objetos del dominio","Un sistema operativo virtual","Un protocolo de seguridad","Un archivo ejecutable"], correcta: 0,
        explicacion: "Una OU contiene objetos del directorio y puede estar dentro de otra OU. Su jerarquía facilita organizar políticas y delegación.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":"93–95"}
      },
      { id: "iso-68879-055", pregunta: "¿Quiénes son responsables de crear el diseño de OU de los dominios de Active Directory?", respuestas: ["El administrador local","El equipo de soporte","Los usuarios finales","Los propietarios de los bosques"], correcta: 3,
        explicacion: "El manual asigna el diseño general al propietario del bosque, que establece la estructura y distribuye responsabilidades administrativas.",
        referencia: {"libro":"Implantación de Sistemas Operativos – B","edicion":"2.ª ed. (marzo de 2025)","pagina":93}
      },
      { id: "iso-68879-056", pregunta: "¿Qué formato es habitual para documentar incidencias de soporte?", respuestas: ["Solo el registro de eventos","Solo notas manuscritas","Únicamente una imagen","Un documento de texto o un archivo XML"], correcta: 3,
        explicacion: "Un documento de texto o un formato estructurado como XML permite recoger el problema, el contexto, los pasos de diagnóstico y la solución aplicada."
      }
    ]
  });
})();

