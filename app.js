(() => {
  const STORAGE_KEY = "zoedan_report_generator_v1";
  const THEME_STORAGE_KEY = "zoedan_theme_v1";
  const IDB_NAME = "zoedan_db_v1";
  const IDB_STORE = "app_state";
  const IDB_KEY = "main";

  function getTodayPeriod() {
    const now = new Date();
    // El reporte de 24 horas va desde las 04:00 HLV hasta las 04:00 HLV del día siguiente
    const shiftStart = new Date(now);
    if (now.getHours() < 4) {
      shiftStart.setDate(shiftStart.getDate() - 1);
    }
    const shiftEnd = new Date(shiftStart);
    shiftEnd.setDate(shiftEnd.getDate() + 1);

    return {
      dayFrom: String(shiftStart.getDate()).padStart(2, "0"),
      dayTo: String(shiftEnd.getDate()).padStart(2, "0"),
      month: window.MONTHS_ES[shiftStart.getMonth()],
      year: String(shiftStart.getFullYear()),
      shift: "24 HORAS"
    };
  }

  const state = {
    docTitle: "MUNICIPALES",
    period: getTodayPeriod(),
    viewMode: "all", // "all" | "tables" | "summary"
    groupByProcedure: true,
    showDocLogo: true,
    signerName: "",
    signerRole: "AUXILIAR DE OPERACIONES Y COMUNICACIONES",
    reports: [],
    drafts: [],
    editingId: null,
    editingSource: null, // "report" | "draft" | null
    currentImages: []
  };

  // DOM References
  const form = document.getElementById("report-form");
  const docTitleInput = document.getElementById("doc-title");
  const showDocLogoCheckbox = document.getElementById("show-doc-logo");
  const signerNameInput = document.getElementById("signer-name");
  const signerRoleInput = document.getElementById("signer-role");
  const signatureNamePreview = document.getElementById("signature-name-preview");
  const signatureRolePreview = document.getElementById("signature-role-preview");
  const docInstitutionalHeader = document.getElementById("doc-institutional-header");
  const docInstitutionalFooter = document.getElementById("doc-institutional-footer");
  const docNovedadesPeriod = document.getElementById("doc-novedades-period");
  const docTitlePreview = document.getElementById("doc-title-preview");
  const docTitlePreviewWrap = document.getElementById("doc-title-preview-wrap");
  const tablesContainer = document.getElementById("tables-container");
  const tableCountLabel = document.getElementById("table-count-label");
  const editingBadge = document.getElementById("editing-badge");
  const formStatus = document.getElementById("form-status");

  const summarySection = document.getElementById("summary-section");
  const tablesSection = document.getElementById("tables-section");
  const summaryOutput = document.getElementById("summary-output");
  const summaryOtiOutput = document.getElementById("summary-oti-output");
  const summarySngrOutput = document.getElementById("summary-sngr-output");
  const summaryPeriodBar = document.getElementById("summary-period-bar");

  const dayFromInput = document.getElementById("stat-day-from");
  const dayToInput = document.getElementById("stat-day-to");
  const monthInput = document.getElementById("stat-month");
  const yearInput = document.getElementById("stat-year");
  const shiftInput = document.getElementById("stat-shift");
  const groupByProcCheckbox = document.getElementById("group-by-proc");

  const tipoSelect = document.getElementById("tipo-evento-select");
  const tipoCustomWrap = document.getElementById("tipo-evento-custom-wrap");
  const tipoCustomInput = document.getElementById("tipo-evento-custom");

  const telefonoMedioSelect = document.getElementById("telefono-medio");
  const telefonoNumeroWrap = document.getElementById("telefono-numero-wrap");
  const telefonoNumeroInput = document.getElementById("telefono-numero");

  // Contextual stats inputs
  const statsVialWrap = document.getElementById("stats-vial-wrap");
  const statsMedicoWrap = document.getElementById("stats-medico-wrap");
  const statsOperacionesWrap = document.getElementById("stats-operaciones-wrap");
  const statsEducacionWrap = document.getElementById("stats-educacion-wrap");
  const statsRiesgosWrap = document.getElementById("stats-riesgos-wrap");
  const statsViviendasWrap = document.getElementById("stats-viviendas-wrap");

  const numLesionadosInput = document.getElementById("num-lesionados");
  const numFallecidosInput = document.getElementById("num-fallecidos");
  const numTceLeveInput = document.getElementById("num-tce-leve");
  const numTceModInput = document.getElementById("num-tce-mod");
  const numTceSevInput = document.getElementById("num-tce-sev");
  const numAtendidasInput = document.getElementById("num-atendidas");
  const numRescatadasInput = document.getElementById("num-rescatadas");
  const numHectareasInput = document.getElementById("num-hectareas");
  const numCapacitadasInput = document.getElementById("num-capacitadas");
  const grVivDesalojadasInput = document.getElementById("gr-viv-desalojadas");
  const grPersAtendidasInput = document.getElementById("gr-pers-atendidas");
  const grVivAfectacionesInput = document.getElementById("gr-viv-afectaciones");
  const grVivParaDesalojarInput = document.getElementById("gr-viv-para-desalojar");
  const grVivPeligroInput = document.getElementById("gr-viv-peligro");
  const vivNumInput = document.getElementById("viv-num");
  const vivFamiliasInput = document.getElementById("viv-familias");
  const vivPersonasInput = document.getElementById("viv-personas");

  const imageInput = document.getElementById("imagen-input");
  const imageDropzone = document.getElementById("image-dropzone");
  const imagePreviewMini = document.getElementById("image-preview-mini");
  const imageThumbsGrid = document.getElementById("image-thumbs-grid");
  const imageCountLabel = document.getElementById("image-count-label");
  const btnRemoveImage = document.getElementById("btn-remove-image");

  const btnSubmitTable = document.getElementById("btn-submit-table");
  const btnSaveDraft = document.getElementById("btn-save-draft");
  const btnCancelEdit = document.getElementById("btn-cancel-edit");
  const draftsList = document.getElementById("drafts-list");
  const draftsCountBadge = document.getElementById("drafts-count-badge");
  const btnClearForm = document.getElementById("btn-clear-form");
  const btnClearAll = document.getElementById("btn-clear-all");
  const btnLoadDemo = document.getElementById("btn-load-demo");
  const btnCopySummary = document.getElementById("btn-copy-summary");
  const btnCopyOti = document.getElementById("btn-copy-oti");
  const btnCopySngr = document.getElementById("btn-copy-sngr");
  const btnExportWord = document.getElementById("btn-export-word");
  const btnPrintPdf = document.getElementById("btn-print-pdf");
  const btnThemeToggle = document.getElementById("btn-theme-toggle");
  const confirmClearDialog = document.getElementById("confirm-clear-dialog");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    btnThemeToggle.setAttribute("aria-pressed", String(isDark));
    btnThemeToggle.textContent = isDark ? "Modo Claro" : "Modo Oscuro";
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        applyTheme(saved);
        return;
      }
    } catch {
      // Ignore storage error
    }
    applyTheme("light");
  }
  const ITEM_MAP = new Map();
  for (const cat of window.REPORT_CATEGORIES) {
    for (const item of cat.items) {
      ITEM_MAP.set(item.id, { ...item, categoryId: cat.id, categoryName: cat.shortName });
    }
  }

  function initCatalogAndDatalists() {
    for (const cat of window.REPORT_CATEGORIES) {
      const optgroup = document.createElement("optgroup");
      optgroup.label = cat.shortName;
      for (const item of cat.items) {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.statLabel;
        optgroup.appendChild(opt);
      }
      tipoSelect.appendChild(optgroup);
    }

    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "OTRO (ESPECIFICAR MANUALMENTE)";
    tipoSelect.appendChild(customOpt);

    const munSelect = document.getElementById("municipio");
    window.TACHIRA_MUNICIPIOS.forEach((m) => {
      const o = document.createElement("option");
      o.value = m;
      o.textContent = m;
      munSelect.appendChild(o);
    });
  }

  function updateParroquiasByMunicipio(municipio, selectedParroquia = "") {
    const parSelect = document.getElementById("parroquia");
    const list = window.TACHIRA_PARROQUIAS_POR_MUNICIPIO[up(municipio)] || [];
    parSelect.innerHTML = "";

    if (list.length === 0) {
      parSelect.disabled = true;
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "-- Selecciona primero un municipio --";
      parSelect.appendChild(opt);
      return;
    }

    parSelect.disabled = false;
    if (list.length > 1) {
      const def = document.createElement("option");
      def.value = "";
      def.textContent = "-- Selecciona una parroquia --";
      parSelect.appendChild(def);
    }

    list.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      parSelect.appendChild(opt);
    });

    if (selectedParroquia && list.includes(up(selectedParroquia))) {
      parSelect.value = up(selectedParroquia);
    } else if (list.length === 1) {
      parSelect.value = list[0];
    }
  }

  function up(str) {
    return String(str || "").trim().toUpperCase();
  }

  function pad2(n) {
    const num = Math.max(0, Math.round(Number(n) || 0));
    return String(num).padStart(2, "0");
  }

  function pad3(n) {
    const num = Math.max(1, Math.round(Number(n) || 1));
    return String(num).padStart(3, "0");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setTodayDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = window.MONTHS_ES[now.getMonth()];
    const year = now.getFullYear();
    document.getElementById("fecha").value = `${day} DE ${month} DE ${year}`;
    updateDraftPreview();
  }

  function setCurrentTime() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("hora").value = `${hh}:${mm}HLV`;
    updateDraftPreview();
  }

  function updateTelefonoField() {
    const isTel = telefonoMedioSelect.value === "VIA TELEFONICA";
    telefonoNumeroWrap.classList.toggle("hidden", !isTel);
    telefonoNumeroInput.required = isTel;
    if (!isTel) telefonoNumeroInput.value = "";
  }

  function getTelefonoDisplayValue() {
    const medio = telefonoMedioSelect.value;
    if (medio === "VIA TELEFONICA") {
      const num = up(telefonoNumeroInput.value);
      return num ? `VIA TELEFONICA (${num})` : "VIA TELEFONICA";
    }
    return medio;
  }

  function updateContextualStatsFields() {
    const selectedId = tipoSelect.value;
    const item = ITEM_MAP.get(selectedId);
    const catId = item ? item.categoryId : "custom";

    tipoCustomWrap.classList.toggle("hidden", !(selectedId === "custom" || item?.requiresSpecify));
    tipoCustomInput.required = selectedId === "custom" || Boolean(item?.requiresSpecify);

    statsVialWrap.classList.toggle("hidden", catId !== "hechos_viales");
    statsMedicoWrap.classList.toggle("hidden", catId !== "medico_asistencial");
    statsOperacionesWrap.classList.toggle("hidden", catId !== "operaciones");
    statsEducacionWrap.classList.toggle("hidden", catId !== "educacion");
    statsRiesgosWrap.classList.toggle("hidden", catId !== "gestion_riesgos");
    statsViviendasWrap.classList.toggle("hidden", catId !== "afectacion_viviendas");
  }

  function getSelectedEventData() {
    const selectedId = tipoSelect.value;
    const item = ITEM_MAP.get(selectedId);
    if (!selectedId) return { eventId: "", categoryId: "", label: "" };
    if (selectedId === "custom") {
      return { eventId: "custom", categoryId: "administrativos", label: up(tipoCustomInput.value) };
    }
    if (item?.requiresSpecify && up(tipoCustomInput.value)) {
      return {
        eventId: item.id,
        categoryId: item.categoryId,
        label: `${item.eventName} (${up(tipoCustomInput.value)})`
      };
    }
    return {
      eventId: item ? item.id : "",
      categoryId: item ? item.categoryId : "",
      label: item ? item.eventName : ""
    };
  }

  function buildAutoTitle() {
    const ev = getSelectedEventData();
    const mun = up(document.getElementById("municipio").value);
    const item = ITEM_MAP.get(ev.eventId);
    let suffix = "";
    if (item?.categoryId === "hechos_viales") {
      const les = Number(numLesionadosInput.value) || 0;
      if (les === 1) suffix = " 1 LESIONADO";
      else if (les > 1) suffix = ` ${les} LESIONADOS`;
      else suffix = " SIN LESIONADOS";
    }
    if (ev.label && mun) return `${ev.label} - ${mun}${suffix}`;
    return ev.label || mun;
  }

  function readFormPayload() {
    const ev = getSelectedEventData();
    const nivelInput = form.querySelector('input[name="nivel-tabla"]:checked');
    const grupoInput = form.querySelector('input[name="grupo"]:checked');
    return {
      id: state.editingId || `rep_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      nivelTabla: nivelInput ? nivelInput.value : "municipal",
      eventId: ev.eventId,
      categoryId: ev.categoryId,
      redan: up(document.getElementById("redan").value) || "LOS ANDES",
      zoedan: up(document.getElementById("zoedan").value) || "TÁCHIRA",
      fecha: up(document.getElementById("fecha").value),
      hora: up(document.getElementById("hora").value),
      estado: "TÁCHIRA",
      grupo: grupoInput ? grupoInput.value : "GRUPO D",
      municipio: up(document.getElementById("municipio").value),
      parroquia: up(document.getElementById("parroquia").value),
      direccion: up(document.getElementById("direccion").value),
      solicitante: up(document.getElementById("solicitante").value),
      telefono: getTelefonoDisplayValue(),
      tipoEvento: ev.label,
      afectaciones: up(document.getElementById("afectaciones").value),
      accionTomada: up(document.getElementById("accion-tomada").value),
      observaciones: up(document.getElementById("observaciones").value),
      comisiones: up(document.getElementById("comisiones").value),
      estatus: up(document.getElementById("estatus").value) || "CULMINADO",
      imagenes: [...state.currentImages],
      stats: {
        lesionados: Math.max(0, Number(numLesionadosInput.value) || 0),
        fallecidos: Math.max(0, Number(numFallecidosInput.value) || 0),
        tceLeve: Math.max(0, Number(numTceLeveInput.value) || 0),
        tceMod: Math.max(0, Number(numTceModInput.value) || 0),
        tceSev: Math.max(0, Number(numTceSevInput.value) || 0),
        atendidas: Math.max(0, Number(numAtendidasInput.value) || 0),
        rescatadas: Math.max(0, Number(numRescatadasInput.value) || 0),
        hectareas: Math.max(0, Number(numHectareasInput.value) || 0),
        capacitadas: Math.max(0, Number(numCapacitadasInput.value) || 0),
        grVivDesalojadas: Math.max(0, Number(grVivDesalojadasInput.value) || 0),
        grPersAtendidas: Math.max(0, Number(grPersAtendidasInput.value) || 0),
        grVivAfectaciones: Math.max(0, Number(grVivAfectacionesInput.value) || 0),
        grVivParaDesalojar: Math.max(0, Number(grVivParaDesalojarInput.value) || 0),
        grVivPeligro: Math.max(0, Number(grVivPeligroInput.value) || 0),
        vivNum: Math.max(0, Number(vivNumInput.value) || 0),
        vivFamilias: Math.max(0, Number(vivFamiliasInput.value) || 0),
        vivPersonas: Math.max(0, Number(vivPersonasInput.value) || 0)
      }
    };
  }

  // Automatic statistics calculation across all added reports
  const LEGACY_EVENT_ID_MAP = {
    dir_municipales: "coord_dir_mun",
    op_insp_heminopteros: "op_insp_himenopteros",
    op_reub_heminopteros: "op_reub_himenopteros"
  };

  function resolveCatalogItem(rep) {
    const rawId = rep.eventId;
    if (ITEM_MAP.has(rawId)) return ITEM_MAP.get(rawId);
    if (LEGACY_EVENT_ID_MAP[rawId] && ITEM_MAP.has(LEGACY_EVENT_ID_MAP[rawId])) {
      return ITEM_MAP.get(LEGACY_EVENT_ID_MAP[rawId]);
    }
    return null;
  }

  function computeAllStatistics(reports) {
    const counts = {};
    const addCount = (key, amount = 1) => {
      counts[key] = (counts[key] || 0) + amount;
    };

    let hvSinLesVeh = 0;
    let hvLesVeh = 0;
    let hvFalVeh = 0;
    let hvSinLesMoto = 0;
    let hvLesMoto = 0;
    let hvTceLeve = 0;
    let hvTceMod = 0;
    let hvTceSev = 0;
    let hvFalMoto = 0;
    let hvSinLesBici = 0;
    let hvLesBici = 0;
    let hvTotVeh = 0;
    let hvTotMoto = 0;
    let hvTotBici = 0;

    let medPersonasTraslados = 0;
    let medPersonasTrasladosCovid = 0;
    let medMuestrasTrasladadas = 0;
    let medPersonasTrasladosCovidOtros = 0;
    let medPersonasLocales = 0;
    let medPersonasLocalesHV = 0;
    let medPersonasLocalesCovid = 0;
    let medPersonasEnfermeria = 0;
    let medTotalPersonasAtendidas = 0;
    let medTrasladoParticular = 0;
    let medTrasladoOficial = 0;

    let opPersonasRescatadas = 0;
    let opHectareas = 0;

    let grTotalInspecciones = 0;
    let grVivDesalojadas = 0;
    let grPersAtendidas = 0;
    let grVivAfectaciones = 0;
    let grVivParaDesalojar = 0;
    let grVivPeligro = 0;

    let vivAfectadas = 0;
    let vivAfectadasFam = 0;
    let vivAfectadasPers = 0;
    let vivParcial = 0;
    let vivParcialFam = 0;
    let vivParcialPers = 0;
    let vivTotal = 0;
    let vivTotalFamDam = 0;
    let vivTotalPersDam = 0;
    let vivRiesgo = 0;
    let vivRiesgoFam = 0;
    let vivRiesgoPers = 0;

    let eduTotalCapacitadas = 0;

    for (const rep of reports) {
      const item = resolveCatalogItem(rep);
      const st = rep.stats || {};
      if (!item) {
        if (rep.eventId === "custom") addCount("proc_operativos_pct", 1);
        continue;
      }

      const countKey = item.countsAs || item.id;
      addCount(countKey, 1);

      if (item.categoryId === "hechos_viales") {
        const les = Number(st.lesionados) || 0;
        const fal = Number(st.fallecidos) || 0;
        hvTceLeve += Number(st.tceLeve) || 0;
        hvTceMod += Number(st.tceMod) || 0;
        hvTceSev += Number(st.tceSev) || 0;

        if (item.group === "vehiculo") {
          hvTotVeh += 1;
          if (les === 0) hvSinLesVeh += 1;
          hvLesVeh += les;
          hvFalVeh += fal;
        } else if (item.group === "moto") {
          hvTotMoto += 1;
          if (les === 0) hvSinLesMoto += 1;
          hvLesMoto += les;
          hvFalMoto += fal;
        } else if (item.group === "bicicleta") {
          hvTotBici += 1;
          if (les === 0) hvSinLesBici += 1;
          hvLesBici += les;
        }
      } else if (item.categoryId === "medico_asistencial") {
        const aten = Number(st.atendidas) || 0;
        if (!item.isNonProcedure && !item.isNonAttendedCount && !item.isSampleTransfer) {
          medTotalPersonasAtendidas += aten;
        }
        if (item.isTransfer) medPersonasTraslados += aten;
        if (item.isTransferCovid) medPersonasTrasladosCovid += aten;
        if (item.isSampleTransfer) medMuestrasTrasladadas += aten;
        if (item.isTransferCovidOtros) medPersonasTrasladosCovidOtros += aten;
        if (item.isLocalCare) medPersonasLocales += aten;
        if (item.isLocalCareHV) medPersonasLocalesHV += aten;
        if (item.isLocalCareCovid) medPersonasLocalesCovid += aten;
        if (item.isNursing) medPersonasEnfermeria += aten;
      } else if (item.categoryId === "operaciones") {
        opPersonasRescatadas += Number(st.rescatadas) || 0;
        opHectareas += Number(st.hectareas) || 0;
      } else if (item.categoryId === "gestion_riesgos") {
        if (item.isInspection) grTotalInspecciones += 1;
        grVivDesalojadas += Number(st.grVivDesalojadas) || 0;
        grPersAtendidas += Number(st.grPersAtendidas) || 0;
        grVivAfectaciones += Number(st.grVivAfectaciones) || 0;
        grVivParaDesalojar += Number(st.grVivParaDesalojar) || 0;
        grVivPeligro += Number(st.grVivPeligro) || 0;
      } else if (item.categoryId === "afectacion_viviendas") {
        const vN = Number(st.vivNum) || 0;
        const vF = Number(st.vivFamilias) || 0;
        const vP = Number(st.vivPersonas) || 0;
        if (item.vivKind === "afectada") {
          vivAfectadas += vN;
          vivAfectadasFam += vF;
          vivAfectadasPers += vP;
        } else if (item.vivKind === "parcial") {
          vivParcial += vN;
          vivParcialFam += vF;
          vivParcialPers += vP;
        } else if (item.vivKind === "total") {
          vivTotal += vN;
          vivTotalFamDam += vF;
          vivTotalPersDam += vP;
        } else if (item.vivKind === "riesgo") {
          vivRiesgo += vN;
          vivRiesgoFam += vF;
          vivRiesgoPers += vP;
        }
      } else if (item.categoryId === "educacion") {
        eduTotalCapacitadas += Number(st.capacitadas) || 0;
      }
    }

    const hvTotSinLesionados = hvSinLesVeh + hvSinLesMoto + hvSinLesBici;
    const hvTotLesionados = hvLesVeh + hvLesMoto + hvLesBici;
    const hvTotFallecidos = hvFalVeh + hvFalMoto;
    const hvTotHechos = hvTotVeh + hvTotMoto + hvTotBici;

    const p = state.period;
    const n = (id) => Number(counts[id] || 0);
    const lines = [
      `🚧RESUMEN DE ESTADÍSTICAS DEL ${p.dayFrom} AL ${p.dayTo} DE ${p.month} DEL ${p.year} - ${p.shift}🚧`
    ];

    const appendSection = (headerLines, rows) => {
      const nonZero = rows.filter(([, val]) => Number(val) > 0);
      if (nonZero.length === 0) return;
      lines.push(...headerLines);
      nonZero.forEach(([label, val, isDecimal]) => {
        const formatted = isDecimal ? String(val) : pad2(val);
        lines.push(`${label}: ${formatted}`);
      });
    };

    appendSection(
      [
        `---------------------------------------------------`,
        `\t🚨 HECHOS VIALES 🚨`,
        `-------------------------------------------------`
      ],
      [
        ["🚗 VEHÍCULO CON VEHÍCULO", n("hv_veh_veh")],
        ["🚗 VEHÍCULO CON OBJETO FIJO", n("hv_veh_obj")],
        ["🚗 VOLCAMIENTO DE VEHÍCULO", n("hv_veh_volc")],
        ["🚗 VEHÍCULO QUE SALE DE LA VÍA", n("hv_veh_sal")],
        ["🚗 VEHICULO QUE CHOCA CON SEMOVIENTE", n("hv_veh_sem")],
        ["🚗 CAIDA DE VEHÍCULO", n("hv_veh_caida")],
        ["🚗 ARROLLAMIENTO POR VEHÍCULO", n("hv_veh_arr")],
        ["⛑ HECHOS VIALES SIN LESIONADOS VEHICULO", hvSinLesVeh],
        ["⛑ LESIONADOS EN HECHOS VIALES CON VEHÍCULO", hvLesVeh],
        ["⛑ FALLECIDOS EN HECHOS VIALES CON VEHÍCULO", hvFalVeh],
        ["🏍 MOTO CON MOTO", n("hv_moto_moto")],
        ["🏍 MOTO CON VEHÍCULO", n("hv_moto_veh")],
        ["🏍 MOTO CON OBJETO FIJO", n("hv_moto_obj")],
        ["🏍 CAÍDA DE MOTO", n("hv_moto_caida")],
        ["🏍 ARROLLAMIENTO POR MOTO", n("hv_moto_arr")],
        ["🏍 MOTO CON BICICLETA", n("hv_moto_bici")],
        ["🏍 MOTO CON SEMOVIENTE (ESPECIFICAR)", n("hv_moto_sem")],
        ["🏍 MOTO QUE SALE DE LA VIA", n("hv_moto_sal")],
        ["🏍 HECHOS VIALES SIN LESIONADOS MOTO", hvSinLesMoto],
        ["🏍 LESIONADOS EN HECHOS VIALES CON MOTO", hvLesMoto],
        ["🏍 TRAUMATISMO CRANEO ENCEFALICO LEVE", hvTceLeve],
        ["🏍 TRAUMATISMO CRANEO ENCEFALICO MODERADO", hvTceMod],
        ["🏍 TRAUMATISMO CRANEO ENCEFALICO SEVERO", hvTceSev],
        ["🏍 FALLECIDOS EN HECHOS VIALES CON MOTO", hvFalMoto],
        ["🚲 BICICLETA CON VEHICULO", n("hv_bici_veh")],
        ["🚲 BICICLETA CON BICICLETA", n("hv_bici_bici")],
        ["🚲 BICICLETA CON MOTO", n("hv_bici_moto")],
        ["🚲 BICICLETA CON OBJETO FIJO", n("hv_bici_obj")],
        ["🚲 CAÍDA DE BICICLETA", n("hv_bici_caida")],
        ["🚑 HECHOS VIALES SIN LESIONADOS BICICLETA", hvSinLesBici],
        ["🚑 LESIONADOS EN HECHOS VIALES CON BICICLETA", hvLesBici],
        ["🚑 TOTAL DE LESIONADOS POR HECHOS VIALES", hvTotLesionados],
        ["🚨 TOTAL DE FALLECIDOS POR HECHOS VIALES", hvTotFallecidos],
        ["🚗 TOTAL DE HECHOS VIALES CON VEHÍCULO", hvTotVeh],
        ["⛑ TOTALES HECHOS VIALES SIN LESIONADOS", hvTotSinLesionados],
        ["🚲 TOTAL HECHOS VIALES CON BICICLETA", hvTotBici],
        ["🏍 TOTAL DE HECHOS VIALES CON MOTO", hvTotMoto],
        ["🚨 TOTAL HECHOS VIALES", hvTotHechos]
      ]
    );

    appendSection(
      [
        `--------------------------------------------------`,
        `🚑 SISTEMA INTEGRADO MEDICO ASISTENCIAL - SIMA 🚑`,
        `--------------------------------------------------`
      ],
      [
        ["🏍 INTERVENCION DE MOTOS DE SERVICIOS MEDICOS", n("med_moto")],
        ["🚨 EMERGENCIAS MÉDICAS", n("med_emergencia")],
        ["🚨 TRASLADOS", n("med_traslado")],
        ["🚑 PERSONAS TRASLADOS", medPersonasTraslados],
        ["🚑 TRASLADOS PROTOCOLO COVID-19", n("med_traslado_covid")],
        ["🚑 PERSONAS TRASLADOS PROTOCOLO COVID-19", medPersonasTrasladosCovid],
        ["🧪 TRASLADOS DE MUESTRAS DE EXUDADO FARINGE", n("med_traslado_muestras")],
        ["🧪 MUESTRAS DE EXUDADO FARINGE TRASLADADAS", medMuestrasTrasladadas],
        ["🚑 TRASLADOS PROTOCOLO COVID-19 POR OTROS ORGANISMOS", n("med_traslado_covid_otros")],
        ["🚑 PERSONAS TRASLADOS PROTOCOLO COVID-19 POR OTROS ORGANISMOS", medPersonasTrasladosCovidOtros],
        ["🚨 ATENCIONES LOCALES", n("med_at_local")],
        ["⛑ PERSONAS ATENCIONES LOCALES", medPersonasLocales],
        ["⛑ PERSONAS ATENCIONES LOCALES EN HECHO VIAL", medPersonasLocalesHV],
        ["🏥 ATENCIONES LOCALES COVID-19", n("med_at_local_covid")],
        ["🏥 PERSONAS ATENCIONES LOCALES COVID-19", medPersonasLocalesCovid],
        ["⛑ FALLECIDO EN PROCEDIMIENTO CON PROTOCOLO COVID-19", n("med_fallecido_covid")],
        ["⛑ PREVENCIONES (POV)", n("med_pov")],
        ["⛑ ATENCIONES ENFERMERIA", n("med_enfermeria")],
        ["⛑ PERSONAS ATENCIONES ENFERMERIA", medPersonasEnfermeria],
        ["⛑ LESIONADO POR TRAUMATISMO", n("med_trauma")],
        ["⛑ FALLECIDO POR TRAUMATISMO", n("med_fal_trauma")],
        ["🔥 LESIONADO POR QUEMADURAS", n("med_quemaduras")],
        ["🔥 FALLECIDO POR QUEMADURAS", n("med_fal_quemaduras")],
        ["🚨 HERIDO POR ARMA DE FUEGO", n("med_arma_fuego")],
        ["🚨 FALLECIDO POR ARMA DE FUEGO", n("med_fal_arma_fuego")],
        ["🚨 HERIDO POR ARMA BLANCA", n("med_arma_blanca")],
        ["🚨 FALLECIDO POR ARMA BLANCA", n("med_fal_arma_blanca")],
        ["👬 TOTAL DE PERSONAS ATENDIDAS", medTotalPersonasAtendidas],
        ["🚗 TRASLADADO VEHÍCULO PARTICULAR", n("med_traslado_particular") + medTrasladoParticular],
        ["🚑 TRASLADADO VEHÍCULO OFICIAL", n("med_traslado_oficial") + medTrasladoOficial],
        ["⛑ FALSA ALARMA", n("med_falsa_alarma")],
        ["⛑ NO ACEPTO EL SERVICIO", n("med_no_acepto")],
        ["⛑ FALLECE DESPUES DE LLEGAR LA UNIDAD", n("med_fallece_despues")],
        ["⛑ FALLECE ANTES DE LLEGAR LA UNIDAD", n("med_fallece_antes")],
        ["⛑ NO CONCRETADO", n("med_no_concretado")],
        ["⛑ INTENTO SUICIDIO", n("med_intento_suicidio")]
      ]
    );

    appendSection(
      [
        `---------------------------------------------------`,
        `🚒 OPERACIONES Y COMUNICACIONES ☎️`,
        `---------------------------------------------------`
      ],
      [
        ["🚒 INTERVENCIÓN RESCATE", n("op_rescate")],
        ["🏍 INTERVENCION DE MOTOS DE OPERACIONES", n("op_moto")],
        ["🌲 INSPECCIÓN POR PODA Y TALA DE ÁRBOL", n("op_insp_arbol")],
        ["🌲 PODA Y TALA DE ÁRBOL", n("op_poda_arbol")],
        ["🏚️ INCENDIOS DE ESTRUCTURA", n("op_inc_estructura")],
        ["🚗 INCENDIOS DE VEHÍCULO", n("op_inc_vehiculo")],
        ["🌾 INCENDIO DE VEGETACIÓN", n("op_inc_vegetacion")],
        ["🌾 HECTÁREAS AFECTADAS", opHectareas, true],
        ["🥫 INCENDIO DESECHOS SOLIDOS", n("op_inc_desechos")],
        ["🏠 INSPECCIÓN DE VIVIENDA", n("op_insp_vivienda")],
        ["👬 PERSONAS RESCATADAS", opPersonasRescatadas],
        ["🦅 RESCATE DE FAUNA", n("op_fauna")],
        ["🧴 PROCEDIMIENTO DE DESINFECCIÓN COVID-19", n("op_desinfeccion_covid")],
        ["🧴 PROCEDIMIENTO DE DESINFECCIÓN COVID-19 OTROS ORGANISMOS", n("op_desinfeccion_otros")],
        ["☣️ PROCEDIMIENTO CON AGENTE NRBQ", n("op_nrbq")],
        ["🚒 RECUPERACION DE CADAVERES", n("op_recup_cadaveres")],
        ["🐝 INSPECCION DE HIMENOPTEROS", n("op_insp_himenopteros")],
        ["🐝 REUBICACIÓN DE HIMENOPTEROS", n("op_reub_himenopteros")],
        ["🔎 BÚSQUEDA PERSONA DESAPARECIDA", n("op_busqueda")],
        ["💦 FALLECIDO POR INMERSIÓN", n("op_inmersion")],
        ["💦 INSPECCIÓN DE CUERPOS DE AGUA", n("op_cuerpos_agua")],
        ["⚡ APOYO DE GENERADOR ELECTRICO", n("op_generador")],
        ["🚒 APOYO A OTRA UNIDAD", n("op_apoyo_unidad")],
        ["💧 APOYO SUMINISTRO DE AGUA", n("op_suministro_agua")],
        ["🛠️ APOYO VARIOS-MITIGACIÓN-ELIMINACIÓN", n("op_mitigacion")],
        ["💦 APOYO CON BOMBA DE ACHIQUE", n("op_achique")],
        ["💊 COORDINACION Y TRANSPORTE DE MEDICAMENTOS/INSUMOS", n("op_transp_med")]
      ]
    );

    appendSection(
      [
        `---------------------------------------------------`,
        `🤝 COORDINACIONES CON OTROS ORGANISMOS 🤝`,
        `---------------------------------------------------`
      ],
      [
        ["🤝 PROTECCIÓN CIVIL NACIONAL", n("coord_pc_nac")],
        ["🤝 CUERPO DE BOMBEROS", n("coord_bomberos")],
        ["🤝 POLICIA NACIONAL BOLIVARIANA", n("coord_pnb")],
        ["🤝 POLICIA ESTADAL", n("coord_pol_est")],
        ["🤝 POLICIA MUNICIPAL", n("coord_pol_mun")],
        ["🤝 GUARDIA NACIONAL BOLIVARIANA", n("coord_gnb")],
        ["🤝 MINISTERIO DEL AMBIENTE", n("coord_min_amb")],
        ["🤝 BOMBEROS FORESTALES", n("coord_bomb_for")],
        ["🤝 INPARQUES", n("coord_inparques")],
        ["🤝 EJERCITO BOLIVARIANO", n("coord_ejercito")],
        ["🤝 VEN-911", n("coord_ven911")],
        ["🤝 DIRECCIONES MUNICIPALES", n("coord_dir_mun")],
        ["🤝 HIDROSUROESTE", n("coord_hidrosuroeste")],
        ["🤝 CORPOELEC", n("coord_corpoelec")],
        ["🤝 CORPOSALUD", n("coord_corposalud")],
        ["🤝 OTROS ORGANISMOS", n("coord_otros")]
      ]
    );

    appendSection(
      [
        `---------------------------------------------------`,
        `🔎 GESTIÓN DE RIESGOS Y DESARROLLO 🔎`,
        `---------------------------------------------------`
      ],
      [
        ["🔎 INSPECCIONES A INFRAESTRUCTURAS", n("gr_infraestructura")],
        ["🔎 INSPECCIONES A TERRENOS", n("gr_terrenos")],
        ["🔎 INSPECCION A VERTEDERO", n("gr_vertedero")],
        ["🔎 INSPECCIONES A VIALIDAD", n("gr_vialidad")],
        ["🔎 INSPECCIONES A EVENTOS", n("gr_eventos")],
        ["🔎 INSPECCIONES A ESPECIFICAR / AGUA, VIVIENDA, CUERPO DE AGUA", n("gr_especificar")],
        ["🔎 TOTAL INSPECCIONES", grTotalInspecciones],
        ["📋 CENSOS REALIZADOS", n("gr_censos")],
        ["🏠 VIVIENDAS DESALOJADAS", grVivDesalojadas],
        ["👬 PERSONAS ATENDIDAS (RIESGOS)", grPersAtendidas],
        ["🏠 VIVIENDAS CON AFECTACIONES", grVivAfectaciones],
        ["🏠 VIVIENDAS PARA SER DESALOJADAS", grVivParaDesalojar],
        ["🏠 VIVIENDAS EN PELIGRO POTENCIAL", grVivPeligro],
        ["🛣️ VIAS AFECTADAS", n("gr_vias_afectadas")],
        ["🛣️ VIAS COLAPSADAS", n("gr_vias_colapsadas")]
      ]
    );

    appendSection(
      [
        `---------------------------------------------------`,
        `🏠 AFECTACIÓN DE VIVIENDAS 🏠`,
        `---------------------------------------------------`
      ],
      [
        ["🏠 VIVIENDAS AFECTADAS", vivAfectadas],
        ["👨‍👩‍👧‍👦 FAMILIAS AFECTADAS (VIVIENDA AFECTADA)", vivAfectadasFam],
        ["👬 PERSONAS AFECTADAS (VIVIENDA AFECTADA)", vivAfectadasPers],
        ["🏠 VIVIENDA EN PERDIDA PARCIAL", vivParcial],
        ["👨‍👩‍👧‍👦 FAMILIAS AFECTADAS (PERDIDA PARCIAL)", vivParcialFam],
        ["👬 PERSONAS AFECTADAS (PERDIDA PARCIAL)", vivParcialPers],
        ["🏠 VIVIENDAS EN PERDIDA TOTAL", vivTotal],
        ["👨‍👩‍👧‍👦 FAMILIAS DAMNIFICADAS", vivTotalFamDam],
        ["👬 PERSONAS DAMNIFICADAS", vivTotalPersDam],
        ["🏠 VIVIENDA EN CONDICION DE RIESGO", vivRiesgo],
        ["👨‍👩‍👧‍👦 FAMILIAS EN CONDICION DE RIESGO", vivRiesgoFam],
        ["👬 PERSONAS EN CONDICIÓN DE RIESGO", vivRiesgoPers]
      ]
    );

    appendSection(
      [
        `---------------------------------------------------`,
        `📖 DEPARTAMENTO DE EDUCACIÓN 📖`,
        `---------------------------------------------------`
      ],
      [
        ["📖 CURSOS", n("edu_cursos")],
        ["📖 CHARLAS", n("edu_charlas")],
        ["📖 TALLERES", n("edu_talleres")],
        ["📖 CONFERENCIAS Y SEMINARIOS", n("edu_conferencias")],
        ["📖 SIMULACROS", n("edu_simulacros")],
        ["📖 VISITAS", n("edu_visitas")],
        ["📖 TOTAL PERSONAS CAPACITADAS", eduTotalCapacitadas]
      ]
    );

    appendSection(
      [
        `----------------------------------------------------`,
        `💼 PROCEDIMIENTOS OPERATIVOS / ADMINISTRATIVOS 💼`,
        `----------------------------------------------------`
      ],
      [
        ["💼 PROCEDIMIENTOS OPERATIVOS PCT", n("proc_operativos_pct")],
        ["💼 PROCEDIMIENTO ADMINISTRATIVO", n("admin_proc")]
      ]
    );

    if (reports.length > 0) {
      lines.push(`----------------------------------------------------`);
      lines.push(`📄 NUMERO DE FICHAS (ACTIVIDADES DE INAPROCET): ${pad2(reports.length)}`);
    } else {
      lines.push("---------------------------------------------------");
      lines.push("Sin procedimientos registrados aún.");
    }

    // Reporte 2: JUAN CARLOS OTI PAITUVI (24 horas)
    const monthNumIdx = Math.max(0, window.MONTHS_ES.indexOf(up(p.month))) + 1;
    const mmNum = String(monthNumIdx).padStart(2, "0");
    const otiTraslados = n("med_traslado") + n("med_traslado_covid") + n("med_traslado_covid_otros");
    const otiAph =
      n("med_moto") +
      n("med_emergencia") +
      n("med_at_local") +
      n("med_at_local_hv") +
      n("med_at_local_covid") +
      n("med_enfermeria") +
      n("med_trauma") +
      n("med_quemaduras") +
      n("med_arma_fuego") +
      n("med_arma_blanca");
    const otiFallecidos =
      hvTotFallecidos +
      n("med_fallecido_covid") +
      n("med_fal_trauma") +
      n("med_fal_quemaduras") +
      n("med_fal_arma_fuego") +
      n("med_fal_arma_blanca") +
      n("med_fallece_despues") +
      n("med_fallece_antes") +
      n("op_inmersion");
    const otiLesionados =
      hvTotLesionados +
      n("med_trauma") +
      n("med_quemaduras") +
      n("med_arma_fuego") +
      n("med_arma_blanca");
    const otiInspecciones = grTotalInspecciones + n("op_insp_vivienda") + n("op_insp_arbol") + n("op_cuerpos_agua");
    const otiCapacitacion =
      n("edu_cursos") + n("edu_charlas") + n("edu_talleres") + n("edu_conferencias") + n("edu_simulacros") + n("edu_visitas");
    const otiPrevencion = n("med_pov") + n("gr_eventos");

    const otiLines = [
      `JUAN CARLOS OTI PAITUVI`,
      `REDAN LOS ANDES`,
      `ZOEDAN TÁCHIRA`,
      ``,
      `Fecha: ${p.dayFrom}/${mmNum}/${p.year} HASTA EL DIA ${p.dayTo}/${mmNum}/${p.year}`,
      `Novedades del servicio 24 horas`,
      `- Traslados: ${pad2(otiTraslados)}`,
      `- Atenciones aph: ${pad2(otiAph)}`,
      `- Accidentes de tránsito: ${pad2(hvTotHechos)}`,
      `- Lesionados: ${pad2(otiLesionados)}`,
      `- Fallecidos: ${pad2(otiFallecidos)}`,
      `- Conato de Incendio: ${pad2(n("op_inc_desechos"))}`,
      `- Fallecidos por inmersión: ${pad2(n("op_inmersion"))}`,
      `- Desaparecidos por inmersión: ${pad2(n("op_busqueda"))}`,
      `- Rescates urbanos: ${pad2(n("op_rescate"))}`,
      `- Talas: ${pad2(n("op_poda_arbol"))}`,
      `- Inspeccion de riesgos: ${pad2(otiInspecciones)}`,
      `- Capacitación: ${pad2(otiCapacitacion)}`,
      `- Guardias de Prevención: ${pad2(otiPrevencion)}`,
      `- Asistencias viales: 00`,
      `- Puesto de prevención: ${pad2(n("med_pov"))}`,
      `- Incendio de vegetación: ${pad2(n("op_inc_vegetacion"))}`,
      `- Incendio de estructuras: ${pad2(n("op_inc_estructura"))}`,
      `- Accidente aéreo: 00`,
      `- Accidente acuático: 00`,
      `- Incendios en vehículos: ${pad2(n("op_inc_vehiculo"))}`
    ];

    // Reporte 3: Sistema Nacional de Gestión del Riesgo (12 horas - corte 16:00HLV)
    const sngrLines = [
      `Sistema Nacional de Gestión del Riesgo:`,
      `ZOEDAN Táchira:`,
      `Fecha: ${p.dayFrom} de ${p.month.toLowerCase()} ${p.year} 16:00HLV`,
      `Estado: Táchira`,
      `Novedades del servicio 12 horas:`,
      `${pad2(otiTraslados)}: Traslados`,
      `${pad2(otiAph)}: APH`,
      `${pad2(otiPrevencion)} Guardias de Prevención`,
      `${pad2(n("med_pov"))}: Puestos de Prevención`,
      `${pad2(otiInspecciones)}: Inspecciones`,
      `${pad2(n("op_rescate"))}: Rescate`,
      `00: Asistencia Vial`,
      `${pad2(n("op_inc_desechos"))}: Incendio de desechos sólidos`,
      `00: Salvados De Inmersión`,
      `${pad2(n("op_inmersion"))}: Fallecidos Por Inmersión`
    ];

    return {
      main: lines.join("\n"),
      oti: otiLines.join("\n"),
      sngr: sngrLines.join("\n")
    };
  }

  function computeStatisticsText(reports) {
    return computeAllStatistics(reports).main;
  }

  function getReportImages(rep) {
    if (Array.isArray(rep.imagenes)) return rep.imagenes.filter(Boolean);
    if (rep.imagen) return [rep.imagen];
    return [];
  }

  function fitImageDimsPt(src, maxWpt, maxHpt) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const iw = img.naturalWidth || maxWpt;
        const ih = img.naturalHeight || maxHpt;
        const ratio = Math.min(maxWpt / iw, maxHpt / ih);
        resolve({
          w: Math.max(20, Math.round(iw * ratio)),
          h: Math.max(20, Math.round(ih * ratio))
        });
      };
      img.onerror = () => resolve({ w: Math.round(maxWpt), h: Math.round(maxHpt) });
      img.src = src;
    });
  }

  function buildTableHtml(rep, forWord = false, consecutiveNumber = 1, wordImageDims = null) {
    const isEstadal = rep.nivelTabla === "estadal";
    const bannerColor = isEstadal ? "#ed7d31" : "#00b0f0";
    const grupoConsecutivo = `${rep.grupo} /${pad3(consecutiveNumber)}`;
    const imgs = getReportImages(rep);

    let imgHtml = `<strong>SIN REGISTRO</strong>`;
    if (imgs.length > 0) {
      if (forWord) {
        const totalImgW = 365;
        const maxWPerImg = imgs.length === 1 ? 350 : imgs.length === 2 ? 174 : 114;
        const cells = imgs
          .map((src, idx) => {
            const dims = wordImageDims?.[idx] || { w: maxWPerImg, h: 141 };
            return `<td style="border:none; padding:2pt; text-align:center; vertical-align:middle; width:${maxWPerImg}pt;"><img src="${src}" width="${Math.round(dims.w * 1.333)}" height="${Math.round(dims.h * 1.333)}" style="width:${dims.w}pt; height:${dims.h}pt; max-height:5cm; display:block; margin:0 auto;" alt="Registro fotográfico"></td>`;
          })
          .join("");
        imgHtml = `<table width="${Math.round(totalImgW * 1.333)}" style="width:${totalImgW}pt; border-collapse:collapse; table-layout:fixed; mso-table-layout-alt:fixed; border:none; margin:0 auto;"><tr>${cells}</tr></table>`;
      } else {
        const tags = imgs
          .map((src, i) => `<img src="${src}" alt="Registro fotográfico ${i + 1}">`)
          .join("");
        imgHtml = `<div class="image-grid cols-${imgs.length}">${tags}</div>`;
      }
    }

    if (forWord) {
      // Ancho seguro para Carta y A4 (495pt total) con proporciones 24% / 33% / 21.5% / 21.5%
      const w1 = "118pt";
      const w2 = "165pt";
      const w3 = "106pt";
      const w4 = "106pt";
      const wSpan2Left = "283pt";
      const wSpan2Right = "212pt";
      const wSpan3Right = "377pt";
      const pZero = "margin:0pt; mso-para-margin-top:0pt; mso-para-margin-bottom:0pt; line-height:1.1;";
      const wp = (txt, extra = "") => `<p style="${pZero} ${extra}">${txt}</p>`;
      const tdBase = "border:1pt solid #000000; mso-border-alt:solid windowtext .5pt; padding:1.5pt 4pt; mso-padding-alt:1.5pt 4pt 1.5pt 4pt; font-family:Arial,sans-serif; font-size:8pt; line-height:1.1; vertical-align:middle; text-transform:uppercase; color:#000000;";
      return `
        <table width="660" style="width:495pt; border-collapse:collapse; table-layout:fixed; mso-table-layout-alt:fixed; margin-top:0pt; margin-bottom:0pt; page-break-inside:avoid;">
          <colgroup>
            <col style="width:${w1};">
            <col style="width:${w2};">
            <col style="width:${w3};">
            <col style="width:${w4};">
          </colgroup>
          <tr>
            <td colspan="2" width="377" style="${tdBase} width:${wSpan2Left}; background-color:${bannerColor}; font-weight:bold; text-align:center;">${wp(`REDAN: ${escapeHtml(rep.redan)}`, "text-align:center; font-weight:bold;")}</td>
            <td colspan="2" width="283" style="${tdBase} width:${wSpan2Right}; background-color:${bannerColor}; font-weight:bold; text-align:center;">${wp(`ZOEDAN: ${escapeHtml(rep.zoedan)}`, "text-align:center; font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1}; font-weight:bold;">${wp(`FECHA: ${escapeHtml(rep.fecha)}`, "font-weight:bold;")}</td>
            <td width="220" style="${tdBase} width:${w2}; font-weight:bold;">${wp(`HORA: ${escapeHtml(rep.hora)}`, "font-weight:bold;")}</td>
            <td width="141" style="${tdBase} width:${w3}; font-weight:bold;">${wp(`ESTADO: ${escapeHtml(rep.estado)}`, "font-weight:bold;")}</td>
            <td width="141" style="${tdBase} width:${w4}; font-weight:bold;">${wp(escapeHtml(grupoConsecutivo), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1}; font-weight:bold;">${wp(`MUNICIPIO: ${escapeHtml(rep.municipio)}`, "font-weight:bold;")}</td>
            <td width="220" style="${tdBase} width:${w2}; font-weight:bold;">${wp(`PARROQUIA: ${escapeHtml(rep.parroquia)}`, "font-weight:bold;")}</td>
            <td colspan="2" rowspan="2" width="283" style="${tdBase} width:${wSpan2Right}; font-weight:bold;">${wp(`DIRECCIÓN: ${escapeHtml(rep.direccion)}`, "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1}; font-weight:bold;">${wp(`SOLICITANTE: ${escapeHtml(rep.solicitante)}`, "font-weight:bold;")}</td>
            <td width="220" style="${tdBase} width:${w2}; font-weight:bold;">${wp(`TELF: ${escapeHtml(rep.telefono)}`, "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("TIPO DE EVENTO:")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold;">${wp(escapeHtml(rep.tipoEvento), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("AFECTACIONES:")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold;">${wp(escapeHtml(rep.afectaciones), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("ACCIÓN TOMADA")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold;">${wp(escapeHtml(rep.accionTomada), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("OBSERVACIONES")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold; text-align:justify;">${wp(escapeHtml(rep.observaciones), "font-weight:bold; text-align:justify;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("COMISIONES")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold;">${wp(escapeHtml(rep.comisiones), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("ESTATUS")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; font-weight:bold;">${wp(escapeHtml(rep.estatus), "font-weight:bold;")}</td>
          </tr>
          <tr>
            <td width="157" style="${tdBase} width:${w1};">${wp("IMAGEN")}</td>
            <td colspan="3" width="503" style="${tdBase} width:${wSpan3Right}; text-align:center; padding:4pt;">${imgHtml}</td>
          </tr>
        </table>
      `;
    }

    return `
      <table class="incident-table ${isEstadal ? "theme-estadal" : "theme-municipal"}">
        <colgroup>
          <col style="width: 24%;">
          <col style="width: 34%;">
          <col style="width: 21%;">
          <col style="width: 21%;">
        </colgroup>
        <tbody>
          <tr class="header-banner">
            <td colspan="2">REDAN: ${escapeHtml(rep.redan)}</td>
            <td colspan="2">ZOEDAN: ${escapeHtml(rep.zoedan)}</td>
          </tr>
          <tr>
            <td class="meta-cell">FECHA: ${escapeHtml(rep.fecha)}</td>
            <td class="meta-cell">HORA: ${escapeHtml(rep.hora)}</td>
            <td class="meta-cell">ESTADO: ${escapeHtml(rep.estado)}</td>
            <td class="meta-cell">${escapeHtml(grupoConsecutivo)}</td>
          </tr>
          <tr>
            <td class="meta-cell">MUNICIPIO: ${escapeHtml(rep.municipio)}</td>
            <td class="meta-cell">PARROQUIA: ${escapeHtml(rep.parroquia)}</td>
            <td class="address-cell" colspan="2" rowspan="2">DIRECCIÓN: ${escapeHtml(rep.direccion)}</td>
          </tr>
          <tr>
            <td class="meta-cell">SOLICITANTE: ${escapeHtml(rep.solicitante)}</td>
            <td class="meta-cell">TELF: ${escapeHtml(rep.telefono)}</td>
          </tr>
          <tr>
            <td class="label-cell">TIPO DE EVENTO:</td>
            <td class="value-cell" colspan="3">${escapeHtml(rep.tipoEvento)}</td>
          </tr>
          <tr>
            <td class="label-cell">AFECTACIONES:</td>
            <td class="value-cell" colspan="3">${escapeHtml(rep.afectaciones)}</td>
          </tr>
          <tr>
            <td class="label-cell">ACCIÓN TOMADA</td>
            <td class="value-cell" colspan="3">${escapeHtml(rep.accionTomada)}</td>
          </tr>
          <tr>
            <td class="label-cell">OBSERVACIONES</td>
            <td class="obs-cell" colspan="3">${escapeHtml(rep.observaciones)}</td>
          </tr>
          <tr>
            <td class="label-cell">COMISIONES</td>
            <td class="value-cell" colspan="3">${escapeHtml(rep.comisiones)}</td>
          </tr>
          <tr>
            <td class="label-cell">ESTATUS</td>
            <td class="value-cell" colspan="3">${escapeHtml(rep.estatus)}</td>
          </tr>
          <tr>
            <td class="label-cell">IMAGEN</td>
            <td class="image-cell" colspan="3">${imgHtml}</td>
          </tr>
        </tbody>
      </table>
    `;
  }

  function parseReportTimestamp(rep) {
    const fechaStr = up(rep.fecha);
    const horaStr = up(rep.hora);

    let hh = 0;
    let mm = 0;
    const timeMatch = horaStr.match(/(\d{1,2})\s*[:.]\s*(\d{2})/) || horaStr.match(/(\d{2})(\d{2})/);
    if (timeMatch) {
      hh = Math.min(23, Math.max(0, parseInt(timeMatch[1], 10) || 0));
      mm = Math.min(59, Math.max(0, parseInt(timeMatch[2], 10) || 0));
    }

    // Formato "10 DE AGOSTO DE 2026"
    const textDateMatch = fechaStr.match(/(\d{1,2})\s+DE\s+([A-ZÁÉÍÓÚÑ]+)\s+(?:DE|DEL)\s+(\d{4})/);
    if (textDateMatch) {
      const day = parseInt(textDateMatch[1], 10) || 1;
      const monthName = textDateMatch[2];
      const year = parseInt(textDateMatch[3], 10) || 2026;
      const monthIdx = Math.max(0, window.MONTHS_ES.indexOf(monthName));
      return Date.UTC(year, monthIdx, day, hh, mm);
    }

    // Formato "10/08/2026"
    const slashDateMatch = fechaStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (slashDateMatch) {
      const day = parseInt(slashDateMatch[1], 10) || 1;
      const monthIdx = Math.max(0, (parseInt(slashDateMatch[2], 10) || 1) - 1);
      const year = parseInt(slashDateMatch[3], 10) || 2026;
      return Date.UTC(year, monthIdx, day, hh, mm);
    }

    return hh * 60 + mm;
  }

  function getOrderedGroups(reports) {
    const sorted = reports
      .map((r, idx) => ({ rep: r, originalIndex: idx, ts: parseReportTimestamp(r) }))
      .sort((a, b) => a.ts - b.ts || a.originalIndex - b.originalIndex);

    if (!state.groupByProcedure) {
      return [{ title: null, items: sorted }];
    }

    // Agrupa por tipo de evento, ordenando cada procedimiento por su fecha y hora
    const groupsMap = new Map();
    sorted.forEach((entry) => {
      const eventKey = up(entry.rep.tipoEvento) || "SIN TIPO DE EVENTO";
      if (!groupsMap.has(eventKey)) {
        groupsMap.set(eventKey, { title: eventKey, items: [] });
      }
      groupsMap.get(eventKey).items.push(entry);
    });

    return Array.from(groupsMap.values());
  }

  function renderDraftsList() {
    draftsCountBadge.textContent = String(state.drafts.length);
    if (state.drafts.length === 0) {
      draftsList.innerHTML = `<p class="drafts-empty">No hay procedimientos en borrador.</p>`;
      return;
    }

    draftsList.innerHTML = "";
    state.drafts.forEach((d, idx) => {
      const card = document.createElement("div");
      card.className = "draft-item";
      const label = d.tipoEvento || "SIN TIPO DEFINIDO";
      const mun = d.municipio ? ` • ${d.municipio}` : "";
      const hora = d.hora ? ` • ${d.hora}` : "";
      card.innerHTML = `
        <div class="draft-item-title">Borrador #${idx + 1}: ${escapeHtml(label)}</div>
        <div class="draft-item-meta">${escapeHtml(d.estatus || "EN PROCESO")}${escapeHtml(mun)}${escapeHtml(hora)}</div>
        <div class="draft-item-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-draft-action="edit" data-id="${d.id}">Continuar / Editar</button>
          <button type="button" class="btn btn-primary btn-sm" data-draft-action="finalize" data-id="${d.id}">Culminar y Agregar</button>
          <button type="button" class="btn btn-danger-ghost btn-sm" data-draft-action="delete" data-id="${d.id}">Eliminar</button>
        </div>
      `;
      draftsList.appendChild(card);
    });
  }

  function renderDocument() {
    // Institutional logo & signature
    docInstitutionalHeader.classList.toggle("hidden", !state.showDocLogo);
    docInstitutionalFooter.classList.toggle("hidden", !state.showDocLogo);
    docNovedadesPeriod.textContent = `NOVEDADES DEL ${state.period.dayFrom} AL ${state.period.dayTo} ${state.period.month} ${state.period.year}`;
    const sName = up(state.signerName);
    signatureNamePreview.textContent = sName;
    signatureNamePreview.classList.toggle("hidden", !sName);
    signatureRolePreview.textContent = up(state.signerRole) || "AUXILIAR DE OPERACIONES Y COMUNICACIONES";

    // View mode visibility
    summarySection.classList.toggle("hidden", state.viewMode === "tables");
    tablesSection.classList.toggle("hidden", state.viewMode === "summary");
    summaryPeriodBar.classList.toggle("hidden", state.viewMode === "tables");

    // Statistics (Resumen principal + OTI + SNGR)
    const allStats = computeAllStatistics(state.reports);
    summaryOutput.textContent = allStats.main;
    summaryOtiOutput.textContent = allStats.oti;
    summarySngrOutput.textContent = allStats.sngr;

    // Document title
    const titleText = up(state.docTitle);
    docTitlePreviewWrap.classList.toggle("hidden", !titleText);
    docTitlePreview.textContent = titleText;

    const count = state.reports.length;
    tableCountLabel.textContent = `${count} ${count === 1 ? "tabla" : "tablas"}`;

    tablesContainer.innerHTML = "";

    const groups = getOrderedGroups(state.reports);
    let seqNumber = 0;

    groups.forEach((group) => {
      if (group.title && state.reports.length > 0) {
        const groupHeader = document.createElement("div");
        groupHeader.className = "category-group-header";
        groupHeader.textContent = `${group.title} (${group.items.length})`;
        tablesContainer.appendChild(groupHeader);
      }

      group.items.forEach(({ rep, originalIndex }) => {
        seqNumber += 1;
        const block = document.createElement("article");
        block.className = "report-block";
        block.innerHTML = `
          <div class="report-block-controls no-print">
            <span class="report-block-tag">Tabla #${seqNumber} (${escapeHtml(rep.hora || "SIN HORA")}) — ${escapeHtml(rep.tipoEvento || "Sin tipo")}</span>
            <div class="report-block-btns">
              <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-id="${rep.id}">Editar</button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="up" data-id="${rep.id}" ${originalIndex === 0 ? "disabled" : ""}>Subir</button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="down" data-id="${rep.id}" ${originalIndex === count - 1 ? "disabled" : ""}>Bajar</button>
              <button type="button" class="btn btn-danger-ghost btn-sm" data-action="delete" data-id="${rep.id}">Eliminar</button>
            </div>
          </div>
          ${buildTableHtml(rep, false, seqNumber)}
        `;
        tablesContainer.appendChild(block);
      });
    });

    // Live draft preview when creating a new table
    if (!state.editingId && hasAnyDraftInput()) {
      const draft = readFormPayload();
      const draftBlock = document.createElement("article");
      draftBlock.className = "report-block is-draft no-print";
      draftBlock.innerHTML = `
        <div class="report-block-controls">
          <span class="report-block-tag">Vista previa en vivo (borrador actual — pulsa "Agregar tabla al reporte" para incluirla y sumarla)</span>
        </div>
        ${buildTableHtml(draft, false, state.reports.length + 1)}
      `;
      tablesContainer.appendChild(draftBlock);
    } else if (state.reports.length === 0) {
      tablesContainer.innerHTML = `
        <div class="empty-state no-print">
          <p><strong>No hay tablas agregadas todavía.</strong></p>
          <p>Llena el formulario de la izquierda y pulsa <em>"+ Agregar tabla al reporte"</em>, o haz clic en <em>"Cargar ejemplo"</em> para ver cómo se suman automáticamente las estadísticas.</p>
        </div>
      `;
    }
  }

  function hasAnyDraftInput() {
    return Boolean(
      tipoSelect.value ||
      document.getElementById("municipio").value.trim() ||
      document.getElementById("observaciones").value.trim() ||
      document.getElementById("comisiones").value.trim() ||
      state.currentImages.length > 0
    );
  }

  function updateDraftPreview() {
    scheduleFormAutosave();
    renderDocument();
  }

  function showStatus(msg, isError = false) {
    formStatus.textContent = msg;
    formStatus.classList.toggle("error", isError);
    if (msg) {
      setTimeout(() => {
        if (formStatus.textContent === msg) formStatus.textContent = "";
      }, 3500);
    }
  }

  function renderImageThumbs() {
    const count = state.currentImages.length;
    imageCountLabel.textContent = `${count} / 3`;
    if (count === 0) {
      imageThumbsGrid.innerHTML = "";
      imagePreviewMini.classList.add("hidden");
      return;
    }

    imagePreviewMini.classList.remove("hidden");
    imageThumbsGrid.innerHTML = "";
    state.currentImages.forEach((src, idx) => {
      const item = document.createElement("div");
      item.className = "thumb-item";
      item.innerHTML = `
        <img src="${src}" alt="Fotografía ${idx + 1}">
        <button type="button" class="thumb-remove-btn" data-img-idx="${idx}" title="Quitar foto ${idx + 1}" aria-label="Quitar foto ${idx + 1}">&times;</button>
      `;
      imageThumbsGrid.appendChild(item);
    });
  }

  function resetFormToNew() {
    state.editingId = null;
    state.editingSource = null;
    state.currentImages = [];
    editingBadge.classList.add("hidden");
    btnCancelEdit.classList.add("hidden");
    btnSubmitTable.textContent = "+ Agregar tabla al reporte";
    btnSaveDraft.textContent = "Guardar en Borrador (En curso)";

    document.getElementById("municipio").value = "";
    updateParroquiasByMunicipio("");
    document.getElementById("direccion").value = "";
    telefonoMedioSelect.value = "VIA RADIO";
    updateTelefonoField();
    tipoSelect.value = "";
    tipoCustomInput.value = "";
    document.getElementById("afectaciones").value = "";
    document.getElementById("observaciones").value = "";
    numLesionadosInput.value = "1";
    numFallecidosInput.value = "0";
    numTceLeveInput.value = "0";
    numTceModInput.value = "0";
    numTceSevInput.value = "0";
    numAtendidasInput.value = "1";
    numRescatadasInput.value = "0";
    numHectareasInput.value = "0";
    numCapacitadasInput.value = "0";
    grVivDesalojadasInput.value = "0";
    grPersAtendidasInput.value = "0";
    grVivAfectacionesInput.value = "0";
    grVivParaDesalojarInput.value = "0";
    grVivPeligroInput.value = "0";
    vivNumInput.value = "1";
    vivFamiliasInput.value = "1";
    vivPersonasInput.value = "1";
    imageInput.value = "";
    renderImageThumbs();
    updateContextualStatsFields();
    renderDocument();
  }

  function loadReportIntoForm(rep, source = "report") {
    state.editingId = rep.id;
    state.editingSource = source;
    state.currentImages = getReportImages(rep);
    editingBadge.textContent = source === "draft" ? "Editando borrador" : "Editando tabla";
    editingBadge.classList.remove("hidden");
    btnCancelEdit.classList.remove("hidden");
    btnSubmitTable.textContent = source === "draft" ? "Culminar y agregar al reporte" : "Guardar cambios en la tabla";
    btnSaveDraft.textContent = source === "draft" ? "Actualizar borrador" : "Guardar en Borrador (En curso)";

    const nivelRadio = form.querySelector(`input[name="nivel-tabla"][value="${rep.nivelTabla === "estadal" ? "estadal" : "municipal"}"]`);
    if (nivelRadio) nivelRadio.checked = true;

    document.getElementById("redan").value = rep.redan;
    document.getElementById("zoedan").value = rep.zoedan;
    document.getElementById("fecha").value = rep.fecha;
    document.getElementById("hora").value = rep.hora;
    const grupoRadio = form.querySelector(`input[name="grupo"][value="${up(rep.grupo)}"]`);
    if (grupoRadio) grupoRadio.checked = true;
    document.getElementById("municipio").value = up(rep.municipio);
    updateParroquiasByMunicipio(rep.municipio, rep.parroquia);
    document.getElementById("direccion").value = rep.direccion;
    document.getElementById("solicitante").value = rep.solicitante;
    const rawTel = up(rep.telefono);
    if (rawTel.startsWith("VIA TELEFONICA")) {
      telefonoMedioSelect.value = "VIA TELEFONICA";
      const match = rawTel.match(/VIA TELEFONICA\s*\((.+)\)/);
      telefonoNumeroInput.value = match ? match[1] : "";
    } else if (rawTel === "PERSONALMENTE" || rawTel === "VIA RADIO") {
      telefonoMedioSelect.value = rawTel;
      telefonoNumeroInput.value = "";
    } else {
      telefonoMedioSelect.value = "VIA RADIO";
      telefonoNumeroInput.value = "";
    }
    updateTelefonoField();
    document.getElementById("afectaciones").value = rep.afectaciones;
    document.getElementById("accion-tomada").value = rep.accionTomada;
    document.getElementById("observaciones").value = rep.observaciones;
    document.getElementById("comisiones").value = rep.comisiones;
    document.getElementById("estatus").value = rep.estatus;

    if (ITEM_MAP.has(rep.eventId)) {
      tipoSelect.value = rep.eventId;
    } else if (rep.tipoEvento) {
      tipoSelect.value = "custom";
      tipoCustomInput.value = rep.tipoEvento;
    } else {
      tipoSelect.value = "";
    }

    const st = rep.stats || {};
    numLesionadosInput.value = st.lesionados ?? 1;
    numFallecidosInput.value = st.fallecidos ?? 0;
    numTceLeveInput.value = st.tceLeve ?? 0;
    numTceModInput.value = st.tceMod ?? 0;
    numTceSevInput.value = st.tceSev ?? 0;
    numAtendidasInput.value = st.atendidas ?? 1;
    numRescatadasInput.value = st.rescatadas ?? 0;
    numHectareasInput.value = st.hectareas ?? 0;
    numCapacitadasInput.value = st.capacitadas ?? 0;
    grVivDesalojadasInput.value = st.grVivDesalojadas ?? 0;
    grPersAtendidasInput.value = st.grPersAtendidas ?? 0;
    grVivAfectacionesInput.value = st.grVivAfectaciones ?? 0;
    grVivParaDesalojarInput.value = st.grVivParaDesalojar ?? 0;
    grVivPeligroInput.value = st.grVivPeligro ?? 0;
    vivNumInput.value = st.vivNum ?? 1;
    vivFamiliasInput.value = st.vivFamilias ?? 1;
    vivPersonasInput.value = st.vivPersonas ?? 1;

    renderImageThumbs();

    updateContextualStatsFields();
    renderDocument();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Image handling with resize/compression (supports up to 3 images per procedure)
  function processImageFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith("image/"));
    if (files.length === 0) {
      showStatus("Por favor selecciona archivos de imagen válidos.", true);
      return;
    }

    const available = 3 - state.currentImages.length;
    if (available <= 0) {
      showStatus("Ya tienes el máximo de 3 imágenes en esta ficha. Quita alguna para agregar otra.", true);
      return;
    }

    const toProcess = files.slice(0, available);
    if (files.length > available) {
      showStatus(`Solo se agregaron ${available} imagen(es) para no exceder el máximo de 3 por ficha.`, true);
    }

    toProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 720;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          if (state.currentImages.length < 3) {
            state.currentImages.push(canvas.toDataURL("image/jpeg", 0.78));
            renderImageThumbs();
            updateDraftPreview();
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB no disponible"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(key) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  }

  async function idbSet(key, value) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  }

  function buildSerializableState() {
    return {
      docTitle: state.docTitle,
      showDocLogo: state.showDocLogo,
      signerName: state.signerName,
      signerRole: state.signerRole,
      period: state.period,
      groupByProcedure: state.groupByProcedure,
      reports: state.reports,
      drafts: state.drafts,
      activeFormDraft: !state.editingId && hasAnyDraftInput() ? readFormPayload() : null
    };
  }

  let autosaveTimer = null;
  function scheduleFormAutosave() {
    if (autosaveTimer) clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      saveState();
    }, 250);
  }

  function saveState() {
    const data = buildSerializableState();
    idbSet(IDB_KEY, data).catch(() => {
      // Fallback a localStorage si IndexedDB no está disponible
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        showStatus("Memoria local llena: las tablas actuales siguen activas en pantalla.", true);
      }
    });
  }

  function applyParsedState(parsed) {
    if (!parsed) return;
    if (parsed.docTitle !== undefined) state.docTitle = parsed.docTitle;
    if (parsed.showDocLogo !== undefined) state.showDocLogo = Boolean(parsed.showDocLogo);
    if (parsed.signerName !== undefined) state.signerName = parsed.signerName;
    if (parsed.signerRole !== undefined) state.signerRole = parsed.signerRole;
    if (Array.isArray(parsed.reports)) state.reports = parsed.reports;
    if (Array.isArray(parsed.drafts)) state.drafts = parsed.drafts;
    if (parsed.period && state.reports.length > 0) {
      state.period = { ...state.period, ...parsed.period };
    }
    if (parsed.groupByProcedure !== undefined) state.groupByProcedure = Boolean(parsed.groupByProcedure);
  }

  async function loadState() {
    let parsed = null;
    try {
      parsed = await idbGet(IDB_KEY);
    } catch {
      parsed = null;
    }

    if (!parsed) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          parsed = JSON.parse(raw);
          if (parsed) await idbSet(IDB_KEY, parsed).catch(() => {});
        }
      } catch {
        parsed = null;
      }
    }

    applyParsedState(parsed);
    return parsed?.activeFormDraft || null;
  }

  function getImageBase64(selector) {
    return new Promise((resolve) => {
      const img = document.querySelector(selector);
      if (!img || !img.complete || img.naturalWidth === 0) {
        resolve(null);
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d").drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    });
  }

  async function exportToWord() {
    if (state.reports.length === 0) {
      showStatus("Agrega al menos una tabla antes de exportar a Word.", true);
      return;
    }

    const [logoGob, logoPc, logoBernal, logoAmemos] = state.showDocLogo
      ? await Promise.all([
          getImageBase64(".doc-header-logo-left"),
          getImageBase64(".doc-header-logo-right"),
          getImageBase64(".doc-footer-logo-left"),
          getImageBase64(".doc-footer-logo-right")
        ])
      : [null, null, null, null];

    const novedadesLine = `NOVEDADES DEL ${state.period.dayFrom} AL ${state.period.dayTo} ${state.period.month} ${state.period.year}`;
    const wordHeaderBlock = state.showDocLogo
      ? `<div style="mso-element:header" id="h1">
           <table style="width:100%; border-collapse:collapse; border-bottom:1.5pt solid #000000; margin-bottom:6pt;">
             <tr>
               <td style="width:120pt; padding:2pt; vertical-align:middle; text-align:left;">
                 ${logoGob ? `<img src="${logoGob}" width="135" alt="Gobernación del Táchira">` : ""}
               </td>
               <td style="padding:2pt 6pt; vertical-align:middle; text-align:center; font-family:Arial,sans-serif; font-size:7.5pt; line-height:1.25;">
                 <div>REPÚBLICA BOLIVARIANA DE VENEZUELA</div>
                 <div>GOBERNACIÓN DEL ESTADO TÁCHIRA</div>
                 <div>INSTITUTO AUTÓNOMO DE PROTECCIÓN CIVIL DEL ESTADO TÁCHIRA</div>
                 <div><strong>INAPROCET</strong> &mdash; RIF: G-20004480-2</div>
                 <div style="font-size:8.5pt; font-weight:bold; margin-top:2pt;">${escapeHtml(novedadesLine)}</div>
               </td>
               <td style="width:60pt; padding:2pt; vertical-align:middle; text-align:right;">
                 ${logoPc ? `<img src="${logoPc}" width="54" height="54" alt="Escudo PC Táchira">` : ""}
               </td>
             </tr>
           </table>
         </div>`
      : "";

    const wordFooterBlock = state.showDocLogo
      ? `<div style="mso-element:footer" id="f1">
           <table style="width:100%; border-collapse:collapse; border-top:1pt solid #000000; margin-top:6pt;">
             <tr>
               <td style="width:80pt; padding:2pt; vertical-align:middle; text-align:left;">
                 ${logoBernal ? `<img src="${logoBernal}" width="78" alt="Freddy Bernal Gobernador">` : ""}
               </td>
               <td style="padding:2pt 6pt; vertical-align:middle; text-align:center; font-family:Arial,sans-serif; font-size:6.5pt; line-height:1.25;">
                 <div><strong>Dirección:</strong> Sector Pueblo Nuevo, frente a la Plaza Monumental de Toros, San Cristóbal, Estado Táchira.</div>
                 <div><strong>Contacto:</strong> (58-276) 5165460 - 3531907. <strong>Correo Electrónico:</strong> inaprocetpotencia@gmail.com – contacto@proteccionciviltachira.com</div>
                 <div><strong>Web:</strong> http://www.proteccionciviltachira.com</div>
               </td>
               <td style="width:85pt; padding:2pt; vertical-align:middle; text-align:right;">
                 ${logoAmemos ? `<img src="${logoAmemos}" width="82" alt="Amemos al Táchira">` : ""}
               </td>
             </tr>
           </table>
         </div>`
      : "";

    const summaryHtml = "";

    const titleHtml = up(state.docTitle)
      ? `<p style="text-align:center; margin:0 0 14pt 0;"><span style="font-family:'Times New Roman',serif; font-size:16pt; font-weight:bold; background-color:#ffff00; padding:2pt 6pt;">${escapeHtml(up(state.docTitle))}</span></p>`
      : "";

    const groups = getOrderedGroups(state.reports);
    const twoSpaces = `<p style="margin:0pt; mso-para-margin-top:0pt; mso-para-margin-bottom:0pt; font-size:9pt; line-height:12pt;">&nbsp;</p><p style="margin:0pt; mso-para-margin-top:0pt; mso-para-margin-bottom:0pt; font-size:9pt; line-height:12pt;">&nbsp;</p>`;

    // Pre-calcula dimensiones exactas de cada imagen (máximo 5 cm = 141.7pt de alto)
    const maxHeight5CmPt = 141.7;
    const wordImgsByRep = new Map();
    await Promise.all(
      state.reports.map(async (rep) => {
        const imgs = getReportImages(rep);
        if (imgs.length === 0) return;
        const maxWPerImg = imgs.length === 1 ? 350 : imgs.length === 2 ? 174 : 114;
        const dims = await Promise.all(imgs.map((src) => fitImageDimsPt(src, maxWPerImg, maxHeight5CmPt)));
        wordImgsByRep.set(rep.id, dims);
      })
    );

    let wordSeq = 0;
    const tablesHtml = groups.map((g) => {
          const gHead = g.title
            ? `${twoSpaces}<p style="font-family:Arial,sans-serif; font-size:11pt; font-weight:bold; text-align:center; margin:0pt; mso-para-margin-top:0pt; mso-para-margin-bottom:0pt;">${escapeHtml(g.title)} (${g.items.length})</p>${twoSpaces}`
            : "";
          const gTables = g.items.map(({ rep }) => {
            wordSeq += 1;
            return buildTableHtml(rep, true, wordSeq, wordImgsByRep.get(rep.id));
          }).join(twoSpaces);
          return gHead + gTables;
        }).join(twoSpaces);

    const signatureHtml = `
      <div style="margin-top:36pt; text-align:center; font-family:Arial,sans-serif; page-break-inside:avoid;">
        <div style="width:220pt; border-top:1px solid #000000; margin:0 auto 4pt auto;"></div>
        ${up(state.signerName) ? `<div style="font-size:10pt; font-weight:bold; text-transform:uppercase;">${escapeHtml(up(state.signerName))}</div>` : ""}
        <div style="font-size:9.5pt; font-weight:bold; text-transform:uppercase;">${escapeHtml(up(state.signerRole) || "AUXILIAR DE OPERACIONES Y COMUNICACIONES")}</div>
      </div>
    `;

    const wordDoc = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Reporte ZOEDAN</title>
        <style>
          @page Section1 {
            size: letter;
            margin: 2.2cm 1.5cm 2.1cm 1.5cm;
            mso-header-margin: 0.6cm;
            mso-footer-margin: 0.6cm;
            mso-header: h1;
            mso-footer: f1;
          }
          div.Section1 { page: Section1; }
          body { font-family: Arial, sans-serif; margin: 0; }
          p, p.MsoNormal, td p, td, th { margin: 0pt; mso-para-margin-top: 0pt; mso-para-margin-bottom: 0pt; line-height: 1.1; }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${summaryHtml}
          ${titleHtml}
          ${tablesHtml}
          ${signatureHtml}
        </div>
        ${wordHeaderBlock}
        ${wordFooterBlock}
      </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", wordDoc], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Reporte_Estadisticas_ZOEDAN_${state.period.dayFrom}-${state.period.dayTo}_${state.period.month}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function loadDemoData() {
    state.reports = [
      {
        id: "demo_1",
        eventId: "hv_moto_caida",
        categoryId: "hechos_viales",
        tituloTabla: "HECHO VIAL CAIDA DE MOTO- BOLIVAR 3 LESIONADOS",
        redan: "LOS ANDES",
        zoedan: "TÁCHIRA",
        fecha: "10 DE AGOSTO DE 2026",
        hora: "03:00HLV",
        estado: "TÁCHIRA",
        grupo: "GRUPO D",
        municipio: "BOLIVAR",
        parroquia: "SAN ANTONIO DEL TACHIRA",
        direccion: "AV VENEZUELA FRENTE AL CICPC",
        solicitante: "LUIS MORALES",
        telefono: "VIA WHATSAPP",
        tipoEvento: "HECHO VIAL CAIDA DE MOTO",
        afectaciones: "DERRAPE DE MOTO",
        accionTomada: "ENVIO DE UNIDAD",
        observaciones: "EN ESE PUNTO, SE VIERON AFECTADOS TRES JÓVENES: 29, 24 Y 28 AÑOS CON HERIDA EN EL ROSTRO, POLITRAUMATISMOS Y TRAUMATISMO EN HOMBRO IZQUIERDO, RESPECTIVAMENTE",
        comisiones: "BOMBEROS SAN ANTONIO",
        estatus: "CULMINADO",
        imagen: null,
        stats: { lesionados: 3, fallecidos: 0, atendidas: 0, tipoTraslado: "ninguno", rescatadas: 0, hectareas: 0, capacitadas: 0 }
      },
      {
        id: "demo_2",
        eventId: "hv_moto_arr",
        categoryId: "hechos_viales",
        tituloTabla: "HECHO VIAL ARROLLAMIENTO POR MOTO-BOLIVAR 1 LESIONADO",
        redan: "LOS ANDES",
        zoedan: "TÁCHIRA",
        fecha: "10 DE AGOSTO DE 2026",
        hora: "10:00 HLV",
        estado: "TÁCHIRA",
        grupo: "GRUPO D",
        municipio: "BOLIVAR",
        parroquia: "SAN ANTONIO DEL TACHIRA",
        direccion: "AV VENEZUELA 100 METROS ANTES DE LA ADUANA",
        solicitante: "LUIS MORALES",
        telefono: "VIA WHATSAPP",
        tipoEvento: "HECHO VIAL ARROLLAMIENTO POR MOTO",
        afectaciones: "ARROLLAMIENTO POR MOTO",
        accionTomada: "ENVIO DE UNIDAD",
        observaciones: "SE TRATA DE UNA SOLA LESIONADA, ANGÉLICA DEL CASTILLO, DE 52 AÑOS, SUFRIÓ TRAUMATISMO RAQUIMEDULAR Y FUE TRASLADADA EN AMBULANCIA AL HOSPITAL DR. SAMUEL DARÍO MALDONADO SE CONOCIÓ QUE LA CIUDADANA IBA CRUZANDO LA ARTERIA VIAL CUANDO FUE IMPACTADA POR EL VEHÍCULO A DOS RUEDAS.",
        comisiones: "BOMBEROS SAN ANTONIO",
        estatus: "CULMINADO",
        imagen: null,
        stats: { lesionados: 1, fallecidos: 0, atendidas: 0, tipoTraslado: "ninguno", rescatadas: 0, hectareas: 0, capacitadas: 0 }
      },
      {
        id: "demo_3",
        eventId: "hv_moto_derrape",
        categoryId: "hechos_viales",
        tituloTabla: "HECHO VIAL DERRAPE DE MOTO-BOLIVAR 1 LESIONADO",
        redan: "LOS ANDES",
        zoedan: "TÁCHIRA",
        fecha: "08 DE AGOSTO DE 2026",
        hora: "20:00HLV",
        estado: "TÁCHIRA",
        grupo: "GRUPO D",
        municipio: "BOLIVAR",
        parroquia: "SAN ANTONIO DEL TACHIRA",
        direccion: "VIA PRINCIPAL DE SAN ANTONIO CON EL PALOTAL SECTOR GARROCHAL",
        solicitante: "LUIS MORALES",
        telefono: "VIA WHATSAPP",
        tipoEvento: "HECHO VIAL DERRAPE DE MOTO",
        afectaciones: "DERRAPE DE MOTO",
        accionTomada: "ENVIO DE UNIDAD",
        observaciones: "MASCULINO DESCONOCIDO LESIONADO NO SE OBTIENEN MAS DATOS NI INFORMACION",
        comisiones: "BOMBEROS SAN ANTONIO",
        estatus: "CULMINADO",
        imagen: null,
        stats: { lesionados: 1, fallecidos: 0, atendidas: 0, tipoTraslado: "ninguno", rescatadas: 0, hectareas: 0, capacitadas: 0 }
      }
    ];
    saveState();
    renderDocument();
    showStatus("Ejemplo cargado y sumado automáticamente.");
  }

  // Event Listeners
  function bindEvents() {
    // Convierte automáticamente a MAYÚSCULAS todo texto escrito o pegado en inputs/textareas
    document.addEventListener("input", (e) => {
      const el = e.target;
      if (!el || (el.tagName !== "TEXTAREA" && !(el.tagName === "INPUT" && (el.type === "text" || el.type === "tel")))) {
        return;
      }
      const upper = el.value.toUpperCase();
      if (el.value !== upper) {
        const start = el.selectionStart;
        const end = el.selectionEnd;
        el.value = upper;
        if (typeof start === "number" && typeof end === "number") {
          el.setSelectionRange(start, end);
        }
      }
    });

    docTitleInput.addEventListener("input", () => {
      state.docTitle = docTitleInput.value;
      saveState();
      renderDocument();
    });

    showDocLogoCheckbox.addEventListener("change", () => {
      state.showDocLogo = showDocLogoCheckbox.checked;
      saveState();
      renderDocument();
    });

    signerNameInput.addEventListener("input", () => {
      state.signerName = signerNameInput.value;
      saveState();
      renderDocument();
    });

    signerRoleInput.addEventListener("input", () => {
      state.signerRole = signerRoleInput.value;
      saveState();
      renderDocument();
    });

    [dayFromInput, dayToInput, monthInput, yearInput, shiftInput].forEach((el) => {
      el.addEventListener("input", () => {
        state.period = {
          dayFrom: up(dayFromInput.value) || "00",
          dayTo: up(dayToInput.value) || "00",
          month: up(monthInput.value) || "XXXX",
          year: up(yearInput.value) || "2026",
          shift: up(shiftInput.value) || "24 HORAS"
        };
        saveState();
        renderDocument();
      });
    });

    groupByProcCheckbox.addEventListener("change", () => {
      state.groupByProcedure = groupByProcCheckbox.checked;
      saveState();
      renderDocument();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        state.viewMode = btn.dataset.view;
        renderDocument();
      });
    });

    telefonoMedioSelect.addEventListener("change", () => {
      updateTelefonoField();
      updateDraftPreview();
    });

    document.getElementById("municipio").addEventListener("change", (e) => {
      updateParroquiasByMunicipio(e.target.value);
      updateDraftPreview();
    });

    tipoSelect.addEventListener("change", () => {
      updateContextualStatsFields();
      updateDraftPreview();
    });

    form.addEventListener("input", updateDraftPreview);
    form.addEventListener("change", updateDraftPreview);

    document.getElementById("comisiones-chips").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-insert]");
      if (!btn) return;
      const comInput = document.getElementById("comisiones");
      const current = comInput.value.trim();
      const snippet = btn.dataset.insert.trim();
      comInput.value = current ? `${current} / ${snippet} ` : `${snippet} `;
      comInput.focus();
      updateDraftPreview();
    });

    document.getElementById("btn-today").addEventListener("click", setTodayDate);
    document.getElementById("btn-now").addEventListener("click", setCurrentTime);
    document.getElementById("btn-period-today").addEventListener("click", () => {
      state.period = getTodayPeriod();
      dayFromInput.value = state.period.dayFrom;
      dayToInput.value = state.period.dayTo;
      monthInput.value = state.period.month;
      yearInput.value = state.period.year;
      shiftInput.value = state.period.shift;
      saveState();
      renderDocument();
    });

    imageInput.addEventListener("change", (e) => {
      if (e.target.files?.length) processImageFiles(e.target.files);
      imageInput.value = "";
    });

    imageDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      imageDropzone.classList.add("drag-over");
    });
    imageDropzone.addEventListener("dragleave", () => imageDropzone.classList.remove("drag-over"));
    imageDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      imageDropzone.classList.remove("drag-over");
      if (e.dataTransfer?.files?.length) processImageFiles(e.dataTransfer.files);
    });

    document.addEventListener("paste", (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const pastedImages = [];
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) pastedImages.push(file);
        }
      }
      if (pastedImages.length > 0) processImageFiles(pastedImages);
    });

    imageThumbsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-img-idx]");
      if (!btn) return;
      const idx = Number(btn.dataset.imgIdx);
      if (!Number.isNaN(idx)) {
        state.currentImages.splice(idx, 1);
        renderImageThumbs();
        updateDraftPreview();
      }
    });

    btnRemoveImage.addEventListener("click", () => {
      state.currentImages = [];
      imageInput.value = "";
      renderImageThumbs();
      updateDraftPreview();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const payload = readFormPayload();
      if (state.editingId && state.editingSource === "report") {
        const idx = state.reports.findIndex((r) => r.id === state.editingId);
        if (idx !== -1) state.reports[idx] = payload;
        showStatus("Tabla actualizada y estadísticas recalculadas.");
      } else {
        if (state.editingId && state.editingSource === "draft") {
          state.drafts = state.drafts.filter((d) => d.id !== state.editingId);
        }
        state.reports.push(payload);
        showStatus("Tabla agregada y sumada automáticamente.");
      }

      saveState();
      renderDraftsList();
      resetFormToNew();
    });

    btnSaveDraft.addEventListener("click", () => {
      if (!hasAnyDraftInput()) {
        showStatus("Ingresa al menos el tipo de evento, municipio, comisiones u observaciones para guardar el borrador.", true);
        return;
      }

      const payload = readFormPayload();
      if (!payload.estatus || payload.estatus === "CULMINADO") {
        payload.estatus = state.editingSource === "draft" ? payload.estatus : "EN PROCESO";
      }

      if (state.editingId && state.editingSource === "draft") {
        const idx = state.drafts.findIndex((d) => d.id === state.editingId);
        if (idx !== -1) state.drafts[idx] = payload;
        showStatus("Borrador actualizado.");
      } else {
        state.drafts.push(payload);
        showStatus("Procedimiento guardado en borrador (aún no se suma al reporte).");
      }

      saveState();
      renderDraftsList();
      resetFormToNew();
    });

    draftsList.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-draft-action]");
      if (!btn) return;
      const { draftAction, id } = btn.dataset;
      const idx = state.drafts.findIndex((d) => d.id === id);
      if (idx === -1) return;

      if (draftAction === "edit") {
        loadReportIntoForm(state.drafts[idx], "draft");
      } else if (draftAction === "delete") {
        state.drafts.splice(idx, 1);
        if (state.editingId === id) resetFormToNew();
        saveState();
        renderDraftsList();
      } else if (draftAction === "finalize") {
        loadReportIntoForm(state.drafts[idx], "draft");
        if (!form.checkValidity()) {
          form.reportValidity();
          const firstInvalid = form.querySelector(":invalid");
          if (firstInvalid) firstInvalid.focus();
          showStatus("Completa los campos obligatorios marcados para culminar este procedimiento.", true);
          return;
        }
        const finalized = readFormPayload();
        if (finalized.estatus === "EN PROCESO") finalized.estatus = "CULMINADO";
        state.drafts.splice(idx, 1);
        state.reports.push(finalized);
        saveState();
        renderDraftsList();
        resetFormToNew();
        showStatus("Procedimiento culminado y agregado al reporte final.");
      }
    });

    btnCancelEdit.addEventListener("click", resetFormToNew);
    btnClearForm.addEventListener("click", resetFormToNew);

    tablesContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      const idx = state.reports.findIndex((r) => r.id === id);
      if (idx === -1) return;

      if (action === "edit") {
        loadReportIntoForm(state.reports[idx]);
      } else if (action === "delete") {
        state.reports.splice(idx, 1);
        if (state.editingId === id) resetFormToNew();
        saveState();
        renderDocument();
      } else if (action === "up" && idx > 0) {
        [state.reports[idx - 1], state.reports[idx]] = [state.reports[idx], state.reports[idx - 1]];
        saveState();
        renderDocument();
      } else if (action === "down" && idx < state.reports.length - 1) {
        [state.reports[idx + 1], state.reports[idx]] = [state.reports[idx], state.reports[idx + 1]];
        saveState();
        renderDocument();
      }
    });

    btnLoadDemo.addEventListener("click", loadDemoData);

    btnClearAll.addEventListener("click", () => {
      if (state.reports.length === 0) return;
      confirmClearDialog.showModal();
    });

    confirmClearDialog.addEventListener("close", () => {
      if (confirmClearDialog.returnValue === "confirm") {
        state.reports = [];
        saveState();
        resetFormToNew();
      }
    });

    const copyMainSummary = async () => {
      const text = computeAllStatistics(state.reports).main;
      try {
        await navigator.clipboard.writeText(text);
        showStatus("Resumen estadístico copiado al portapapeles.");
      } catch {
        showStatus("No se pudo copiar automáticamente; selecciona el texto manualmente.", true);
      }
    };

    btnCopySummary.addEventListener("click", copyMainSummary);
    document.getElementById("btn-copy-summary-card").addEventListener("click", copyMainSummary);

    btnCopyOti.addEventListener("click", async () => {
      const text = computeAllStatistics(state.reports).oti;
      try {
        await navigator.clipboard.writeText(text);
        showStatus("Reporte OTI PAITUVI copiado al portapapeles.");
      } catch {
        showStatus("No se pudo copiar automáticamente.", true);
      }
    });

    btnCopySngr.addEventListener("click", async () => {
      const text = computeAllStatistics(state.reports).sngr;
      try {
        await navigator.clipboard.writeText(text);
        showStatus("Reporte SNGR (12h) copiado al portapapeles.");
      } catch {
        showStatus("No se pudo copiar automáticamente.", true);
      }
    });

    btnExportWord.addEventListener("click", exportToWord);
    btnPrintPdf.addEventListener("click", () => window.print());

    document.getElementById("btn-export-backup").addEventListener("click", () => {
      const data = buildSerializableState();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Respaldo_ZOEDAN_${state.period.dayFrom}-${state.period.dayTo}_${state.period.month}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showStatus("Respaldo descargado en formato .json.");
    });

    const findEventByName = (tipoStr) => {
      const target = up(tipoStr);
      for (const item of ITEM_MAP.values()) {
        if (up(item.eventName) === target || up(item.statLabel) === target) {
          return item;
        }
      }
      for (const item of ITEM_MAP.values()) {
        if (target && (target.startsWith(up(item.eventName)) || up(item.eventName).includes(target))) {
          return item;
        }
      }
      return null;
    };

    const parseReportsFromWordHtml = (htmlText) => {
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const tables = Array.from(doc.querySelectorAll("table"));
      const recovered = [];
      const cleanVal = (cell, prefixRegex) => up((cell?.textContent || "").replace(prefixRegex, ""));

      for (const tbl of tables) {
        const rows = Array.from(tbl.querySelectorAll(":scope > tbody > tr, :scope > tr"));
        if (rows.length < 10) continue;
        const firstText = up(rows[0].textContent);
        if (!firstText.includes("REDAN:") || !firstText.includes("ZOEDAN:")) continue;

        const r0 = rows[0].querySelectorAll("td");
        const r1 = rows[1].querySelectorAll("td");
        const r2 = rows[2].querySelectorAll("td");
        const r3 = rows[3].querySelectorAll("td");
        const r4 = rows[4].querySelectorAll("td");
        const r5 = rows[5].querySelectorAll("td");
        const r6 = rows[6].querySelectorAll("td");
        const r7 = rows[7].querySelectorAll("td");
        const r8 = rows[8].querySelectorAll("td");
        const r9 = rows[9].querySelectorAll("td");
        const r10 = rows[10]?.querySelectorAll("td");

        const bannerStyle = (r0[0]?.getAttribute("style") || "").toLowerCase();
        const nivelTabla = bannerStyle.includes("ed7d31") ? "estadal" : "municipal";

        const rawGrupo = up(r1[3]?.textContent || "GRUPO D").replace(/\s*\/\d+$/, "");
        const tipoEvento = up(r4[1]?.textContent || "");
        const matched = findEventByName(tipoEvento);

        const imgs = r10 && r10[1]
          ? Array.from(r10[1].querySelectorAll("img"))
              .map((im) => im.getAttribute("src"))
              .filter((src) => src && src.startsWith("data:image/"))
              .slice(0, 3)
          : [];

        recovered.push({
          id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          nivelTabla,
          eventId: matched ? matched.id : "custom",
          categoryId: matched ? matched.categoryId : "administrativos",
          redan: cleanVal(r0[0], /^REDAN:\s*/i) || "LOS ANDES",
          zoedan: cleanVal(r0[1], /^ZOEDAN:\s*/i) || "TÁCHIRA",
          fecha: cleanVal(r1[0], /^FECHA:\s*/i),
          hora: cleanVal(r1[1], /^HORA:\s*/i),
          estado: cleanVal(r1[2], /^ESTADO:\s*/i) || "TÁCHIRA",
          grupo: rawGrupo || "GRUPO D",
          municipio: cleanVal(r2[0], /^MUNICIPIO:\s*/i),
          parroquia: cleanVal(r2[1], /^PARROQUIA:\s*/i),
          direccion: cleanVal(r2[2], /^DIRECCI[ÓO]N:\s*/i),
          solicitante: cleanVal(r3[0], /^SOLICITANTE:\s*/i),
          telefono: cleanVal(r3[1], /^TELF:\s*/i),
          tipoEvento,
          afectaciones: up(r5[1]?.textContent || ""),
          accionTomada: up(r6[1]?.textContent || ""),
          observaciones: up(r7[1]?.textContent || ""),
          comisiones: up(r8[1]?.textContent || ""),
          estatus: up(r9[1]?.textContent || "CULMINADO"),
          imagenes: imgs,
          stats: {
            lesionados: matched?.categoryId === "hechos_viales" ? 1 : 0,
            fallecidos: 0,
            tceLeve: 0,
            tceMod: 0,
            tceSev: 0,
            atendidas: matched?.categoryId === "medico_asistencial" ? 1 : 0,
            rescatadas: 0,
            hectareas: 0,
            capacitadas: 0,
            grVivDesalojadas: 0,
            grPersAtendidas: 0,
            grVivAfectaciones: 0,
            grVivParaDesalojar: 0,
            grVivPeligro: 0,
            vivNum: 1,
            vivFamilias: 1,
            vivPersonas: 1
          }
        });
      }
      return recovered;
    };

    const importBackupInput = document.getElementById("import-backup-input");
    document.getElementById("btn-import-backup").addEventListener("click", () => {
      importBackupInput.click();
    });

    importBackupInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const content = String(ev.target.result || "");
        try {
          if (file.name.toLowerCase().endsWith(".json") || content.trim().startsWith("{")) {
            const parsed = JSON.parse(content);
            applyParsedState(parsed);
            docTitleInput.value = state.docTitle;
            showDocLogoCheckbox.checked = state.showDocLogo;
            signerNameInput.value = state.signerName;
            signerRoleInput.value = state.signerRole;
            dayFromInput.value = state.period.dayFrom;
            dayToInput.value = state.period.dayTo;
            monthInput.value = state.period.month;
            yearInput.value = state.period.year;
            shiftInput.value = state.period.shift;
            groupByProcCheckbox.checked = state.groupByProcedure;
            saveState();
            renderDraftsList();
            renderDocument();
            showStatus(`Respaldo cargado: ${state.reports.length} tablas y ${state.drafts.length} borradores.`);
          } else {
            const recovered = parseReportsFromWordHtml(content);
            if (recovered.length === 0) {
              showStatus("No se encontraron tablas válidas de este formato en el archivo.", true);
              return;
            }
            state.reports = recovered;
            saveState();
            renderDraftsList();
            renderDocument();
            showStatus(`¡Recuperadas ${recovered.length} tablas desde el archivo Word!`);
          }
        } catch {
          showStatus("El archivo seleccionado no es válido o no se pudo leer.", true);
        }
      };
      reader.readAsText(file);
      importBackupInput.value = "";
    });
    btnThemeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage error
      }
    });
  }

  // Init
  async function initApp() {
    initTheme();
    initCatalogAndDatalists();
    const pendingFormDraft = await loadState();

    docTitleInput.value = state.docTitle;
    showDocLogoCheckbox.checked = state.showDocLogo;
    signerNameInput.value = state.signerName;
    signerRoleInput.value = state.signerRole;
    dayFromInput.value = state.period.dayFrom;
    dayToInput.value = state.period.dayTo;
    monthInput.value = state.period.month;
    yearInput.value = state.period.year;
    shiftInput.value = state.period.shift;
    groupByProcCheckbox.checked = state.groupByProcedure;

    setTodayDate();
    setCurrentTime();
    updateTelefonoField();
    updateContextualStatsFields();
    bindEvents();

    if (pendingFormDraft) {
      loadReportIntoForm(pendingFormDraft, "report");
      state.editingId = null;
      state.editingSource = null;
      editingBadge.classList.add("hidden");
      btnCancelEdit.classList.add("hidden");
      btnSubmitTable.textContent = "+ Agregar tabla al reporte";
      btnSaveDraft.textContent = "Guardar en Borrador (En curso)";
      showStatus("Se restauró automáticamente lo que estabas escribiendo antes del cierre.");
    }

    renderDraftsList();
    renderDocument();
  }

  initApp();
})();
