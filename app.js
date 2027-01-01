(function () {
  "use strict";

  const THEME_KEY = "garmin_hybrid_theme_v2";
  const DONE_KEY = "garmin_hybrid_weekly_done_v1";

  let activeFilter = "all";
  let activeView = "view-week";
  let selectedNutriDayTypeId = null;
  let manualDoneMap = loadManualDone();

  function loadManualDone() {
    try {
      return JSON.parse(localStorage.getItem(DONE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveManualDone() {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(manualDoneMap));
    } catch {
      // ignore storage errors
    }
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

  function renderNutritionTab(garminData) {
    const nutritionData = window.NUTRITION_PLAN_DATA;
    if (!nutritionData) return;
    const bio = nutritionData.biometrics || {};
    const dayTypes = nutritionData.day_types || [];
    const phases = nutritionData.phases_100_to_90 || [];
    const rules = nutritionData.supplements_and_rules || [];

    // Auto-select today's matching day type on first render
    if (!selectedNutriDayTypeId && dayTypes.length) {
      const todayDay = ((garminData && garminData.current_week_plan && garminData.current_week_plan.days) || []).find(
        (d) => d.is_today
      );
      if (todayDay) {
        const match = dayTypes.find((dt) => {
          const id = (dt.id || "").toLowerCase();
          if (todayDay.modality === "strength") return id.includes("gym") || id.includes("fuerza") || id.includes("strength");
          if (todayDay.modality === "running") return id.includes("run") || id.includes("carrera");
          return id.includes("rest") || id.includes("descanso");
        });
        selectedNutriDayTypeId = match ? match.id : dayTypes[0].id;
      } else {
        selectedNutriDayTypeId = dayTypes[0].id;
      }
    }

    const kpiEl = document.getElementById("nutrition-kpis-grid");
    if (kpiEl) {
      const kpis = [
        {
          label: "Peso Actual → Objetivo",
          value: `${bio.start_weight_kg} → ${bio.target_weight_kg} kg`,
          sub: `Meta: -${bio.total_loss_kg} kg de grasa (${bio.weekly_loss_target_kg})`,
          subClass: "pos"
        },
        {
          label: "Metabolismo Basal (Garmin BMR)",
          value: `${bio.garmin_bmr_kcal} kcal/día`,
          sub: `Medido por tu Fenix 8 (33 años · ~${bio.estimated_height_cm} cm)`,
          subClass: ""
        },
        {
          label: "Gasto Real según Día (TDEE)",
          value: `2,520 – 3,150 kcal`,
          sub: `Media 6M Garmin: ${bio.garmin_avg_tdee_kcal} kcal/día`,
          subClass: ""
        },
        {
          label: "Proteína Diaria Blindada",
          value: `200 – 205 g/día`,
          sub: `2.2 g/kg peso objetivo (protege tus 1RM en déficit)`,
          subClass: "pos"
        },
        {
          label: "Ganancia Estimada en 10K",
          value: `-3:30 a -4:00 min`,
          sub: `~2.2 s/km más rápido por cada kg de grasa perdido`,
          subClass: "pos"
        },
        {
          label: "Hidratación Garmin Connect",
          value: `3.4 – 3.8 L/día`,
          sub: `Meta base en tu reloj: 3,378 ml + electrolitos`,
          subClass: ""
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

    const selectorEl = document.getElementById("nutrition-day-type-selector");
    const activeDay = dayTypes.find((d) => d.id === selectedNutriDayTypeId) || dayTypes[0];

    if (selectorEl && activeDay) {
      selectorEl.innerHTML = dayTypes
        .map((dt) => {
          const isAct = dt.id === activeDay.id;
          return `
          <button type="button" class="block-pill ${isAct ? "active" : ""}" data-nutri-day="${escapeHtml(dt.id)}">
            <div class="block-pill-tag">${escapeHtml(dt.badge)}</div>
            <div class="block-pill-name">${escapeHtml(dt.title)}</div>
            <div class="block-pill-meta" style="font-family:var(--font-mono); margin-top:4px;">
              <strong>${dt.target_kcal} kcal</strong> (Gasto Garmin ~${dt.garmin_tdee_kcal} kcal · Déficit -${dt.deficit_kcal} kcal)
            </div>
          </button>
        `;
        })
        .join("");

      selectorEl.querySelectorAll("[data-nutri-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedNutriDayTypeId = btn.getAttribute("data-nutri-day");
          renderNutritionTab(garminData);
        });
      });
    }

    const detailEl = document.getElementById("nutrition-active-day-detail");
    if (detailEl && activeDay) {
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
              <span class="macro-pill" style="color:var(--accent-strength);">🔥 Meta: ${activeDay.target_kcal} kcal (Déficit -${activeDay.deficit_kcal} kcal)</span>
              <span class="macro-pill" style="color:var(--accent-run);">🥩 Proteína: ${activeDay.protein_g} g</span>
              <span class="macro-pill" style="color:var(--accent-garmin);">🍚 Carbos: ${activeDay.carbs_g} g</span>
              <span class="macro-pill">🥑 Grasas: ${activeDay.fat_g} g</span>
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

    const phasesEl = document.getElementById("nutrition-phases-list");
    if (phasesEl) {
      phasesEl.innerHTML = phases
        .map(
          (p) => `
        <div class="zone-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center; flex-wrap:wrap; gap:6px;">
            <strong style="font-size:0.87rem; color:var(--text-primary);">${escapeHtml(p.phase)}</strong>
            <span style="font-family:var(--font-mono); font-size:0.82rem; font-weight:700; color:var(--accent-run);">${escapeHtml(p.weight_range)}</span>
          </div>
          <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-strength);">Ingesta media: ${escapeHtml(p.kcal_avg)}</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${escapeHtml(p.running_impact)}</div>
        </div>
      `
        )
        .join("");
    }

    const rulesEl = document.getElementById("nutrition-rules-list");
    if (rulesEl) {
      rulesEl.innerHTML = rules
        .map(
          (r) => `
        <div class="zone-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
          <strong style="font-size:0.86rem; color:var(--accent-garmin);">${escapeHtml(r.title)}</strong>
          <div style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${escapeHtml(r.detail)}</div>
        </div>
      `
        )
        .join("");
    }
  }

  function initFilters(data) {
    document.querySelectorAll("[data-day-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-day-filter") || "all";
        document.querySelectorAll("[data-day-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderWeekCards(data);
      });
    });
  }

  function boot() {
    initTheme();
    initViewSwitch();
    const data = window.GARMIN_DATA;
    if (data && data.current_week_plan) {
      renderHeaderAndHero(data);
      renderWeekCards(data);
      initFilters(data);
    } else {
      const c = document.getElementById("current-week-cards");
      if (c) {
        c.innerHTML = `<div class="surface-card">No se encontraron datos de la semana actual. Ejecuta <code>scripts/sync_garmin.py</code>.</div>`;
      }
    }
    renderNutritionTab(data);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
