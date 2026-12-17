// Catálogo oficial de categorías y tipos de procedimiento
// Basado en la estructura de estadísticas de 24 horas (REDAN Los Andes / ZOEDAN Táchira)

window.REPORT_CATEGORIES = [
  {
    id: "hechos_viales",
    title: "🚨 HECHOS VIALES🚨",
    shortName: "HECHOS VIALES",
    items: [
      { id: "hv_veh_veh", emoji: "🚗", statLabel: "VEHÍCULO CON VEHÍCULO", eventName: "HECHO VIAL VEHÍCULO CON VEHÍCULO", group: "vehiculo" },
      { id: "hv_veh_obj", emoji: "🚗", statLabel: "VEHÍCULO CON OBJETO FIJO", eventName: "HECHO VIAL VEHÍCULO CON OBJETO FIJO", group: "vehiculo" },
      { id: "hv_veh_volc", emoji: "🚗", statLabel: "VOLCAMIENTO DE VEHÍCULO", eventName: "HECHO VIAL VOLCAMIENTO DE VEHÍCULO", group: "vehiculo", rawStatLabel: "COLCAMIENTO DE VEHÍCULO" },
      { id: "hv_veh_sal", emoji: "🚗", statLabel: "VEHÍCULO QUE SALE DE LA VIA", eventName: "HECHO VIAL VEHÍCULO QUE SALE DE LA VIA", group: "vehiculo" },
      { id: "hv_veh_sem", emoji: "🚗", statLabel: "VEHÍCULO QUE CHOCA CON SEMOVIENTE", eventName: "HECHO VIAL VEHÍCULO QUE CHOCA CON SEMOVIENTE", group: "vehiculo" },
      { id: "hv_veh_caida", emoji: "🚗", statLabel: "CAIDA DE VEHÍCULO", eventName: "HECHO VIAL CAIDA DE VEHÍCULO", group: "vehiculo" },
      { id: "hv_veh_arr", emoji: "🚗", statLabel: "ARROLLAMIENTO POR VEHÍCULO", eventName: "HECHO VIAL ARROLLAMIENTO POR VEHÍCULO", group: "vehiculo" },

      { id: "hv_moto_moto", emoji: "🏍", statLabel: "MOTO CON MOTO", eventName: "HECHO VIAL MOTO CON MOTO", group: "moto" },
      { id: "hv_moto_veh", emoji: "🏍", statLabel: "MOTO CON VEHÍCULO", eventName: "HECHO VIAL MOTO CON VEHÍCULO", group: "moto" },
      { id: "hv_moto_obj", emoji: "🏍", statLabel: "MOTO CON OBJETO FIJO", eventName: "HECHO VIAL MOTO CON OBJETO FIJO", group: "moto" },
      { id: "hv_moto_caida", emoji: "🏍", statLabel: "CAIDA DE MOTO", eventName: "HECHO VIAL CAIDA DE MOTO", group: "moto" },
      { id: "hv_moto_derrape", emoji: "🏍", statLabel: "DERRAPE DE MOTO", eventName: "HECHO VIAL DERRAPE DE MOTO", group: "moto", countsAs: "hv_moto_caida" },
      { id: "hv_moto_arr", emoji: "🏍", statLabel: "ARROLLAMIENTO POR MOTO", eventName: "HECHO VIAL ARROLLAMIENTO POR MOTO", group: "moto" },
      { id: "hv_moto_bici", emoji: "🏍", statLabel: "MOTO CON BICICLETA", eventName: "HECHO VIAL MOTO CON BICICLETA", group: "moto" },
      { id: "hv_moto_sem", emoji: "🏍", statLabel: "MOTO CON SEMOVIENTE (ESPECIFICAR)", eventName: "HECHO VIAL MOTO CON SEMOVIENTE", group: "moto", requiresSpecify: true },
      { id: "hv_moto_sal", emoji: "🏍", statLabel: "MOTO QUE SALE DE LA VIA", eventName: "HECHO VIAL MOTO QUE SALE DE LA VIA", group: "moto" },

      { id: "hv_bici_veh", emoji: "🚲", statLabel: "BICICLETA CON VEHÍCULO", eventName: "HECHO VIAL BICICLETA CON VEHÍCULO", group: "bicicleta" },
      { id: "hv_bici_bici", emoji: "🚲", statLabel: "BICICLETA CON BICICLETA", eventName: "HECHO VIAL BICICLETA CON BICICLETA", group: "bicicleta" },
      { id: "hv_bici_moto", emoji: "🚲", statLabel: "BICICLETA CON MOTO", eventName: "HECHO VIAL BICICLETA CON MOTO", group: "bicicleta" },
      { id: "hv_bici_obj", emoji: "🚲", statLabel: "BICICLETA CON OBJETO FIJO", eventName: "HECHO VIAL BICICLETA CON OBJETO FIJO", group: "bicicleta" },
      { id: "hv_bici_caida", emoji: "🚲", statLabel: "CAIDA DE BICICLETA", eventName: "HECHO VIAL CAIDA DE BICICLETA", group: "bicicleta" }
    ]
  },
  {
    id: "medico_asistencial",
    title: "🚑SISTEMA INTEGRADO MEDICO ASISTENCIAL🚑",
    shortName: "SISTEMA INTEGRADO MÉDICO ASISTENCIAL",
    items: [
      { id: "med_moto", emoji: "🏍", statLabel: "INTERVENCIÓN DE MOTOS DE SERVICIOS MÉDICOS", eventName: "INTERVENCIÓN DE MOTOS DE SERVICIOS MÉDICOS", group: "medico" },
      { id: "med_emergencia", emoji: "🚨", statLabel: "EMERGENCIAS MEDICAS", eventName: "EMERGENCIA MEDICA", group: "medico" },
      { id: "med_traslado", emoji: "🚨", statLabel: "TRASLADOS", eventName: "TRASLADO", group: "medico", isTransfer: true },
      { id: "med_at_local", emoji: "🚨", statLabel: "ATENCIÓNES LOCALES", eventName: "ATENCIÓN LOCAL", group: "medico", isLocalCare: true },
      { id: "med_pov", emoji: "⛑", statLabel: "PREVENCIÓNES (POV)", eventName: "PREVENCIÓN (POV)", group: "medico" },
      { id: "med_enfermeria", emoji: "⛑", statLabel: "ATENCIONES ENFERMERIA", eventName: "ATENCIÓN ENFERMERIA", group: "medico", isNursing: true },
      { id: "med_trauma", emoji: "⛑", statLabel: "LESIONADO POR TRAUMATISMO", eventName: "LESIONADO POR TRAUMATISMO", group: "medico" },
      { id: "med_arma_fuego", emoji: "🚨", statLabel: "HERIDOS POR ARMA DE FUEGO", eventName: "HERIDO POR ARMA DE FUEGO", group: "medico" },
      { id: "med_arma_blanca", emoji: "🚨", statLabel: "HERIDOS POR ARMA BLANCA", eventName: "HERIDO POR ARMA BLANCA", group: "medico" },
      { id: "med_falsa_alarma", emoji: "⛑", statLabel: "FALSA ALARMA", eventName: "FALSA ALARMA", group: "medico", isNonProcedure: true },
      { id: "med_no_acepto", emoji: "⛑", statLabel: "NO ACEPTO EL SERVICIO", eventName: "NO ACEPTO EL SERVICIO", group: "medico", isNonProcedure: true },
      { id: "med_no_concretado", emoji: "⛑", statLabel: "NO CONCRETADO", eventName: "NO CONCRETADO", group: "medico", isNonProcedure: true },
      { id: "med_fallece_antes", emoji: "⛑", statLabel: "FALLECE ANTES DE LLEGAR LA UNIDAD", eventName: "FALLECE ANTES DE LLEGAR LA UNIDAD", group: "medico" },
      { id: "med_fallece_despues", emoji: "⛑", statLabel: "FALLECE DESPUES DE LLEGAR LA UNIDAD", eventName: "FALLECE DESPUES DE LLEGAR LA UNIDAD", group: "medico" }
    ]
  },
  {
    id: "operaciones",
    title: "🚒 OPERACIONES Y COMUNICACIONES☎️",
    shortName: "OPERACIONES Y COMUNICACIONES",
    items: [
      { id: "op_rescate", emoji: "🚒", statLabel: "INTERVENCION RESCATE", eventName: "INTERVENCION RESCATE", group: "operaciones" },
      { id: "op_moto", emoji: "🏍", statLabel: "INTERVENCIÓN MOTO DE OPERACIONES", eventName: "INTERVENCIÓN MOTO DE OPERACIONES", group: "operaciones" },
      { id: "op_insp_arbol", emoji: "🌲", statLabel: "INSPECCIÓN POR PODA Y TALA DE ÁRBOL", eventName: "INSPECCIÓN POR PODA Y TALA DE ÁRBOL", group: "operaciones" },
      { id: "op_poda_arbol", emoji: "🌲", statLabel: "PODA Y TALA DE ÁRBOL", eventName: "PODA Y TALA DE ÁRBOL", group: "operaciones" },
      { id: "op_inc_estructura", emoji: "🏚️", statLabel: "INCENDIO DE ESTRUCTURA", eventName: "INCENDIO DE ESTRUCTURA", group: "operaciones" },
      { id: "op_inc_vehiculo", emoji: "🚗", statLabel: "INCENDIO DE VEHÍCULO", eventName: "INCENDIO DE VEHÍCULO", group: "operaciones" },
      { id: "op_inc_vegetacion", emoji: "🌾", statLabel: "INCENDIO DE VEGETACIÓN", eventName: "INCENDIO DE VEGETACIÓN", group: "operaciones", hasHectares: true },
      { id: "op_inc_desechos", emoji: "🥫", statLabel: "INCENDIO DE DESECHOS SOLIDOS", eventName: "INCENDIO DE DESECHOS SOLIDOS", group: "operaciones" },
      { id: "op_insp_vivienda", emoji: "🏠", statLabel: "INSPECCIÓN DE VIVIENDA", eventName: "INSPECCIÓN DE VIVIENDA", group: "operaciones" },
      { id: "op_fauna", emoji: "🦅", statLabel: "RESCATE DE FAUNA", eventName: "RESCATE DE FAUNA", group: "operaciones" },
      { id: "op_insp_heminopteros", emoji: "🐝", statLabel: "INSPECCIÓN DE HEMINOPTEROS", eventName: "INSPECCIÓN DE HEMINOPTEROS", group: "operaciones" },
      { id: "op_reub_heminopteros", emoji: "🐝", statLabel: "REUBICACIÓN DE HEMINOPTEROS", eventName: "REUBICACIÓN DE HEMINOPTEROS", group: "operaciones" },
      { id: "op_cuerpos_agua", emoji: "💦", statLabel: "INSPECCIÓN CUERPOS DE AGUA", eventName: "INSPECCIÓN CUERPOS DE AGUA", group: "operaciones" }
    ]
  },
  {
    id: "direcciones_municipales",
    title: "⛑ ACTUACIÓN DIRECCIÓNES MUNICIPALES ⛑",
    shortName: "ACTUACIÓN DIRECCIONES MUNICIPALES",
    items: [
      { id: "dir_municipales", emoji: "⛑", statLabel: "DIRECCIONES MUNICIPALES", eventName: "ACTUACIÓN DIRECCIONES MUNICIPALES", group: "direcciones" }
    ]
  },
  {
    id: "gestion_riesgos",
    title: "🔎GESTION DE RIESGOS DESARROLLO🔎",
    shortName: "GESTIÓN DE RIESGOS Y DESARROLLO",
    items: [
      { id: "gr_infraestructura", emoji: "🔎", statLabel: "INSPECCIÓN A INFRAESTRUCTURA", eventName: "INSPECCIÓN A INFRAESTRUCTURA", group: "riesgos" },
      { id: "gr_eventos", emoji: "🔎", statLabel: "INSPECCIÓNES A EVENTOS", eventName: "INSPECCIÓN A EVENTOS", group: "riesgos" }
    ]
  },
  {
    id: "educacion",
    title: "📖 DEPARTAMENTO DE EDUCACIÓN📖",
    shortName: "DEPARTAMENTO DE EDUCACIÓN",
    items: [
      { id: "edu_cursos", emoji: "📖", statLabel: "CURSOS", eventName: "CURSO", group: "educacion" },
      { id: "edu_charlas", emoji: "📖", statLabel: "CHARLAS", eventName: "CHARLA", group: "educacion" },
      { id: "edu_talleres", emoji: "📖", statLabel: "TALLERES", eventName: "TALLER", group: "educacion" },
      { id: "edu_simulacros", emoji: "📖", statLabel: "SIMULACROS", eventName: "SIMULACRO", group: "educacion" }
    ]
  },
  {
    id: "administrativos",
    title: "💼 PROCEDIMIENTOS ADMINISTRATIVOS",
    shortName: "PROCEDIMIENTOS ADMINISTRATIVOS",
    items: [
      { id: "admin_proc", emoji: "💼", statLabel: "PROCEDIMIENTOS ADMINISTRATIVOS", eventName: "PROCEDIMIENTO ADMINISTRATIVO", group: "administrativo" }
    ]
  }
];

