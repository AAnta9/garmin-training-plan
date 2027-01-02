(function () {
  "use strict";

  const THEME_KEY = "garmin_hybrid_theme_v2";
  const DONE_KEY = "garmin_hybrid_weekly_done_v1";
  const WEIGHT_LOG_KEY = "garmin_hybrid_weight_logs_v1";
  const PHASE0_KEY = "garmin_hybrid_phase0_done_v1";
  const SHOPPING_DONE_KEY = "garmin_hybrid_shopping_done_v1";

  let activeFilter = "all";
  let activeView = "view-week";
  let selectedNutriDayTypeId = null;
  let showFlatOption = false;
  let modularSubTab = "blocks";
  let modularCategoryFilter = "all";
  let manualDoneMap = loadJsonStorage(DONE_KEY, {});
  let manualWeightLogs = loadJsonStorage(WEIGHT_LOG_KEY, []);
  let phase0DoneMap = loadJsonStorage(PHASE0_KEY, {});
  let shoppingDoneMap = loadJsonStorage(SHOPPING_DONE_KEY, {});

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }

  function saveManualDone() {
    saveJsonStorage(DONE_KEY, manualDoneMap);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "Modo Claro" : "Modo Oscuro";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem(THEME_KEY) || "dark";
    } catch {
      // ignore
    }
    applyTheme(saved);
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }
  }

  function switchView(targetId) {
    activeView = targetId;
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });
    document.querySelectorAll("[data-view-target]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view-target") === targetId);
    });
  }

  function initViewSwitch() {
    document.querySelectorAll("[data-view-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-view-target");
        if (target) switchView(target);
      });
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function modalityMeta(modality) {
    if (modality === "strength") return { label: "FUERZA", cls: "mod-strength" };
    if (modality === "running") return { label: "CARRERA", cls: "mod-running" };
    return { label: "DESCANSO", cls: "mod-rest" };
  }

  function isDayDone(weekId, day) {
    if (day.completed_in_garmin) return true;
    return Boolean(manualDoneMap[`${weekId}:${day.date}`]);
  }

  function renderHeaderAndHero(data) {
    const meta = data.metadata || {};
    const cw = data.current_week_plan || {};
    const phase = cw.phase || {};
    const sum = cw.summary || {};
    const r28 = cw.recent_28d || {};
    const check = data.morning_check_in || {};
    const m = check.metrics_today || {};
    const s7 = m.sleep_7d || {};

    const syncEl = document.getElementById("header-sync-status");
    if (syncEl) {
      syncEl.textContent = meta.last_sync
        ? `Garmin Sync · ${meta.last_sync.slice(0, 16)}`
        : "Garmin Personal API v1.0";
    }

    const badgeEl = document.getElementById("week-phase-badge");
    if (badgeEl) {
      badgeEl.className = `briefing-badge ${phase.badge === "green" ? "green" : "amber"}`;
      badgeEl.textContent = `● Fase: ${phase.name || "Adaptativa"} · Fuerza ${phase.strength_pct || 85}% (${phase.rir || "RIR 2"})`;
    }

    const titleEl = document.getElementById("week-title");
    if (titleEl) {
      titleEl.textContent = `Semana Actual · ${cw.week_label || ""}`;
    }

    const reasonEl = document.getElementById("week-phase-reason");
    if (reasonEl) {
      reasonEl.textContent = phase.reason || "";
    }

    const days = cw.days || [];
    const totalDone = days.filter((d) => d.modality !== "rest" && isDayDone(cw.week_id, d)).length;
    const plannedTotal = sum.planned_sessions || 6;

    const progNum = document.getElementById("week-progress-num");
    if (progNum) progNum.textContent = `${totalDone}/${plannedTotal}`;
    const progSub = document.getElementById("week-progress-sub");
    if (progSub) {
      progSub.textContent = `${sum.completed_run_km || 0} / ${sum.planned_run_km || 0} km carrera`;
    }

    const grid = document.getElementById("week-telemetry-grid");
    if (grid) {
      const sleepHrs = m.sleep_hours != null ? m.sleep_hours : null;
      const sleepMet = sleepHrs != null && sleepHrs >= 7.0;
      const awakeMin = m.awake_min != null ? Math.round(m.awake_min) : null;
      const bedOk = m.bedtime_min != null && m.bedtime_min <= 1465;

      const tiles = [
        {
          label: "Readiness & VFC Hoy",
          value: `${check.readiness_score ?? "—"}/100 · ${m.hrv_last_night_ms ?? "—"} ms`,
          sub: `VFC 7d: ${m.hrv_weekly_avg_ms ?? "—"} ms (${m.hrv_status || "—"}) · RHR ${m.rhr_bpm ?? "—"} ppm`,
          subClass: m.hrv_status === "BALANCED" ? "pos" : "warn"
        },
        {
          label: "Sueño Anoche (Obj ≥ 7h)",
          value: sleepHrs != null ? `${sleepHrs} h ${sleepMet ? "✓" : ""}` : "—",
          sub: `Score ${m.sleep_score ?? "—"}/100 · Acost. ${m.bedtime || "—"} · Desp. ${awakeMin ?? "—"}m`,
          subClass: sleepMet && bedOk ? "pos" : "warn"
        },
        {
          label: "Objetivo Sueño (Últ. 7 días)",
          value: s7.nights ? `${s7.ge7h_count}/${s7.nights} noches (${s7.ge7h_pct}%)` : "—",
          sub: s7.mean_hours
            ? `Media ${s7.mean_hours}h · Acost. ${s7.mean_bedtime || "—"} · Desp. ${s7.mean_awake_min ?? "—"}m`
            : "Meta Q1 2027: ≥65% noches ≥7h",
          subClass: (s7.ge7h_pct || 0) >= 65 ? "pos" : "warn"
        },
        {
          label: "Base Real (Últimos 28 días)",
          value: `${r28.strength ?? 0} fuerza · ${r28.runs ?? 0} carreras`,
          sub: `${r28.run_km ?? 0} km totales · Últ. carrera: ${r28.last_run_date || "—"} (${r28.last_run_km ?? 0} km)`,
          subClass: ""
        }
      ];

      grid.innerHTML = tiles
        .map(
          (t) => `
        <div class="metric-tile">
          <div class="metric-label"><span>${escapeHtml(t.label)}</span></div>
          <div class="metric-value">${escapeHtml(t.value)}</div>
          <div class="metric-sub ${t.subClass}">${escapeHtml(t.sub)}</div>
        </div>
      `
        )
        .join("");
    }
  }

  function renderCompletedGarminBox(day) {
    if (!day.completed_in_garmin || !(day.completed_activities || []).length) return "";
    const items = day.completed_activities
      .map((a) => {
        const isRun = (a.type || "").includes("run");
        const detail = isRun
          ? `${a.distance_km} km · ${a.duration_min} min · ${a.pace_min_km || "—"}/km · FC ${a.avg_hr || "—"} ppm`
          : `${a.duration_min} min · FC ${a.avg_hr || "—"} ppm · Carga ${a.load || 0}`;
        const exList =
          !isRun && a.exercises && a.exercises.length
            ? `<div class="garmin-done-exercises">${a.exercises
                .filter((e) => e.name && e.name !== "Unknown")
                .slice(0, 4)
                .map(
                  (e) =>
                    `<span>${escapeHtml(e.name)}: <strong>${e.sets}×${Math.round(e.reps / Math.max(1, e.sets))}${
                      e.max_weight_kg > 0 ? ` @ ${e.max_weight_kg}kg` : ""
                    }</strong></span>`
                )
                .join("")}</div>`
            : "";
        return `
          <div class="garmin-done-item">
            <div class="garmin-done-head">
              <strong>✓ Registrado en Garmin: ${escapeHtml(a.name)}</strong>
              <span class="mono">${escapeHtml(detail)}</span>
            </div>
            ${exList}
          </div>
        `;
      })
      .join("");
    return `<div class="garmin-done-box">${items}</div>`;
  }

  function renderDayBody(day) {
    const parts = [];
    parts.push(renderCompletedGarminBox(day));

    if (day.modality === "strength" && day.exercises && day.exercises.length) {
      parts.push(`
        <div class="table-scroll">
          <table class="data-table weekly-ex-table">
            <thead>
              <tr>
                <th>Ejercicio</th>
                <th>Series × Reps</th>
                <th>Peso Objetivo</th>
                <th>Descanso</th>
                <th>Referencia</th>
              </tr>
            </thead>
            <tbody>
              ${day.exercises
                .map(
                  (ex) => `
                <tr>
                  <td style="font-weight:600;">${escapeHtml(ex.name)}</td>
                  <td class="mono">${escapeHtml(ex.sets)}</td>
                  <td class="mono" style="color:var(--accent-strength); font-weight:700;">${escapeHtml(ex.target)}</td>
                  <td class="mono">${escapeHtml(ex.rest)}</td>
                  <td style="color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(ex.note || "")}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `);
    } else if (day.modality === "running" && day.run_blocks && day.run_blocks.length) {
      parts.push(`
        <div class="run-blocks-list">
          ${day.run_blocks
            .map(
              (b) => `
            <div class="run-block-row">
              <span class="run-block-phase">${escapeHtml(b.phase)}</span>
              <span class="run-block-detail">${escapeHtml(b.detail)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `);
    }

    if (day.coach_tip) {
      parts.push(`<div class="weekly-coach-tip">💡 ${escapeHtml(day.coach_tip)}</div>`);
    }

    return parts.join("");
  }

  function renderWeekCards(data) {
    const cw = data.current_week_plan || {};
    const container = document.getElementById("current-week-cards");
    if (!container) return;

    const days = (cw.days || []).filter((day) => {
      if (activeFilter === "strength") return day.modality === "strength";
      if (activeFilter === "running") return day.modality === "running";
      if (activeFilter === "pending") return day.modality !== "rest" && !isDayDone(cw.week_id, day);
      return true;
    });

    if (!days.length) {
      container.innerHTML = `<div class="surface-card" style="text-align:center; padding:28px; color:var(--text-secondary);">No hay entrenamientos para este filtro en la semana actual.</div>`;
      return;
    }

    container.innerHTML = days
      .map((day) => {
        const mod = modalityMeta(day.modality);
        const done = isDayDone(cw.week_id, day);
        const openByDefault = day.is_today || (!day.is_past && !done);
        const cardClasses = [
          "weekly-day-card",
          mod.cls,
          day.is_today ? "is-today" : "",
          done ? "is-done" : ""
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <details class="${cardClasses}" ${openByDefault ? "open" : ""}>
            <summary class="weekly-day-summary">
              <div class="weekly-day-left">
                <div class="weekly-day-meta">
                  <span class="weekly-day-name">${escapeHtml(day.day_name)} · ${escapeHtml(day.short_date)}</span>
                  <span class="modality-tag ${mod.cls}">${mod.label}</span>
                  ${day.is_today ? `<span class="today-pill">HOY</span>` : ""}
                  ${
                    day.completed_in_garmin
                      ? `<span class="done-pill garmin">✓ Garmin</span>`
                      : done
                      ? `<span class="done-pill manual">✓ Hecho</span>`
                      : ""
                  }
                </div>
                <div class="weekly-day-title">${escapeHtml(day.title)}</div>
                <div class="weekly-day-target mono">${escapeHtml(day.target_summary)}${
                  day.duration_min ? ` · ~${day.duration_min} min` : ""
                }</div>
              </div>

              <div class="weekly-day-right">
                ${
                  day.modality !== "rest"
                    ? `<button type="button" class="done-toggle-btn ${done ? "checked" : ""}" data-toggle-date="${escapeHtml(
                        day.date
                      )}" title="${
                        day.completed_in_garmin ? "Registrado automáticamente en Garmin" : "Marcar como completado"
                      }">${done ? "✓" : ""}</button>`
                    : ""
                }
                <span class="weekly-chevron" aria-hidden="true">▾</span>
              </div>
            </summary>
            <div class="weekly-day-body">
              ${renderDayBody(day)}
            </div>
          </details>
        `;
      })
      .join("");

    container.querySelectorAll(".done-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const dateStr = btn.getAttribute("data-toggle-date");
        const dayObj = (cw.days || []).find((d) => d.date === dateStr);
        if (!dayObj || dayObj.completed_in_garmin) return;
        const key = `${cw.week_id}:${dateStr}`;
        if (manualDoneMap[key]) {
          delete manualDoneMap[key];
        } else {
          manualDoneMap[key] = true;
        }
        saveManualDone();
        renderHeaderAndHero(data);
        renderWeekCards(data);
      });
    });
  }

  function getMergedWeightEntries(garminHistory) {
    const map = new Map();
    (garminHistory || []).forEach((g) => {
      if (g && g.date && g.weight_kg) {
        map.set(g.date, {
          date: g.date,
          weight_kg: Number(g.weight_kg),
          waist_cm: null,
          source: "garmin"
        });
      }
    });
    (manualWeightLogs || []).forEach((m) => {
      if (m && m.date && (m.weight_kg || m.waist_cm)) {
        const prev = map.get(m.date);
        map.set(m.date, {
          date: m.date,
          weight_kg: m.weight_kg != null ? Number(m.weight_kg) : prev ? prev.weight_kg : null,
          waist_cm: m.waist_cm != null ? Number(m.waist_cm) : prev ? prev.waist_cm : null,
          source: "manual"
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  function computeWeightMetrics(entries, fallbackWeight) {
    const withWeight = entries.filter((e) => e.weight_kg != null && !Number.isNaN(e.weight_kg));
    const withWaist = entries.filter((e) => e.waist_cm != null && !Number.isNaN(e.waist_cm));

    const latestW = withWeight.length ? withWeight[withWeight.length - 1] : null;
    const latestWeight = latestW ? latestW.weight_kg : fallbackWeight;

    // 7-day moving average anchored at latest entry date
    let avg7d = latestWeight;
    let count7d = latestW ? 1 : 0;
    if (latestW) {
      const latestMs = new Date(`${latestW.date}T00:00:00`).getTime();
      const recent7 = withWeight.filter((e) => {
        const diffDays = (latestMs - new Date(`${e.date}T00:00:00`).getTime()) / 86400000;
        return diffDays >= 0 && diffDays <= 6.5;
      });
      if (recent7.length) {
        avg7d = recent7.reduce((acc, e) => acc + e.weight_kg, 0) / recent7.length;
        count7d = recent7.length;
      }
    }

    // Weekly trend over recent entries spanning >= 7 days (up to 35 days)
    let weeklyRateKg = null;
    if (withWeight.length >= 2 && latestW) {
      const latestMs = new Date(`${latestW.date}T00:00:00`).getTime();
      const prevWindow = withWeight.filter((e) => {
        const diffDays = (latestMs - new Date(`${e.date}T00:00:00`).getTime()) / 86400000;
        return diffDays >= 7 && diffDays <= 35;
      });
      if (prevWindow.length) {
        const ref = prevWindow[0];
        const spanDays = (latestMs - new Date(`${ref.date}T00:00:00`).getTime()) / 86400000;
        if (spanDays >= 7) {
          weeklyRateKg = ((avg7d - ref.weight_kg) / spanDays) * 7;
        }
      }
    }

    const latestWaist = withWaist.length ? withWaist[withWaist.length - 1] : null;
    const firstWaist = withWaist.length >= 2 ? withWaist[0] : null;
    const waistDelta =
      latestWaist && firstWaist ? Number((latestWaist.waist_cm - firstWaist.waist_cm).toFixed(1)) : null;

    return {
      latestWeight: Number(latestWeight.toFixed(1)),
      latestDate: latestW ? latestW.date : null,
      avg7d: Number(avg7d.toFixed(1)),
      count7d,
      weeklyRateKg: weeklyRateKg != null ? Number(weeklyRateKg.toFixed(2)) : null,
      latestWaist: latestWaist ? latestWaist.waist_cm : null,
      latestWaistDate: latestWaist ? latestWaist.date : null,
      waistDelta
    };
  }

  function renderNutritionTab(garminData) {
    const nutritionData = window.NUTRITION_PLAN_DATA;
    if (!nutritionData) return;

    const bio = nutritionData.biometrics || {};
    const fl = (garminData && garminData.fat_loss_telemetry) || {};
    const sleep30 = (garminData && garminData.six_month_summary && garminData.six_month_summary.health_averages && garminData.six_month_summary.health_averages.sleep_30d) || {};
    const dayTypes = nutritionData.day_types || [];
    const phases = nutritionData.phases_periodized || [];
    const vo2Rows = nutritionData.vo2_and_pace_projection || [];
    const scienceCards = nutritionData.science_explainer || [];
    const decisionRows = nutritionData.decision_algorithm_14d || [];
    const rules = nutritionData.supplements_and_rules || [];
    const phase0Items = nutritionData.phase0_checklist || [];
    const flatOption = nutritionData.flat_option || null;

    const mergedWeights = getMergedWeightEntries(fl.weight_history || []);
    const wStats = computeWeightMetrics(mergedWeights, fl.current_weight_kg || bio.start_weight_kg || 100.4);
    const currentW = wStats.avg7d;
    const targetW = fl.target_weight_kg || bio.target_weight_kg || 86.5;
    const ffmEst = fl.estimated_ffm_kg || bio.estimated_ffm_kg || 73.0;
    const bfEst = Number((100 * (1 - ffmEst / Math.max(currentW, 50))).toFixed(1));
    const kgToGo = Number(Math.max(0, currentW - targetW).toFixed(1));

    // Auto-select today's matching day type on first render
    if (!selectedNutriDayTypeId && dayTypes.length) {
      const todayDay = ((garminData && garminData.current_week_plan && garminData.current_week_plan.days) || []).find(
        (d) => d.is_today
      );
      if (todayDay) {
        let match = null;
        if (todayDay.day_index === 5) {
          match = dayTypes.find((dt) => dt.id === "run_weekend");
        } else if (todayDay.modality === "strength") {
          match = dayTypes.find((dt) => dt.id === "gym");
        } else if (todayDay.modality === "running") {
          match = dayTypes.find((dt) => dt.id === "run_weekday");
        } else {
          match = dayTypes.find((dt) => dt.id === "rest");
        }
        selectedNutriDayTypeId = match ? match.id : dayTypes[0].id;
      } else {
        selectedNutriDayTypeId = dayTypes[0].id;
      }
    }

    // 0. Hero Briefing Banner
    const st = fl.status || {
      badge: "amber",
      headline: "Fase 0 · Semana de Reseteo (Sueño & VFC) antes de Déficit Fuerte",
      detail:
        "Estabiliza tu sueño ≥ 7h y registra tu peso diario 7 días antes de activar el déficit de 2.286 kcal/día."
    };
    const stBadgeEl = document.getElementById("fl-status-badge");
    if (stBadgeEl) {
      stBadgeEl.className = `briefing-badge ${st.badge === "green" ? "green" : st.badge === "red" ? "red" : "amber"}`;
      stBadgeEl.textContent = `● ${
        st.phase_code === "RESET"
          ? "Semáforo Definición: Fase 0 (Reseteo Sueño & VFC)"
          : st.phase_code === "ACTIVE"
          ? "Semáforo Definición: Luz Verde · Déficit Activo"
          : "Semáforo Definición: Déficit Moderado Adaptado"
      }`;
    }
    const stHeadEl = document.getElementById("fl-status-headline");
    if (stHeadEl) stHeadEl.textContent = st.headline || "Plan de Pérdida de Grasa Personalizado";
    const stDetEl = document.getElementById("fl-status-detail");
    if (stDetEl) stDetEl.textContent = st.detail || "";

    const wBoxLabel = document.getElementById("fl-weight-box-label");
    const wBoxNum = document.getElementById("fl-weight-box-num");
    const wBoxSub = document.getElementById("fl-weight-box-sub");
    if (wBoxLabel) wBoxLabel.textContent = wStats.count7d > 1 ? `Media 7d (${wStats.count7d} reg.)` : "Peso Actual";
    if (wBoxNum) wBoxNum.textContent = `${currentW.toFixed(1)} kg`;
    if (wBoxSub) {
      wBoxSub.textContent = `Meta ${targetW} kg (-${kgToGo} kg · ~${bfEst}% grasa est.)`;
    }

    // 0b. KPIs Grid
    const kpiEl = document.getElementById("nutrition-kpis-grid");
    if (kpiEl) {
      const bmrPure = fl.bmr_mifflin_kcal || bio.bmr_mifflin_kcal || 1950;
      const garminRest = fl.garmin_resting_median_kcal || bio.garmin_resting_kcal || 2379;
      const restRatio = fl.garmin_resting_ratio || bio.garmin_resting_ratio || 1.22;
      const garminTot = fl.garmin_total_mean_kcal || bio.garmin_avg_tdee_kcal || 2675;
      const steps6m = fl.steps_mean_6m || 10845;
      const steps7d = fl.steps_mean_7d || steps6m;
      const stepsPct = fl.steps_ge10k_pct_6m ?? 54;
      const sleep30h = sleep30.mean_hours ?? 6.33;
      const sleep30pct = sleep30.ge7h_pct ?? 23;
      const sleep30bed = sleep30.mean_bedtime || "01:30";
      const vo2Now = fl.vo2max_latest || 43.2;

      const kpis = [
        {
          label: "Peso Actual → Meta Final",
          value: `${currentW.toFixed(1)} → ${targetW} kg`,
          sub: `Hito intermedio 90 kg · FFM est. ~${ffmEst} kg (${bfEst}% grasa)`,
          subClass: "pos"
        },
        {
          label: "TMB Pura vs Garmin Resting",
          value: `${bmrPure} vs ${garminRest} kcal`,
          sub: `Garmin = ${restRatio}× TMB basal · Media 6M: ${garminTot} kcal`,
          subClass: ""
        },
        {
          label: "Proteína Blindada / Media",
          value: `${bio.protein_target_g || 185} g · 2.286 kcal`,
          sub: `2.5 g/kg FFM · Déficit -550 a -600 kcal/día (~0.55 kg/sem)`,
          subClass: "pos"
        },
        {
          label: "NEAT Pasos (Suelo ≥ 10k)",
          value: `${steps6m.toLocaleString("es-ES")} /día`,
          sub: `7d: ${steps7d.toLocaleString("es-ES")} · Solo ${stepsPct}% días ≥10k · Dom: ${(fl.steps_sunday_mean || 12689).toLocaleString("es-ES")}`,
          subClass: steps7d >= 10000 ? "pos" : "warn"
        },
        {
          label: "Alerta Sueño (Últ. 30d)",
          value: `${sleep30h} h (${sleep30pct}% ≥7h)`,
          sub: `Acost. media ${sleep30bed} · Meta: ≥70% noches ≥7h y ≤00:15`,
          subClass: sleep30pct >= 65 ? "pos" : "warn"
        },
        {
          label: "Impacto VO2máx & 10K",
          value: `${vo2Now} → ~${((vo2Now * (fl.current_weight_kg || 100.4)) / 86.0).toFixed(1)}`,
          sub: `Motor ${fl.vo2max_abs_l_min || 4.34} L/min · 10K Sub-50' · -40 kg/paso`,
          subClass: "pos"
        }
      ];

      kpiEl.innerHTML = kpis
        .map(
          (k) => `
        <div class="metric-tile">
          <div class="metric-label"><span>${escapeHtml(k.label)}</span></div>
          <div class="metric-value">${escapeHtml(k.value)}</div>
          <div class="metric-sub ${k.subClass}">${escapeHtml(k.sub)}</div>
        </div>
      `
        )
        .join("");
    }

    // 1. Interactive Weight & Waist Tracker
    const trackerEl = document.getElementById("fl-weight-tracker-box");
    if (trackerEl) {
      const todayIso =
        (garminData && garminData.morning_check_in && garminData.morning_check_in.date) ||
        new Date().toISOString().slice(0, 10);
      const rateTxt =
        wStats.weeklyRateKg != null
          ? `${wStats.weeklyRateKg > 0 ? "+" : ""}${wStats.weeklyRateKg.toFixed(2)} kg/sem`
          : "Registra ≥ 2 sem";
      const rateCls =
        wStats.weeklyRateKg == null
          ? ""
          : wStats.weeklyRateKg <= -0.4 && wStats.weeklyRateKg >= -0.8
          ? "pos"
          : "warn";

      const recentRows = mergedWeights
        .slice()
        .reverse()
        .slice(0, 8)
        .map(
          (e) => `
          <div class="fl-history-row">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="mono" style="color:var(--text-secondary);">${escapeHtml(e.date)}</span>
              <span class="modality-tag ${e.source === "garmin" ? "mod-running" : "mod-strength"}">${
            e.source === "garmin" ? "Garmin" : "Manual"
          }</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <strong class="mono">${e.weight_kg != null ? `${e.weight_kg.toFixed(1)} kg` : "—"}</strong>
              ${
                e.waist_cm != null
                  ? `<span class="mono" style="color:var(--accent-garmin);">${e.waist_cm.toFixed(1)} cm</span>`
                  : ""
              }
              ${
                e.source === "manual"
                  ? `<button type="button" class="fl-history-del" data-del-wdate="${escapeHtml(
                      e.date
                    )}" title="Borrar registro manual">✕</button>`
                  : ""
              }
            </div>
          </div>
        `
        )
        .join("");

      trackerEl.innerHTML = `
        <form id="fl-weight-form" class="fl-form-row">
          <div class="fl-input-group">
            <label for="fl-in-date">Fecha</label>
            <input id="fl-in-date" type="date" class="fl-input" value="${escapeHtml(todayIso)}" required />
          </div>
          <div class="fl-input-group">
            <label for="fl-in-weight">Peso (kg)</label>
            <input id="fl-in-weight" type="number" step="0.1" min="50" max="180" class="fl-input" placeholder="${currentW.toFixed(1)}" />
          </div>
          <div class="fl-input-group">
            <label for="fl-in-waist">Cintura (cm)</label>
            <input id="fl-in-waist" type="number" step="0.5" min="60" max="160" class="fl-input" placeholder="Ombligo" />
          </div>
          <button type="submit" class="btn-primary" style="height:38px;">Guardar</button>
        </form>

        <div class="fl-stats-strip">
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Media Móvil 7d</div>
            <div class="fl-mini-stat-val">${wStats.avg7d.toFixed(1)} kg</div>
            <div class="fl-mini-stat-sub">${wStats.count7d} registro(s) · Últ: ${escapeHtml(wStats.latestDate || "—")}</div>
          </div>
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Ritmo Semanal</div>
            <div class="fl-mini-stat-val ${rateCls}">${escapeHtml(rateTxt)}</div>
            <div class="fl-mini-stat-sub">Meta óptima: -0.50 a -0.60</div>
          </div>
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Cintura (Ombligo)</div>
            <div class="fl-mini-stat-val">${wStats.latestWaist != null ? `${wStats.latestWaist.toFixed(1)} cm` : "Sin medir"}</div>
            <div class="fl-mini-stat-sub">${
              wStats.waistDelta != null
                ? `Cambio: ${wStats.waistDelta > 0 ? "+" : ""}${wStats.waistDelta} cm`
                : "Mide el lunes en ayunas"
            }</div>
          </div>
        </div>

        <div class="fl-history-list">${recentRows}</div>
      `;

      const form = document.getElementById("fl-weight-form");
      if (form) {
        form.addEventListener("submit", (ev) => {
          ev.preventDefault();
          const dVal = document.getElementById("fl-in-date").value;
          const wRaw = document.getElementById("fl-in-weight").value;
          const cRaw = document.getElementById("fl-in-waist").value;
          const wNum = wRaw !== "" ? parseFloat(wRaw) : null;
          const cNum = cRaw !== "" ? parseFloat(cRaw) : null;
          if (!dVal || (wNum == null && cNum == null)) return;
          manualWeightLogs = manualWeightLogs.filter((x) => x.date !== dVal);
          manualWeightLogs.push({ date: dVal, weight_kg: wNum, waist_cm: cNum });
          saveJsonStorage(WEIGHT_LOG_KEY, manualWeightLogs);
          renderNutritionTab(garminData);
        });
      }
      trackerEl.querySelectorAll("[data-del-wdate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dDel = btn.getAttribute("data-del-wdate");
          manualWeightLogs = manualWeightLogs.filter((x) => x.date !== dDel);
          saveJsonStorage(WEIGHT_LOG_KEY, manualWeightLogs);
          renderNutritionTab(garminData);
        });
      });
    }

    // 2. Sleep Impact Table + Phase 0 Checklist
    const sleepBox = document.getElementById("fl-sleep-impact-box");
    if (sleepBox) {
      const si = fl.sleep_impact || {};
      const g7 = si.ge7h || { nights: 67, hrv_avg: 52.7, rhr_avg: 45.1, bb_max_avg: 81.4 };
      const l7 = si.lt7h || { nights: 114, hrv_avg: 50.5, rhr_avg: 46.5, bb_max_avg: 69.0 };
      const l6 = si.lt6h || { nights: 47, hrv_avg: 49.5, rhr_avg: 47.0, bb_max_avg: 63.4 };

      sleepBox.innerHTML = `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Sueño (6M)</th>
                <th>Noches</th>
                <th>VFC</th>
                <th>RHR</th>
                <th>Body Battery</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:700; color:var(--accent-run);">≥ 7.0 h</td>
                <td class="mono">${g7.nights}</td>
                <td class="mono">${g7.hrv_avg ?? "—"} ms</td>
                <td class="mono">${g7.rhr_avg ?? "—"} ppm</td>
                <td class="mono" style="color:var(--accent-run); font-weight:700;">${g7.bb_max_avg ?? "—"}/100</td>
              </tr>
              <tr>
                <td style="font-weight:600; color:var(--accent-strength);">&lt; 7.0 h</td>
                <td class="mono">${l7.nights}</td>
                <td class="mono">${l7.hrv_avg ?? "—"} ms</td>
                <td class="mono">${l7.rhr_avg ?? "—"} ppm</td>
                <td class="mono">${l7.bb_max_avg ?? "—"}/100</td>
              </tr>
              <tr>
                <td style="font-weight:700; color:var(--accent-danger);">&lt; 6.0 h</td>
                <td class="mono">${l6.nights}</td>
                <td class="mono">${l6.hrv_avg ?? "—"} ms</td>
                <td class="mono">${l6.rhr_avg ?? "—"} ppm</td>
                <td class="mono" style="color:var(--accent-danger); font-weight:700;">${l6.bb_max_avg ?? "—"}/100 (-18)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="weekly-coach-tip" style="margin-top:8px;">
          ⚠️ <strong>Evidencia clínica (Nedeltcheva 2010):</strong> con idéntico déficit calórico, dormir 5.5 h vs 8.5 h reduce la pérdida de grasa un <strong>55%</strong> y dispara la pérdida de músculo un <strong>60%</strong>.
        </div>
      `;
    }

    const p0El = document.getElementById("fl-phase0-checklist");
    if (p0El) {
      p0El.innerHTML = phase0Items
        .map((it) => {
          const checked = Boolean(phase0DoneMap[it.id]);
          return `
            <div class="fl-check-item ${checked ? "checked" : ""}" data-p0-id="${escapeHtml(it.id)}" role="button" tabindex="0">
              <span class="fl-check-box">${checked ? "✓" : ""}</span>
              <div>
                <div style="font-size:0.83rem; font-weight:700; color:var(--text-primary);">${escapeHtml(it.title)}</div>
                <div style="font-size:0.76rem; color:var(--text-secondary); line-height:1.45; margin-top:2px;">${escapeHtml(it.detail)}</div>
              </div>
            </div>
          `;
        })
        .join("");

      p0El.querySelectorAll("[data-p0-id]").forEach((el) => {
        const toggle = () => {
          const id = el.getAttribute("data-p0-id");
          phase0DoneMap[id] = !phase0DoneMap[id];
          saveJsonStorage(PHASE0_KEY, phase0DoneMap);
          renderNutritionTab(garminData);
        };
        el.addEventListener("click", toggle);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        });
      });
    }

    // 3. Calorie & Macro Cycling Selector + Flat Option Pill
    const flatPillEl = document.getElementById("fl-flat-option-pill");
    if (flatPillEl && flatOption) {
      flatPillEl.innerHTML = `
        <button type="button" class="icon-btn ${showFlatOption ? "active" : ""}" id="btn-toggle-flat-opt" style="${
        showFlatOption ? "border-color:var(--accent-garmin); color:var(--accent-garmin);" : ""
      }">
          ${showFlatOption ? "✓ Viendo Opción Fija (2.250 kcal)" : "Ver Opción Fija: 2.250 kcal/día"}
        </button>
      `;
      const btnFlat = document.getElementById("btn-toggle-flat-opt");
      if (btnFlat) {
        btnFlat.addEventListener("click", () => {
          showFlatOption = !showFlatOption;
          renderNutritionTab(garminData);
        });
      }
    }

    const selectorEl = document.getElementById("nutrition-day-type-selector");
    const activeDay = dayTypes.find((d) => d.id === selectedNutriDayTypeId) || dayTypes[0];

    if (selectorEl && activeDay) {
      selectorEl.innerHTML = dayTypes
        .map((dt) => {
          const isAct = !showFlatOption && dt.id === activeDay.id;
          return `
          <button type="button" class="block-pill ${isAct ? "active" : ""}" data-nutri-day="${escapeHtml(dt.id)}">
            <div class="block-pill-tag">${escapeHtml(dt.badge)}</div>
            <div class="block-pill-name">${escapeHtml(dt.title)}</div>
            <div class="block-pill-meta" style="font-family:var(--font-mono); margin-top:4px;">
              <strong>${dt.target_kcal} kcal</strong> · TDEE ~${dt.garmin_tdee_kcal} · Déficit -${dt.deficit_kcal}
            </div>
          </button>
        `;
        })
        .join("");

      selectorEl.querySelectorAll("[data-nutri-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          showFlatOption = false;
          selectedNutriDayTypeId = btn.getAttribute("data-nutri-day");
          renderNutritionTab(garminData);
        });
      });
    }

    const detailEl = document.getElementById("nutrition-active-day-detail");
    if (detailEl && showFlatOption && flatOption) {
      detailEl.innerHTML = `
        <div style="background:var(--bg-surface); border:1px solid var(--accent-garmin); border-radius:var(--radius-md); padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-garmin); font-weight:700;">OPCIÓN B · SIMPLICIDAD MÁXIMA (LUNES A DOMINGO)</span>
              <h4 style="font-size:1.05rem; font-weight:700; margin-top:2px;">Objetivo Fijo Diario: ${flatOption.target_kcal} kcal todos los días</h4>
            </div>
            <div class="macro-badge-row">
              <span class="macro-pill" style="color:var(--accent-strength);">🔥 ${flatOption.target_kcal} kcal/día</span>
              <span class="macro-pill" style="color:var(--accent-run);">🥩 Proteína: ${flatOption.protein_g} g (33%)</span>
              <span class="macro-pill" style="color:var(--accent-garmin);">🍚 Carbos: ${flatOption.carbs_g} g (40%)</span>
              <span class="macro-pill">🥑 Grasas: ${flatOption.fat_g} g (27%)</span>
              <span class="macro-pill">📉 Déficit: ${escapeHtml(flatOption.deficit_kcal)}</span>
            </div>
          </div>
          <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.5;">
            ${escapeHtml(flatOption.note)} Puedes tomar como base exacta el menú del <strong>Día de Fuerza (2.250 kcal)</strong> y simplemente concentrar un plátano o 2 tortitas de arroz antes de tus carreras.
          </p>
        </div>
      `;
    } else if (detailEl && activeDay) {
      const mealsHtml = (activeDay.meals || [])
        .map(
          (m) => `
        <div class="nutri-meal-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
            <div>
              <div style="font-family:var(--font-mono); font-size:0.73rem; color:var(--accent-garmin); font-weight:700;">
                ${escapeHtml(m.time)}
              </div>
              <div style="font-size:0.96rem; font-weight:700; color:var(--text-primary); margin-top:2px;">
                ${escapeHtml(m.name)}
              </div>
            </div>
            <div style="display:flex; gap:6px; align-items:center; font-family:var(--font-mono); font-size:0.75rem;">
              <span class="modality-tag mod-strength">${m.kcal} kcal</span>
              <span class="modality-tag mod-running">${escapeHtml(m.macros)}</span>
            </div>
          </div>
          <ul style="margin:4px 0 0 18px; font-size:0.83rem; color:var(--text-secondary); line-height:1.55;">
            ${(m.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
          </ul>
        </div>
      `
        )
        .join("");

      detailEl.innerHTML = `
        <div style="background:var(--bg-surface); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:14px 16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-run); font-weight:700;">${escapeHtml(activeDay.badge)}</span>
              <h4 style="font-size:1.02rem; font-weight:700; margin-top:2px;">${escapeHtml(activeDay.title)}</h4>
            </div>
            <div class="macro-badge-row">
              <span class="macro-pill" style="color:var(--accent-strength);">🔥 Meta: ${activeDay.target_kcal} kcal (Déficit -${activeDay.deficit_kcal})</span>
              <span class="macro-pill" style="color:var(--accent-run);">🥩 Proteína: ${activeDay.protein_g} g</span>
              <span class="macro-pill" style="color:var(--accent-garmin);">🍚 Carbos: ${activeDay.carbs_g} g</span>
              <span class="macro-pill">🥑 Grasas: ${activeDay.fat_g} g</span>
              <span class="macro-pill">👟 Pasos: ≥ ${(activeDay.steps_floor || 10000).toLocaleString("es-ES")}</span>
              <span class="macro-pill">💧 Agua: ${activeDay.water_l} L</span>
            </div>
          </div>
          <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.5;">
            <strong>Estrategia del Día:</strong> ${escapeHtml(activeDay.focus)}
          </p>
        </div>

        <div class="panel-grid-2">
          ${mealsHtml}
        </div>
      `;
    }

    // 4. Menú Sin Fricción: Bloques Intercambiables, Menú Semanal & Lista de la Compra
    const modData = nutritionData.modular_menu;
    const modTabsEl = document.getElementById("fl-modular-subtabs");
    const modContentEl = document.getElementById("fl-modular-menu-content");
    if (modData && modTabsEl && modContentEl) {
      const allShopItems = (modData.shopping_list || []).flatMap((a) => a.items || []);
      const boughtCount = allShopItems.filter((it) => Boolean(shoppingDoneMap[it.id])).length;

      const subTabs = [
        { id: "blocks", label: "🧩 Bloques Base (14)" },
        { id: "weekly", label: "📅 Menú Semanal (L–D)" },
        { id: "shopping", label: `🛒 Lista Compra (${boughtCount}/${allShopItems.length})` }
      ];
      modTabsEl.innerHTML = subTabs
        .map(
          (t) => `
          <button type="button" class="icon-btn ${modularSubTab === t.id ? "active" : ""}" data-mod-subtab="${escapeHtml(t.id)}" style="${
            modularSubTab === t.id ? "border-color:var(--accent-garmin); color:var(--accent-garmin);" : ""
          }">${escapeHtml(t.label)}</button>
        `
        )
        .join("");

      modTabsEl.querySelectorAll("[data-mod-subtab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modularSubTab = btn.getAttribute("data-mod-subtab") || "blocks";
          renderNutritionTab(garminData);
        });
      });

      if (modularSubTab === "blocks") {
        const cats = modData.categories || [];
        const visibleCats =
          modularCategoryFilter === "all" ? cats : cats.filter((c) => c.id === modularCategoryFilter);

        const catBarHtml = `
          <div class="fl-cat-bar">
            <button type="button" class="icon-btn ${modularCategoryFilter === "all" ? "active" : ""}" data-mod-cat="all" style="${
          modularCategoryFilter === "all" ? "border-color:var(--accent-run); color:var(--accent-run);" : ""
        }">Todos (14)</button>
            ${cats
              .map(
                (c) => `
              <button type="button" class="icon-btn ${modularCategoryFilter === c.id ? "active" : ""}" data-mod-cat="${escapeHtml(c.id)}" style="${
                  modularCategoryFilter === c.id ? "border-color:var(--accent-run); color:var(--accent-run);" : ""
                }">${escapeHtml(c.short_label)}</button>
            `
              )
              .join("")}
          </div>
        `;

        const switchesHtml = (modData.day_switches || [])
          .map(
            (sw) => `
            <div class="fl-switch-card">
              <div style="display:flex; justify-content:space-between; gap:6px; align-items:center; margin-bottom:2px;">
                <strong style="color:var(--text-primary);">${escapeHtml(sw.day_type)}</strong>
                <span class="mono" style="color:var(--accent-strength); font-weight:700;">${escapeHtml(sw.kcal)}</span>
              </div>
              <div>${escapeHtml(sw.rule)}</div>
            </div>
          `
          )
          .join("");

        const blocksHtml = visibleCats
          .map(
            (cat) => `
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:6px; border-bottom:1px solid var(--border-subtle); padding-bottom:6px;">
                <h4 style="font-size:0.93rem; font-weight:700; color:var(--text-primary);">${escapeHtml(cat.label)}</h4>
                <span class="mono" style="font-size:0.74rem; color:var(--accent-run); font-weight:700;">Bloque: ${escapeHtml(cat.slot_target)}</span>
              </div>
              <div class="panel-grid-2">
                ${(cat.options || [])
                  .map(
                    (opt) => `
                  <div class="nutri-meal-card">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
                      <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
                        <span class="fl-slot-code">${escapeHtml(opt.code)}</span>
                        <strong style="font-size:0.91rem; color:var(--text-primary);">${escapeHtml(opt.name)}</strong>
                      </div>
                      <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">⏱ ${escapeHtml(opt.prep_min)}</span>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap; font-family:var(--font-mono); font-size:0.73rem;">
                      <span class="modality-tag mod-strength">${opt.kcal} kcal</span>
                      <span class="modality-tag mod-running">${escapeHtml(opt.macros)}</span>
                    </div>
                    <ul style="margin:2px 0 0 18px; font-size:0.81rem; color:var(--text-secondary); line-height:1.5;">
                      ${(opt.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
                    </ul>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
          )
          .join("");

        modContentEl.innerHTML = `
          <div class="fl-formula-banner">
            <div style="font-size:0.8rem; color:var(--text-primary);">
              <strong>Fórmula Diaria Base (0 fricción):</strong> <span class="mono" style="color:var(--accent-run);">${escapeHtml(modData.formula_summary)}</span>
            </div>
            <div class="fl-switch-grid">${switchesHtml}</div>
          </div>
          ${catBarHtml}
          ${blocksHtml}
        `;

        modContentEl.querySelectorAll("[data-mod-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            modularCategoryFilter = btn.getAttribute("data-mod-cat") || "all";
            renderNutritionTab(garminData);
          });
        });
      } else if (modularSubTab === "weekly") {
        const sched = modData.weekly_schedule || [];
        modContentEl.innerHTML = `
          <div class="weekly-coach-tip">
            💡 <strong>Ejemplo cerrado de Lunes a Domingo</strong> usando únicamente tus 14 bloques intercambiables. Puedes cambiar cualquier D1–D3, S1–S3, C1–C4 o N1–N4 entre sí sin recalcular calorías ni macros.
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Meta</th>
                  <th>Desayuno</th>
                  <th>Almuerzo / Pre</th>
                  <th>Comida Base</th>
                  <th>Merienda / Pre</th>
                  <th>Cena Base</th>
                </tr>
              </thead>
              <tbody>
                ${sched
                  .map(
                    (row) => `
                  <tr>
                    <td>
                      <strong>${escapeHtml(row.day)}</strong>
                      <div style="font-size:0.71rem; color:var(--text-muted);">${escapeHtml(row.type)}</div>
                    </td>
                    <td class="mono" style="color:var(--accent-strength); font-weight:700;">${escapeHtml(row.kcal)}</td>
                    <td>${escapeHtml(row.breakfast)}</td>
                    <td style="color:var(--text-secondary);">${escapeHtml(row.snack1)}</td>
                    <td style="font-weight:600;">${escapeHtml(row.lunch)}</td>
                    <td style="color:var(--text-secondary);">${escapeHtml(row.snack2)}</td>
                    <td style="font-weight:600; color:var(--accent-run);">${escapeHtml(row.dinner)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      } else {
        const aisles = modData.shopping_list || [];
        modContentEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:var(--bg-surface); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); padding:10px 12px;">
            <div style="font-size:0.82rem; color:var(--text-secondary);">
              <strong style="color:var(--text-primary);">Lista Semanal Completa (1 persona · 7 días):</strong>
              <span class="mono" style="color:var(--accent-run); font-weight:700;">${boughtCount}/${allShopItems.length}</span> en el carrito (guardado en este dispositivo).
            </div>
            <button type="button" class="icon-btn" id="btn-clear-shopping">Reiniciar carrito</button>
          </div>
          <div class="fl-shop-grid">
            ${aisles
              .map(
                (aisle) => `
              <div class="fl-shop-aisle">
                <strong style="font-size:0.86rem; color:var(--text-primary);">${escapeHtml(aisle.aisle)}</strong>
                ${(aisle.items || [])
                  .map((it) => {
                    const done = Boolean(shoppingDoneMap[it.id]);
                    return `
                    <div class="fl-shop-item ${done ? "checked" : ""}" data-shop-id="${escapeHtml(it.id)}" role="button" tabindex="0">
                      <span class="fl-check-box">${done ? "✓" : ""}</span>
                      <div style="min-width:0;">
                        <div class="fl-shop-name" style="font-size:0.8rem; font-weight:600; color:var(--text-primary);">${escapeHtml(it.name)}</div>
                        <div class="mono" style="font-size:0.71rem; color:var(--text-secondary);">${escapeHtml(it.qty)}</div>
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            `
              )
              .join("")}
          </div>
        `;

        const clearBtn = document.getElementById("btn-clear-shopping");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            shoppingDoneMap = {};
            saveJsonStorage(SHOPPING_DONE_KEY, shoppingDoneMap);
            renderNutritionTab(garminData);
          });
        }
        modContentEl.querySelectorAll("[data-shop-id]").forEach((el) => {
          const toggle = () => {
            const id = el.getAttribute("data-shop-id");
            shoppingDoneMap[id] = !shoppingDoneMap[id];
            saveJsonStorage(SHOPPING_DONE_KEY, shoppingDoneMap);
            renderNutritionTab(garminData);
          };
          el.addEventListener("click", toggle);
          el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          });
        });
      }
    }

    // 5. TDEE Decoder Strip + Science Explainer Cards
    const decoderEl = document.getElementById("fl-tdee-decoder-strip");
    if (decoderEl) {
      const dt = fl.day_type_tdee || {};
      const restB = dt.rest || { days: 84, steps_avg: 9543, garmin_total_avg: 2528, real_tdee_est: 2528 };
      const strB = dt.strength || { days: 46, steps_avg: 10469, garmin_total_avg: 2707, real_tdee_est: 2817 };
      const runB = dt.running || { days: 31, steps_avg: 14989, garmin_total_avg: 3006, real_tdee_est: 3006 };
      decoderEl.innerHTML = `
        <div class="fl-decoder-grid">
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Día Descanso (${restB.days}d reales)</div>
            <div class="fl-mini-stat-val">${restB.garmin_total_avg} kcal</div>
            <div class="fl-mini-stat-sub">${restB.steps_avg.toLocaleString("es-ES")} pasos · Meta dieta: 2.000 kcal</div>
          </div>
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Día Fuerza (${strB.days}d reales)</div>
            <div class="fl-mini-stat-val">${strB.garmin_total_avg} → ~${strB.real_tdee_est} kcal</div>
            <div class="fl-mini-stat-sub">Corregido sesgo FC óptica (${fl.strength_avg_hr || 85.1} ppm) · Dieta: 2.250</div>
          </div>
          <div class="fl-mini-stat">
            <div class="fl-mini-stat-label">Día Carrera (${runB.days}d reales)</div>
            <div class="fl-mini-stat-val">${runB.garmin_total_avg} kcal</div>
            <div class="fl-mini-stat-sub">${runB.steps_avg.toLocaleString("es-ES")} pasos · ~${fl.running_kcal_per_km || 94.5} kcal/km · Z2: ${fl.running_z2_pct || 60.6}%</div>
          </div>
        </div>
      `;
    }

    const sciEl = document.getElementById("fl-science-cards");
    if (sciEl) {
      sciEl.innerHTML = scienceCards
        .map(
          (card, idx) => `
          <details class="fl-science-card" ${idx < 2 ? "open" : ""}>
            <summary class="fl-science-summary">
              <div>
                <div style="font-family:var(--font-mono); font-size:0.7rem; font-weight:700; color:var(--accent-garmin);">${escapeHtml(card.badge)}</div>
                <div style="font-size:0.9rem; font-weight:700; color:var(--text-primary); margin-top:2px;">${escapeHtml(card.title)}</div>
                <div style="font-size:0.78rem; color:var(--text-secondary); margin-top:3px;">${escapeHtml(card.summary)}</div>
              </div>
              <span class="weekly-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="fl-science-body">
              <ul>
                ${(card.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
          </details>
        `
        )
        .join("");
    }

    // 5. Periodized Roadmap (28 weeks with Diet Breaks)
    const phasesEl = document.getElementById("nutrition-phases-list");
    if (phasesEl) {
      phasesEl.innerHTML = phases
        .map((p) => {
          const tagCls =
            p.tag === "RESETEO"
              ? "amber"
              : p.tag === "DIET BREAK"
              ? "sky"
              : p.tag === "META FINAL"
              ? "green"
              : "green";
          return `
          <div class="zone-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
            <div style="display:flex; justify-content:space-between; width:100%; align-items:center; flex-wrap:wrap; gap:6px;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="fl-phase-tag ${tagCls}">${escapeHtml(p.tag || "BLOQUE")}</span>
                <strong style="font-size:0.86rem; color:var(--text-primary);">${escapeHtml(p.phase)}</strong>
              </div>
              <span style="font-family:var(--font-mono); font-size:0.8rem; font-weight:700; color:var(--accent-run);">${escapeHtml(p.weight_range)}</span>
            </div>
            <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-strength);">${escapeHtml(p.kcal_avg)}</div>
            <div style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${escapeHtml(p.running_impact)}</div>
          </div>
        `;
        })
        .join("");
    }

    // 6. VO2max / 10K Projection Table + Rules
    const vo2El = document.getElementById("fl-vo2-projection-table");
    if (vo2El && vo2Rows.length) {
      vo2El.innerHTML = `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Hito</th>
                <th>Peso</th>
                <th>% Grasa</th>
                <th>VO2máx</th>
                <th>10K Est.</th>
                <th>Rodilla</th>
              </tr>
            </thead>
            <tbody>
              ${vo2Rows
                .map(
                  (r, i) => `
                <tr>
                  <td style="font-weight:${i === vo2Rows.length - 1 ? 700 : 600};">${escapeHtml(r.stage)}</td>
                  <td class="mono">${r.weight_kg.toFixed(1)} kg</td>
                  <td class="mono">${escapeHtml(r.bf_est)}</td>
                  <td class="mono" style="color:var(--accent-garmin); font-weight:700;">${escapeHtml(r.vo2_rel)}</td>
                  <td class="mono" style="color:var(--accent-run); font-weight:700;">${escapeHtml(r.time_10k)}</td>
                  <td class="mono" style="color:var(--text-secondary);">${escapeHtml(r.knee_load)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    const rulesEl = document.getElementById("nutrition-rules-list");
    if (rulesEl) {
      rulesEl.innerHTML = rules
        .map(
          (r) => `
        <div class="zone-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
          <strong style="font-size:0.85rem; color:var(--accent-garmin);">${escapeHtml(r.title)}</strong>
          <div style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${escapeHtml(r.detail)}</div>
        </div>
      `
        )
        .join("");
    }

    // 7. 14-Day Decision Algorithm
    const decEl = document.getElementById("fl-decision-algorithm");
    if (decEl) {
      decEl.innerHTML = `
        <div class="fl-decision-grid">
          ${decisionRows
            .map(
              (d) => `
            <div class="fl-decision-row">
              <div style="color:var(--text-primary); font-weight:600;">${escapeHtml(d.condition)}</div>
              <div><span class="fl-phase-tag ${escapeHtml(d.badge || "amber")}">${escapeHtml(d.status)}</span></div>
              <div style="color:var(--text-secondary);">${escapeHtml(d.action)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  let activeGarminData = null;

  function renderAll(data) {
    activeGarminData = data;
    if (data && data.current_week_plan) {
      renderHeaderAndHero(data);
      renderWeekCards(data);
    } else {
      const c = document.getElementById("current-week-cards");
      if (c) {
        c.innerHTML = `<div class="surface-card">No se encontraron datos de la semana actual. Ejecuta <code>scripts/sync_garmin.py</code>.</div>`;
      }
    }
    renderNutritionTab(data);
  }

  function fetchFreshGarminData() {
    if (typeof fetch !== "function" || window.location.protocol === "file:") return;
    fetch(`./data/garmin_data.json?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh) => {
        if (!fresh || !fresh.current_week_plan) return;
        const prevSync = activeGarminData && activeGarminData.metadata && activeGarminData.metadata.last_sync;
        const nextSync = fresh.metadata && fresh.metadata.last_sync;
        if (!activeGarminData || nextSync !== prevSync) {
          window.GARMIN_DATA = fresh;
          renderAll(fresh);
        }
      })
      .catch(() => {
        // fallback silently to bundled window.GARMIN_DATA
      });
  }

  function initFilters() {
    document.querySelectorAll("[data-day-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-day-filter") || "all";
        document.querySelectorAll("[data-day-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        if (activeGarminData) renderWeekCards(activeGarminData);
      });
    });
  }

  function boot() {
    initTheme();
    initViewSwitch();
    initFilters();
    renderAll(window.GARMIN_DATA || null);
    fetchFreshGarminData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
