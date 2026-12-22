// Catálogo oficial completo de categorías y procedimientos (INAPROCET / Protección Civil Táchira)

window.REPORT_CATEGORIES = [
  {
    id: "hechos_viales",
    title: "🚨 HECHOS VIALES 🚨",
    shortName: "HECHOS VIALES",
    items: [
      { id: "hv_veh_veh", emoji: "🚗", statLabel: "VEHÍCULO CON VEHÍCULO", eventName: "HECHO VIAL VEHÍCULO CON VEHÍCULO", group: "vehiculo" },
      { id: "hv_veh_obj", emoji: "🚗", statLabel: "VEHÍCULO CON OBJETO FIJO", eventName: "HECHO VIAL VEHÍCULO CON OBJETO FIJO", group: "vehiculo" },
      { id: "hv_veh_volc", emoji: "🚗", statLabel: "VOLCAMIENTO DE VEHÍCULO", eventName: "HECHO VIAL VOLCAMIENTO DE VEHÍCULO", group: "vehiculo" },
      { id: "hv_veh_sal", emoji: "🚗", statLabel: "VEHÍCULO QUE SALE DE LA VÍA", eventName: "HECHO VIAL VEHÍCULO QUE SALE DE LA VÍA", group: "vehiculo" },
      { id: "hv_veh_sem", emoji: "🚗", statLabel: "VEHICULO QUE CHOCA CON SEMOVIENTE", eventName: "HECHO VIAL VEHICULO QUE CHOCA CON SEMOVIENTE", group: "vehiculo" },
      { id: "hv_veh_caida", emoji: "🚗", statLabel: "CAIDA DE VEHÍCULO", eventName: "HECHO VIAL CAIDA DE VEHÍCULO", group: "vehiculo" },
      { id: "hv_veh_arr", emoji: "🚗", statLabel: "ARROLLAMIENTO POR VEHÍCULO", eventName: "HECHO VIAL ARROLLAMIENTO POR VEHÍCULO", group: "vehiculo" },

      { id: "hv_moto_moto", emoji: "🏍", statLabel: "MOTO CON MOTO", eventName: "HECHO VIAL MOTO CON MOTO", group: "moto" },
      { id: "hv_moto_veh", emoji: "🏍", statLabel: "MOTO CON VEHÍCULO", eventName: "HECHO VIAL MOTO CON VEHÍCULO", group: "moto" },
      { id: "hv_moto_obj", emoji: "🏍", statLabel: "MOTO CON OBJETO FIJO", eventName: "HECHO VIAL MOTO CON OBJETO FIJO", group: "moto" },
      { id: "hv_moto_caida", emoji: "🏍", statLabel: "CAÍDA DE MOTO", eventName: "HECHO VIAL CAÍDA DE MOTO", group: "moto" },
      { id: "hv_moto_derrape", emoji: "🏍", statLabel: "DERRAPE DE MOTO", eventName: "HECHO VIAL DERRAPE DE MOTO", group: "moto", countsAs: "hv_moto_caida" },
      { id: "hv_moto_arr", emoji: "🏍", statLabel: "ARROLLAMIENTO POR MOTO", eventName: "HECHO VIAL ARROLLAMIENTO POR MOTO", group: "moto" },
      { id: "hv_moto_bici", emoji: "🏍", statLabel: "MOTO CON BICICLETA", eventName: "HECHO VIAL MOTO CON BICICLETA", group: "moto" },
      { id: "hv_moto_sem", emoji: "🏍", statLabel: "MOTO CON SEMOVIENTE (ESPECIFICAR)", eventName: "HECHO VIAL MOTO CON SEMOVIENTE", group: "moto", requiresSpecify: true },
      { id: "hv_moto_sal", emoji: "🏍", statLabel: "MOTO QUE SALE DE LA VIA", eventName: "HECHO VIAL MOTO QUE SALE DE LA VIA", group: "moto" },

      { id: "hv_bici_veh", emoji: "🚲", statLabel: "BICICLETA CON VEHICULO", eventName: "HECHO VIAL BICICLETA CON VEHICULO", group: "bicicleta" },
      { id: "hv_bici_bici", emoji: "🚲", statLabel: "BICICLETA CON BICICLETA", eventName: "HECHO VIAL BICICLETA CON BICICLETA", group: "bicicleta" },
      { id: "hv_bici_moto", emoji: "🚲", statLabel: "BICICLETA CON MOTO", eventName: "HECHO VIAL BICICLETA CON MOTO", group: "bicicleta" },
      { id: "hv_bici_obj", emoji: "🚲", statLabel: "BICICLETA CON OBJETO FIJO", eventName: "HECHO VIAL BICICLETA CON OBJETO FIJO", group: "bicicleta" },
      { id: "hv_bici_caida", emoji: "🚲", statLabel: "CAÍDA DE BICICLETA", eventName: "HECHO VIAL CAÍDA DE BICICLETA", group: "bicicleta" }
    ]
  },
  {
    id: "medico_asistencial",
    title: "🚑 SISTEMA INTEGRADO MEDICO ASISTENCIAL - SIMA 🚑",
    shortName: "SISTEMA INTEGRADO MEDICO ASISTENCIAL - SIMA",
    items: [
      { id: "med_moto", emoji: "🏍", statLabel: "INTERVENCION DE MOTOS DE SERVICIOS MEDICOS", eventName: "INTERVENCION DE MOTOS DE SERVICIOS MEDICOS" },
      { id: "med_emergencia", emoji: "🚨", statLabel: "EMERGENCIAS MÉDICAS", eventName: "EMERGENCIA MÉDICA" },
      { id: "med_traslado", emoji: "🚨", statLabel: "TRASLADOS", eventName: "TRASLADO", isTransfer: true },
      { id: "med_traslado_particular", emoji: "🚗", statLabel: "TRASLADADO VEHÍCULO PARTICULAR", eventName: "TRASLADADO VEHÍCULO PARTICULAR", isNonAttendedCount: true },
      { id: "med_traslado_oficial", emoji: "🚑", statLabel: "TRASLADADO VEHÍCULO OFICIAL", eventName: "TRASLADADO VEHÍCULO OFICIAL", isNonAttendedCount: true },
      { id: "med_traslado_covid", emoji: "🚑", statLabel: "TRASLADOS PROTOCOLO COVID-19", eventName: "TRASLADO PROTOCOLO COVID-19", isTransferCovid: true },
      { id: "med_traslado_muestras", emoji: "🧪", statLabel: "TRASLADOS DE MUESTRAS DE EXUDADO FARINGE", eventName: "TRASLADO DE MUESTRAS DE EXUDADO FARINGE", isSampleTransfer: true },
      { id: "med_traslado_covid_otros", emoji: "🚑", statLabel: "TRASLADOS PROTOCOLO COVID-19 POR OTROS ORGANISMOS", eventName: "TRASLADO PROTOCOLO COVID-19 POR OTROS ORGANISMOS", isTransferCovidOtros: true },
      { id: "med_at_local", emoji: "🚨", statLabel: "ATENCIONES LOCALES", eventName: "ATENCIÓN LOCAL", isLocalCare: true },
      { id: "med_at_local_hv", emoji: "🚨", statLabel: "ATENCIONES LOCALES EN HECHO VIAL", eventName: "ATENCIÓN LOCAL EN HECHO VIAL", isLocalCareHV: true },
      { id: "med_at_local_covid", emoji: "🏥", statLabel: "ATENCIONES LOCALES COVID-19", eventName: "ATENCIÓN LOCAL COVID-19", isLocalCareCovid: true },
      { id: "med_fallecido_covid", emoji: "⛑", statLabel: "FALLECIDO EN PROCEDIMIENTO CON PROTOCOLO COVID-19", eventName: "FALLECIDO EN PROCEDIMIENTO CON PROTOCOLO COVID-19", isNonAttendedCount: true },
      { id: "med_pov", emoji: "⛑", statLabel: "PREVENCIONES (POV)", eventName: "PREVENCIÓN (POV)" },
      { id: "med_enfermeria", emoji: "⛑", statLabel: "ATENCIONES ENFERMERIA", eventName: "ATENCIÓN ENFERMERIA", isNursing: true },
      { id: "med_trauma", emoji: "⛑", statLabel: "LESIONADO POR TRAUMATISMO", eventName: "LESIONADO POR TRAUMATISMO" },
      { id: "med_fal_trauma", emoji: "⛑", statLabel: "FALLECIDO POR TRAUMATISMO", eventName: "FALLECIDO POR TRAUMATISMO", isNonAttendedCount: true },
      { id: "med_quemaduras", emoji: "🔥", statLabel: "LESIONADO POR QUEMADURAS", eventName: "LESIONADO POR QUEMADURAS" },
      { id: "med_fal_quemaduras", emoji: "🔥", statLabel: "FALLECIDO POR QUEMADURAS", eventName: "FALLECIDO POR QUEMADURAS", isNonAttendedCount: true },
      { id: "med_arma_fuego", emoji: "🚨", statLabel: "HERIDO POR ARMA DE FUEGO", eventName: "HERIDO POR ARMA DE FUEGO" },
      { id: "med_fal_arma_fuego", emoji: "🚨", statLabel: "FALLECIDO POR ARMA DE FUEGO", eventName: "FALLECIDO POR ARMA DE FUEGO", isNonAttendedCount: true },
      { id: "med_arma_blanca", emoji: "🚨", statLabel: "HERIDO POR ARMA BLANCA", eventName: "HERIDO POR ARMA BLANCA" },
      { id: "med_fal_arma_blanca", emoji: "🚨", statLabel: "FALLECIDO POR ARMA BLANCA", eventName: "FALLECIDO POR ARMA BLANCA", isNonAttendedCount: true },
      { id: "med_falsa_alarma", emoji: "⛑", statLabel: "FALSA ALARMA", eventName: "FALSA ALARMA", isNonProcedure: true },
      { id: "med_no_acepto", emoji: "⛑", statLabel: "NO ACEPTO EL SERVICIO", eventName: "NO ACEPTO EL SERVICIO", isNonProcedure: true },
      { id: "med_fallece_despues", emoji: "⛑", statLabel: "FALLECE DESPUES DE LLEGAR LA UNIDAD", eventName: "FALLECE DESPUES DE LLEGAR LA UNIDAD", isNonAttendedCount: true },
      { id: "med_fallece_antes", emoji: "⛑", statLabel: "FALLECE ANTES DE LLEGAR LA UNIDAD", eventName: "FALLECE ANTES DE LLEGAR LA UNIDAD", isNonAttendedCount: true },
      { id: "med_no_concretado", emoji: "⛑", statLabel: "NO CONCRETADO", eventName: "NO CONCRETADO", isNonProcedure: true },
      { id: "med_intento_suicidio", emoji: "⛑", statLabel: "INTENTO SUICIDIO", eventName: "INTENTO SUICIDIO" }
    ]
  },
  {
    id: "operaciones",
    title: "🚒 OPERACIONES Y COMUNICACIONES ☎️",
    shortName: "OPERACIONES Y COMUNICACIONES",
    items: [
      { id: "op_rescate", emoji: "🚒", statLabel: "INTERVENCIÓN RESCATE", eventName: "INTERVENCIÓN RESCATE" },
      { id: "op_moto", emoji: "🏍", statLabel: "INTERVENCION DE MOTOS DE OPERACIONES", eventName: "INTERVENCION DE MOTOS DE OPERACIONES" },
      { id: "op_insp_arbol", emoji: "🌲", statLabel: "INSPECCIÓN POR PODA Y TALA DE ÁRBOL", eventName: "INSPECCIÓN POR PODA Y TALA DE ÁRBOL" },
      { id: "op_poda_arbol", emoji: "🌲", statLabel: "PODA Y TALA DE ÁRBOL", eventName: "PODA Y TALA DE ÁRBOL" },
      { id: "op_inc_estructura", emoji: "🏚️", statLabel: "INCENDIOS DE ESTRUCTURA", eventName: "INCENDIO DE ESTRUCTURA" },
      { id: "op_inc_vehiculo", emoji: "🚗", statLabel: "INCENDIOS DE VEHÍCULO", eventName: "INCENDIO DE VEHÍCULO" },
      { id: "op_inc_vegetacion", emoji: "🌾", statLabel: "INCENDIO DE VEGETACIÓN", eventName: "INCENDIO DE VEGETACIÓN", hasHectares: true },
      { id: "op_inc_desechos", emoji: "🥫", statLabel: "INCENDIO DESECHOS SOLIDOS", eventName: "INCENDIO DESECHOS SOLIDOS" },
      { id: "op_insp_vivienda", emoji: "🏠", statLabel: "INSPECCIÓN DE VIVIENDA", eventName: "INSPECCIÓN DE VIVIENDA" },
      { id: "op_fauna", emoji: "🦅", statLabel: "RESCATE DE FAUNA", eventName: "RESCATE DE FAUNA" },
      { id: "op_desinfeccion_covid", emoji: "🧴", statLabel: "PROCEDIMIENTO DE DESINFECCIÓN COVID-19", eventName: "PROCEDIMIENTO DE DESINFECCIÓN COVID-19" },
      { id: "op_desinfeccion_otros", emoji: "🧴", statLabel: "PROCEDIMIENTO DE DESINFECCIÓN COVID-19 OTROS ORGANISMOS", eventName: "PROCEDIMIENTO DE DESINFECCIÓN COVID-19 OTROS ORGANISMOS" },
      { id: "op_nrbq", emoji: "☣️", statLabel: "PROCEDIMIENTO CON AGENTE NRBQ", eventName: "PROCEDIMIENTO CON AGENTE NRBQ" },
      { id: "op_recup_cadaveres", emoji: "🚒", statLabel: "RECUPERACION DE CADAVERES", eventName: "RECUPERACION DE CADAVERES" },
      { id: "op_insp_himenopteros", emoji: "🐝", statLabel: "INSPECCION DE HIMENOPTEROS", eventName: "INSPECCION DE HIMENOPTEROS" },
      { id: "op_reub_himenopteros", emoji: "🐝", statLabel: "REUBICACIÓN DE HIMENOPTEROS", eventName: "REUBICACIÓN DE HIMENOPTEROS" },
      { id: "op_busqueda", emoji: "🔎", statLabel: "BÚSQUEDA PERSONA DESAPARECIDA", eventName: "BÚSQUEDA PERSONA DESAPARECIDA" },
      { id: "op_inmersion", emoji: "💦", statLabel: "FALLECIDO POR INMERSIÓN", eventName: "FALLECIDO POR INMERSIÓN" },
      { id: "op_cuerpos_agua", emoji: "💦", statLabel: "INSPECCIÓN DE CUERPOS DE AGUA", eventName: "INSPECCIÓN DE CUERPOS DE AGUA" },
      { id: "op_generador", emoji: "⚡", statLabel: "APOYO DE GENERADOR ELECTRICO", eventName: "APOYO DE GENERADOR ELECTRICO" },
      { id: "op_apoyo_unidad", emoji: "🚒", statLabel: "APOYO A OTRA UNIDAD", eventName: "APOYO A OTRA UNIDAD" },
      { id: "op_suministro_agua", emoji: "💧", statLabel: "APOYO SUMINISTRO DE AGUA", eventName: "APOYO SUMINISTRO DE AGUA" },
      { id: "op_mitigacion", emoji: "🛠️", statLabel: "APOYO VARIOS-MITIGACIÓN-ELIMINACIÓN", eventName: "APOYO VARIOS-MITIGACIÓN-ELIMINACIÓN" },
      { id: "op_achique", emoji: "💦", statLabel: "APOYO CON BOMBA DE ACHIQUE", eventName: "APOYO CON BOMBA DE ACHIQUE" },
      { id: "op_transp_med", emoji: "💊", statLabel: "COORDINACION Y TRANSPORTE DE MEDICAMENTOS/INSUMOS", eventName: "COORDINACION Y TRANSPORTE DE MEDICAMENTOS/INSUMOS" }
    ]
  },
  {
    id: "coordinaciones",
    title: "🤝 COORDINACIONES CON OTROS ORGANISMOS 🤝",
    shortName: "COORDINACIONES CON OTROS ORGANISMOS",
    items: [
      { id: "coord_pc_nac", emoji: "🤝", statLabel: "PROTECCIÓN CIVIL NACIONAL", eventName: "COORDINACIÓN PROTECCIÓN CIVIL NACIONAL" },
      { id: "coord_bomberos", emoji: "🤝", statLabel: "CUERPO DE BOMBEROS", eventName: "COORDINACIÓN CUERPO DE BOMBEROS" },
      { id: "coord_pnb", emoji: "🤝", statLabel: "POLICIA NACIONAL BOLIVARIANA", eventName: "COORDINACIÓN POLICIA NACIONAL BOLIVARIANA" },
      { id: "coord_pol_est", emoji: "🤝", statLabel: "POLICIA ESTADAL", eventName: "COORDINACIÓN POLICIA ESTADAL" },
      { id: "coord_pol_mun", emoji: "🤝", statLabel: "POLICIA MUNICIPAL", eventName: "COORDINACIÓN POLICIA MUNICIPAL" },
      { id: "coord_gnb", emoji: "🤝", statLabel: "GUARDIA NACIONAL BOLIVARIANA", eventName: "COORDINACIÓN GUARDIA NACIONAL BOLIVARIANA" },
      { id: "coord_min_amb", emoji: "🤝", statLabel: "MINISTERIO DEL AMBIENTE", eventName: "COORDINACIÓN MINISTERIO DEL AMBIENTE" },
      { id: "coord_bomb_for", emoji: "🤝", statLabel: "BOMBEROS FORESTALES", eventName: "COORDINACIÓN BOMBEROS FORESTALES" },
      { id: "coord_inparques", emoji: "🤝", statLabel: "INPARQUES", eventName: "COORDINACIÓN INPARQUES" },
      { id: "coord_ejercito", emoji: "🤝", statLabel: "EJERCITO BOLIVARIANO", eventName: "COORDINACIÓN EJERCITO BOLIVARIANO" },
      { id: "coord_ven911", emoji: "🤝", statLabel: "VEN-911", eventName: "COORDINACIÓN VEN-911" },
      { id: "coord_dir_mun", emoji: "🤝", statLabel: "DIRECCIONES MUNICIPALES", eventName: "COORDINACIÓN DIRECCIONES MUNICIPALES" },
      { id: "coord_hidrosuroeste", emoji: "🤝", statLabel: "HIDROSUROESTE", eventName: "COORDINACIÓN HIDROSUROESTE" },
      { id: "coord_corpoelec", emoji: "🤝", statLabel: "CORPOELEC", eventName: "COORDINACIÓN CORPOELEC" },
      { id: "coord_corposalud", emoji: "🤝", statLabel: "CORPOSALUD", eventName: "COORDINACIÓN CORPOSALUD" },
      { id: "coord_otros", emoji: "🤝", statLabel: "OTROS ORGANISMOS", eventName: "COORDINACIÓN OTROS ORGANISMOS", requiresSpecify: true }
    ]
  },
  {
    id: "gestion_riesgos",
    title: "🔎 GESTIÓN DE RIESGOS Y DESARROLLO 🔎",
    shortName: "GESTIÓN DE RIESGOS Y DESARROLLO",
    items: [
      { id: "gr_infraestructura", emoji: "🔎", statLabel: "INSPECCIONES A INFRAESTRUCTURAS (VIVIENDAS, GALPONES, EDIFICIOS, CENTRO COMERCIALES, PUENTES)", eventName: "INSPECCIÓN A INFRAESTRUCTURA", isInspection: true },
      { id: "gr_terrenos", emoji: "🔎", statLabel: "INSPECCIONES A TERRENOS", eventName: "INSPECCIÓN A TERRENOS", isInspection: true },
      { id: "gr_vertedero", emoji: "🔎", statLabel: "INSPECCION A VERTEDERO", eventName: "INSPECCIÓN A VERTEDERO", isInspection: true },
      { id: "gr_vialidad", emoji: "🔎", statLabel: "INSPECCIONES A VIALIDAD", eventName: "INSPECCIÓN A VIALIDAD", isInspection: true },
      { id: "gr_eventos", emoji: "🔎", statLabel: "INSPECCIONES A EVENTOS", eventName: "INSPECCIÓN A EVENTOS", isInspection: true },
      { id: "gr_especificar", emoji: "🔎", statLabel: "INSPECCIONES A ESPECIFICAR / AGUA, VIVIENDA, CUERPO DE AGUA", eventName: "INSPECCIÓN", isInspection: true, requiresSpecify: true },
      { id: "gr_censos", emoji: "📋", statLabel: "CENSOS REALIZADOS", eventName: "CENSO REALIZADO" },
      { id: "gr_vias_afectadas", emoji: "🛣️", statLabel: "VIAS AFECTADAS", eventName: "VIA AFECTADA" },
      { id: "gr_vias_colapsadas", emoji: "🛣️", statLabel: "VIAS COLAPSADAS", eventName: "VIA COLAPSADA" }
    ]
  },
  {
    id: "afectacion_viviendas",
    title: "🏠 AFECTACIÓN DE VIVIENDAS 🏠",
    shortName: "AFECTACIÓN DE VIVIENDAS",
    items: [
      { id: "viv_afectadas", emoji: "🏠", statLabel: "VIVIENDAS AFECTADAS", eventName: "VIVIENDAS AFECTADAS", vivKind: "afectada" },
      { id: "viv_perdida_parcial", emoji: "🏠", statLabel: "VIVIENDA EN PERDIDA PARCIAL", eventName: "VIVIENDA EN PERDIDA PARCIAL", vivKind: "parcial" },
      { id: "viv_perdida_total", emoji: "🏠", statLabel: "VIVIENDAS EN PERDIDA TOTAL", eventName: "VIVIENDAS EN PERDIDA TOTAL", vivKind: "total" },
      { id: "viv_cond_riesgo", emoji: "🏠", statLabel: "VIVIENDA EN CONDICION DE RIESGO", eventName: "VIVIENDA EN CONDICION DE RIESGO", vivKind: "riesgo" }
    ]
  },
  {
    id: "educacion",
    title: "📖 DEPARTAMENTO DE EDUCACIÓN 📖",
    shortName: "DEPARTAMENTO DE EDUCACIÓN",
    items: [
      { id: "edu_cursos", emoji: "📖", statLabel: "CURSOS", eventName: "CURSO" },
      { id: "edu_charlas", emoji: "📖", statLabel: "CHARLAS", eventName: "CHARLA" },
      { id: "edu_talleres", emoji: "📖", statLabel: "TALLERES", eventName: "TALLER" },
      { id: "edu_conferencias", emoji: "📖", statLabel: "CONFERENCIAS Y SEMINARIOS", eventName: "CONFERENCIA Y SEMINARIO" },
      { id: "edu_simulacros", emoji: "📖", statLabel: "SIMULACROS", eventName: "SIMULACRO" },
      { id: "edu_visitas", emoji: "📖", statLabel: "VISITAS", eventName: "VISITA" }
    ]
  },
  {
    id: "administrativos",
    title: "💼 PROCEDIMIENTOS OPERATIVOS PCT / ADMINISTRATIVOS 💼",
    shortName: "PROCEDIMIENTOS OPERATIVOS PCT / ADMINISTRATIVOS",
    items: [
      { id: "proc_operativos_pct", emoji: "💼", statLabel: "PROCEDIMIENTOS OPERATIVOS PCT", eventName: "PROCEDIMIENTO OPERATIVO PCT" },
      { id: "admin_proc", emoji: "💼", statLabel: "PROCEDIMIENTO ADMINISTRATIVO", eventName: "PROCEDIMIENTO ADMINISTRATIVO" }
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