window.TACHIRA_PARROQUIAS_POR_MUNICIPIO = {
  "ANDRES BELLO": ["CORDERO"],
  "ANTONIO ROMULO COSTA": ["LAS MESAS"],
  "AYACUCHO": ["SAN JUAN DE COLON", "RIVAS BERTI", "SAN PEDRO DEL RIO"],
  "BOLIVAR": ["SAN ANTONIO DEL TACHIRA", "PALOTAL", "JUAN VICENTE GOMEZ", "ISAIAS MEDINA ANGARITA"],
  "CARDENAS": ["TARIBA", "AMENODORO RANGEL LAMUS", "LA FLORIDA"],
  "CORDOBA": ["SANTA ANA"],
  "FERNANDEZ FEO": ["SAN RAFAEL DEL PINAL", "ALBERTO ADRIANI", "SANTO DOMINGO"],
  "FRANCISCO DE MIRANDA": ["SAN JOSE DE BOLIVAR"],
  "GARCIA DE HEVIA": ["LA FRIA", "BOCA DE GRITA", "JOSE ANTONIO PAEZ"],
  "GUASIMOS": ["PALMIRA"],
  "INDEPENDENCIA": ["CAPACHO NUEVO", "JUAN GERMAN ROSCIO", "ROMAN CARDENAS"],
  "JAUREGUI": ["LA GRITA", "EMILIO CONSTANTINO GUERRERO", "MONSEÑOR MIGUEL ANTONIO SALAS"],
  "JOSE MARIA VARGAS": ["EL COBRE"],
  "JUNIN": ["RUBIO", "BRAMON", "LA PETROLEA", "QUINIMARI"],
  "LIBERTAD": ["CAPACHO VIEJO", "CIPRIANO CASTRO", "MANUEL FELIPE RUGELES"],
  "LIBERTADOR": ["ABEJALES", "DON EMETERIO OCHOA", "DORADAS", "SAN JOAQUIN DE NAVAY"],
  "LOBATERA": ["LOBATERA", "CONSTITUCION"],
  "MICHELENA": ["MICHELENA"],
  "PANAMERICANO": ["COLONCITO", "LA PALMITA"],
  "PEDRO MARIA URENA": ["UREÑA", "NUEVA ARCADIA"],
  "RAFAEL URDANETA": ["DELICIAS"],
  "SAMUEL DARIO MALDONADO": ["LA TENDIDA", "BOCONO", "HERNANDEZ"],
  "SAN CRISTOBAL": ["LA CONCORDIA", "PEDRO MARIA MORANTES", "SAN JUAN BAUTISTA", "SAN SEBASTIAN", "DR. FRANCISCO ROMERO LOBO"],
  "SAN JUDAS TADEO": ["UMUQUENA"],
  "SEBORUCO": ["SEBORUCO"],
  "SIMON RODRIGUEZ": ["SAN SIMON"],
  "SUCRE": ["QUENIQUEA", "ELEAZAR LOPEZ CONTRERAS", "SAN PABLO"],
  "TORBES": ["SAN JOSECITO"],
  "URIBANTE": ["PREGONERO", "CARDENAS", "JUAN PABLO PEÑALOZA", "POTOSI"]
};

window.TACHIRA_MUNICIPIOS = Object.keys(window.TACHIRA_PARROQUIAS_POR_MUNICIPIO);

window.MONTHS_ES = [
  "ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO",
  "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"
];
