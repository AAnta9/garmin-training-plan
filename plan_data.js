/**
 * Configuración de 1RM (Repetición Máxima) y Plan de Entrenamiento Híbrido Dinámico (12 Semanas).
 * Distribución optimizada para protección articular de rodilla y corrección de asimetría Pierna Derecha (Protocolo 4:2):
 * - Lunes (13:30): Gimnasio 1 · Pierna Unilateral Correctiva 4:2 (Lower) -> 53.5h antes de correr el Miércoles y >100h antes del Viernes/Sábado.
 * - Martes (13:30): Gimnasio 2 · Torso A (Upper A)
 * - Miércoles (19:00): Carrera 1 · Rodaje Z2
 * - Jueves (13:30): Gimnasio 3 · Torso B (Upper B)
 * - Viernes (19:00): Carrera 2 · Calidad / Ritmo
 * - Sábado (09:00): Carrera 3 · Tirada Larga Z2
 * - Domingo: Descanso Total
 */

window.DEFAULT_1RM_CONFIG = [
  {
    "key": "bench",
    "name": "Press Banca Barra (Bench Press)",
    "category": "Tren Superior A (Martes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 120,
    "cat_id": 0,
    "name_id": 1,
    "category_key": "BENCH_PRESS",
    "exercise_key": "BARBELL_BENCH_PRESS",
    "title_es": "Press de banca con barra",
    "rest_sec": 120,
    "note": "Barra olímpica + discos (redondeo a 2.5 kg)"
  },
  {
    "key": "squat",
    "name": "Sentadilla Trasera Barra (Back Squat)",
    "category": "Tren Inferior (Lunes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 130,
    "cat_id": 28,
    "name_id": 6,
    "category_key": "SQUAT",
    "exercise_key": "BARBELL_BACK_SQUAT",
    "title_es": "Sentadilla trasera con barra",
    "rest_sec": 150,
    "note": "Barra olímpica + discos (redondeo a 2.5 kg)"
  },
  {
    "key": "deadlift",
    "name": "Peso Muerto Convencional (Deadlift)",
    "category": "Tren Inferior (Lunes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 160,
    "cat_id": 8,
    "name_id": 0,
    "category_key": "DEADLIFT",
    "exercise_key": "BARBELL_DEADLIFT",
    "title_es": "Peso muerto con barra",
    "rest_sec": 150,
    "note": "Barra olímpica + discos (redondeo a 2.5 kg)"
  },
  {
    "key": "rdl",
    "name": "Peso Muerto Rumano (RDL)",
    "category": "Tren Inferior (Lunes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 140,
    "cat_id": 8,
    "name_id": 23,
    "category_key": "DEADLIFT",
    "exercise_key": "ROMANIAN_DEADLIFT",
    "title_es": "Peso muerto rumano",
    "rest_sec": 105,
    "note": "Cadena posterior / isquios (redondeo a 2.5 kg)"
  },
  {
    "key": "ohp",
    "name": "Press Militar Barra de Pie (OHP)",
    "category": "Tren Superior A/B (Martes y Jueves)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 65,
    "cat_id": 24,
    "name_id": 25,
    "category_key": "SHOULDER_PRESS",
    "exercise_key": "MILITARY_PRESS",
    "title_es": "Press militar con barra",
    "rest_sec": 105,
    "note": "Empuje vertical estricto (redondeo a 2.5 kg)"
  },
  {
    "key": "incline_db",
    "name": "Press Inclinado Mancuernas (por mano)",
    "category": "Tren Superior B (Jueves)",
    "unit": "kg/manc",
    "step": 1,
    "default_1rm": 40,
    "cat_id": 0,
    "name_id": 9,
    "category_key": "BENCH_PRESS",
    "exercise_key": "INCLINE_DUMBBELL_BENCH_PRESS",
    "title_es": "Press inclinado con mancuernas",
    "rest_sec": 90,
    "note": "Peso de cada mancuerna individual"
  },
  {
    "key": "row_db",
    "name": "Remo con Mancuerna Unilateral",
    "category": "Tren Superior A/B (Martes y Jueves)",
    "unit": "kg/manc",
    "step": 1,
    "default_1rm": 40,
    "cat_id": 23,
    "name_id": 2,
    "category_key": "ROW",
    "exercise_key": "DUMBBELL_ROW",
    "title_es": "Remo con mancuerna",
    "rest_sec": 75,
    "note": "Peso de la mancuerna en remo a una mano"
  },
  {
    "key": "row_bar",
    "name": "Remo con Barra / Polea Baja",
    "category": "Tren Superior A/B (Martes y Jueves)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 90,
    "cat_id": 23,
    "name_id": 45,
    "category_key": "ROW",
    "exercise_key": "BARBELL_ROW",
    "title_es": "Remo con barra",
    "rest_sec": 90,
    "note": "Tracción horizontal con barra o polea"
  },
  {
    "key": "pullup_load",
    "name": "Dominadas (Lastre Máximo 1RM)",
    "category": "Tren Superior A/B (Martes y Jueves)",
    "unit": "kg lastre",
    "step": 1.25,
    "default_1rm": 20,
    "cat_id": 21,
    "name_id": 38,
    "category_key": "PULL_UP",
    "exercise_key": "PULL_UP",
    "title_es": "Dominadas",
    "rest_sec": 105,
    "note": "Kg extra en cinturón para 1 repetición máxima (0 = solo peso corporal)"
  },
  {
    "key": "split_squat_db",
    "name": "Split Squat Búlgaro (por mancuerna)",
    "category": "Tren Inferior (Lunes)",
    "unit": "kg/manc",
    "step": 1,
    "default_1rm": 35,
    "cat_id": 17,
    "name_id": 27,
    "category_key": "LUNGE",
    "exercise_key": "FRONT_FOOT_ELEVATED_DUMBBELL_SPLIT_SQUAT",
    "title_es": "Sentadilla búlgara con mancuerna",
    "rest_sec": 75,
    "note": "Peso de cada mancuerna en zancada búlgara"
  },
  {
    "key": "hip_thrust",
    "name": "Puente de Glúteo / Hip Thrust Barra",
    "category": "Tren Inferior (Lunes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 90,
    "cat_id": 10,
    "name_id": 0,
    "category_key": "HIP_RAISE",
    "exercise_key": "BARBELL_HIP_THRUST_ON_FLOOR",
    "title_es": "Hip Thrust con barra",
    "rest_sec": 90,
    "note": "Extensión de cadera pesada"
  },
  {
    "key": "soleus",
    "name": "Elevación de Sóleo Sentado (Máquina)",
    "category": "Protección Aquiles (Lunes)",
    "unit": "kg",
    "step": 2.5,
    "default_1rm": 60,
    "cat_id": 1,
    "name_id": 6,
    "category_key": "CALF_RAISE",
    "exercise_key": "WEIGHTED_SEATED_CALF_RAISE",
    "title_es": "Elevación de gemelos sentado",
    "rest_sec": 60,
    "note": "Carga en máquina de gemelo/sóleo sentado"
  }
];

window.AUX_EXERCISES_CONFIG = {
  "dips": {
    "key": "dips",
    "cat_id": 30,
    "name_id": 2,
    "category_key": "TRICEPS_EXTENSION",
    "exercise_key": "BODY_WEIGHT_DIP",
    "title_es": "Fondos en paralelas",
    "rest_sec": 75,
    "default_weight_kg": 0
  },
  "db_snatch": {
    "key": "db_snatch",
    "cat_id": 18,
    "name_id": 16,
    "category_key": "OLYMPIC_LIFT",
    "exercise_key": "SINGLE_ARM_DUMBBELL_SNATCH",
    "title_es": "Arrancada mancuerna 1 mano",
    "rest_sec": 75,
    "default_weight_kg": 25
  },
  "kb_swing": {
    "key": "kb_swing",
    "cat_id": 10,
    "name_id": 23,
    "category_key": "HIP_RAISE",
    "exercise_key": "KETTLEBELL_SWING",
    "title_es": "Swing con pesa rusa (Kettlebell)",
    "rest_sec": 75,
    "default_weight_kg": 24
  },
  "plank": {
    "key": "plank",
    "cat_id": 19,
    "name_id": 43,
    "category_key": "PLANK",
    "exercise_key": "PLANK",
    "title_es": "Plancha abdominal",
    "rest_sec": 45,
    "default_weight_kg": 0
  },
  "core": {
    "key": "core",
    "cat_id": 5,
    "name_id": 6,
    "category_key": "CORE",
    "exercise_key": "CABLE_CORE_PRESS",
    "title_es": "Press Pallof / Core",
    "rest_sec": 45,
    "default_weight_kg": 0
  },
  "leg_curl": {
    "key": "leg_curl",
    "cat_id": 15,
    "name_id": 1,
    "category_key": "LEG_CURL",
    "exercise_key": "WEIGHTED_LEG_CURL",
    "title_es": "Curl femoral",
    "rest_sec": 75,
    "default_weight_kg": 0
  },
  "knee_raise": {
    "key": "knee_raise",
    "cat_id": 16,
    "name_id": 0,
    "category_key": "LEG_RAISE",
    "exercise_key": "HANGING_KNEE_RAISE",
    "title_es": "Elevación de rodillas colgado",
    "rest_sec": 60,
    "default_weight_kg": 0
  },
  "arm_superset": {
    "key": "arm_superset",
    "cat_id": 7,
    "name_id": 46,
    "category_key": "CURL",
    "exercise_key": "DUMBBELL_BICEPS_CURL",
    "title_es": "Curl de bíceps con mancuernas",
    "rest_sec": 60,
    "default_weight_kg": 0
  },
  "single_leg_press": {
    "key": "single_leg_press",
    "cat_id": 28,
    "name_id": 0,
    "category_key": "SQUAT",
    "exercise_key": "LEG_PRESS",
    "title_es": "Prensa a 1 pierna / Step-Up",
    "rest_sec": 75,
    "default_weight_kg": 50
  },
  "step_up_db": {
    "key": "step_up_db",
    "cat_id": 28,
    "name_id": 32,
    "category_key": "SQUAT",
    "exercise_key": "DUMBBELL_STEP_UP",
    "title_es": "Step-Up / Subida a cajón 1 pierna",
    "rest_sec": 75,
    "default_weight_kg": 16
  },
  "single_leg_extension": {
    "key": "single_leg_extension",
    "cat_id": 28,
    "name_id": 45,
    "category_key": "SQUAT",
    "exercise_key": "PARTIAL_SINGLE_LEG_SQUAT",
    "title_es": "Extensión cuádriceps a 1 pierna",
    "rest_sec": 60,
    "default_weight_kg": 25
  },
  "single_leg_curl": {
    "key": "single_leg_curl",
    "cat_id": 15,
    "name_id": 1,
    "category_key": "LEG_CURL",
    "exercise_key": "WEIGHTED_LEG_CURL",
    "title_es": "Curl femoral a 1 pierna",
    "rest_sec": 60,
    "default_weight_kg": 25
  },
  "single_leg_hip_thrust": {
    "key": "single_leg_hip_thrust",
    "cat_id": 10,
    "name_id": 33,
    "category_key": "HIP_RAISE",
    "exercise_key": "WEIGHTED_SINGLE_LEG_HIP_RAISE_WITH_FOOT_ON_BENCH",
    "title_es": "Hip Thrust / Puente glúteo a 1 pierna",
    "rest_sec": 60,
    "default_weight_kg": 0
  },
  "single_leg_calf": {
    "key": "single_leg_calf",
    "cat_id": 1,
    "name_id": 10,
    "category_key": "CALF_RAISE",
    "exercise_key": "WEIGHTED_SINGLE_LEG_BENT_KNEE_CALF_RAISE",
    "title_es": "Elevación sóleo/gemelo a 1 pierna",
    "rest_sec": 60,
    "default_weight_kg": 25
  },
  "glute_med_band": {
    "key": "glute_med_band",
    "cat_id": 11,
    "name_id": 1,
    "category_key": "HIP_STABILITY",
    "exercise_key": "CLAMSHELL",
    "title_es": "Activacion gluteo medio (Banda)",
    "rest_sec": 45,
    "default_weight_kg": 0
  }
};

window.HYBRID_TRAINING_PLAN = {
  "methodology": {
    "title": "Periodización Híbrida Concurrente — Gimnasio (L-M-J) · Carrera (X-V-S) · Domingo Descanso Total",
    "principles": [
      {
        "name": "Cálculo Dinámico por % de tu 1RM Real",
        "detail": "Todas las sesiones de Lunes (Pierna), Martes (Torso A) y Jueves (Torso B) calculan automáticamente los kilos exactos (redondeados a discos de 2.5 kg en barra y 1 kg en mancuerna) según los 1RM que introduzcas en la pestaña '1RM & Pesos'."
      },
      {
        "name": "Protocolo Correctivo 4:2 Pierna Derecha (Diagnóstico 23 Nov: Déficit Global Derecho ~25–35%)",
        "detail": "El test del Lunes 23 Nov confirmó que la pierna DERECHA presenta un déficit de fuerza y estabilidad del 25–35% frente a la izquierda (Ext. Cuádriceps RIR 0 vs 4, Curl Femoral RIR 1 vs 4, Gemelo 10 vs 15 reps, leve valgo en Búlgara). Eliminamos la Prensa a 1 pierna (dolor rotuliano) y aplicamos volumen 4:2 (4 series Derecha / 2 series Izquierda) empezando siempre por la Derecha."
      },
      {
        "name": "Retorno Progresivo Sin Dolor Rotuliano & Polarización 80/20",
        "detail": "Tras descansar de impacto el Viernes 20 y Sábado 21 Nov por molestia de rodilla, reescalamos la progresión de carrera desde 3.5 km (Sem 1) -> 10.5 km (Sem 2) -> 13.5 km (Sem 3) con cadencia >168 spm (menor estrés femoropatelar) e isométricos analgésicos."
      }
    ]
  },
  "blocks": [
    {
      "id": "block-1",
      "number": 1,
      "name": "Bloque 1: Consolidación Aeróbica & Base Híbrida (75%–85% 1RM)",
      "dates": "16 Nov 2026 – 13 Dic 2026 (Semanas 1 a 4)",
      "focus": "Asimilar el 10K Ponle Freno, resolver la molestia de rodilla de la Semana 1 (0 impacto Vie/Sáb) y reconstruir la base aeróbica en Zona 2 con Pierna los Lunes (53.5h antes de correr el Miércoles y >100h antes del Viernes/Sábado).",
      "target_run_km_range": "3.5 → 13.5 km/sem (Progresión Protegida Rodilla)",
      "target_strength_sessions": "3 sesiones/sem (Lun: Lower · Mar: Upper A · Jue: Upper B)",
      "weeks": [
        {
          "week_number": 1,
          "label": "Semana 1 (Adaptación + Descarga Rodilla Vie/Sáb)",
          "dates": "16 Nov – 22 Nov 2026",
          "phase_type": "Fuerza Base (75–78% 1RM) & Descarga Articular Rodilla",
          "run_km_target": 3.5,
          "strength_sessions_target": 3,
          "coach_note": "Completadas las 3 sesiones de gimnasio y los 3.5 km del miércoles (6:14/km, 143 ppm). Por molestia en la rodilla, anulamos el impacto de carrera del Viernes 20 y Sábado 21 Nov para desinflamar el tendón rotuliano al 100% antes de estrenar el esquema Lunes Pierna / Martes Torso.",
          "days": [
            {
              "id": "b1-w1-d1",
              "day_short": "LUN 16 NOV",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower",
              "title": "Tren Inferior Híbrido — Fuerza Estructural ({squat:0.76} Sentadilla)",
              "duration_min": 50,
              "target_zone": "74–76% 1RM | RIR 2-3",
              "summary": "Día 1 de gimnasio (Lunes): fuerza estructural de pierna, isquios y sóleo al 75% 1RM sin generar agujetas para el rodaje de mañana miércoles.",
              "steps": [
                {
                  "name": "Sentadilla Trasera Barra (Back Squat)",
                  "lift": "squat",
                  "sets": 3,
                  "reps": "4-5",
                  "pct": 0.76,
                  "rir": "RIR 2-3 (subida explosiva)"
                },
                {
                  "name": "Peso Muerto Rumano (RDL)",
                  "lift": "rdl",
                  "sets": 3,
                  "reps": "6",
                  "pct": 0.75,
                  "rir": "RIR 2 (bajada 2s)"
                },
                {
                  "name": "Split Squat Búlgaro",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.7,
                  "rir": "RIR 2"
                },
                {
                  "name": "Elevación de Talones Sentado (Sóleo)",
                  "lift": "soleus",
                  "sets": 4,
                  "reps": "12-15",
                  "pct": 0.72,
                  "rir": "1s pausa arriba"
                },
                {
                  "name": "Plancha Abdominal RKC + Deadbug",
                  "aux_type": "plank",
                  "sets": 3,
                  "reps": 12,
                  "rest_sec": 45,
                  "rir": "40s isométrico / 12 reps",
                  "target": "3 series × 40s (12 reps controladas)"
                }
              ]
            },
            {
              "id": "b1-w1-d2",
              "day_short": "MAR 17 NOV",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Base Empuje & Tirón ({bench:0.78} Banca)",
              "duration_min": 55,
              "target_zone": "75–78% 1RM | RIR 2",
              "completed_in_garmin": true,
              "summary": "Día 2 de gimnasio (Martes): estímulo neural en torso al 78% 1RM dejando descansar las piernas.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "6-8",
                  "pct": 0.78,
                  "rir": "RIR 2"
                },
                {
                  "name": "Dominadas Estrictras (Pull-ups)",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "6-7",
                  "pct": 0,
                  "rir": "Peso Corporal (RIR 2)"
                },
                {
                  "name": "Press Militar Barra de Pie",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.74,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna Unilateral",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "10",
                  "pct": 0.75,
                  "rir": "RIR 2"
                },
                {
                  "name": "Movilidad Torácica & Tobillo",
                  "target": "8 min vuelta a la calma"
                }
              ]
            },
            {
              "id": "b1-w1-d3",
              "day_short": "MIÉ 18 NOV",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Z1/Z2",
              "title": "Rodaje Regenerativo Aeróbico Z2",
              "duration_min": 23,
              "distance_km": 3.5,
              "target_zone": "Z1-Z2 Baja (130 - 144 ppm) | 6:15 - 6:30 /km",
              "summary": "Primera carrera de la semana (Miércoles): rodaje suave de oxigenación tras el día de pierna.",
              "steps": [
                {
                  "name": "Calentamiento dinámico",
                  "target": "5 min caminata rápida + movilidad cadera"
                },
                {
                  "name": "Rodaje Suave Controlado",
                  "target": "3.5 km @ 6:15-6:30/km (FC 132-144 ppm, Cadencia >164 spm)"
                },
                {
                  "name": "Estiramientos suaves sóleo/isquios",
                  "target": "5 min al terminar"
                }
              ]
            },
            {
              "id": "b1-w1-d4",
              "day_short": "JUE 19 NOV",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B — Hombro, Espalda, Fondos & DB Snatch ({ohp:0.82} Militar)",
              "duration_min": 50,
              "target_zone": "76–82% 1RM | RIR 2",
              "summary": "Día 3 de gimnasio (Jueves): cerramos el trabajo de fuerza semanal incluyendo Fondos en Paralelas y Arrancada con Mancuerna a 1 Mano (25 kg) dejando las piernas frescas para viernes y sábado.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "4-5",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "10",
                  "pct": 0.76,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo en Polea / Barra",
                  "lift": "row_bar",
                  "sets": 4,
                  "reps": "8-10",
                  "pct": 0.75,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "7-8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 7-8 reps @ Peso Corporal (RIR 2)"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 25 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 25 kg (explosivas)"
                }
              ]
            },
            {
              "id": "b1-w1-d5",
              "day_short": "VIE 20 NOV",
              "day_name": "Viernes",
              "modality": "rest",
              "modality_label": "Descarga Rodilla · Sin Impacto",
              "title": "Descanso de Carrera — Protocolo Analgésico Tendón Rotuliano",
              "duration_min": 15,
              "distance_km": 0,
              "target_zone": "Cero Impacto · Isometría Analgésica",
              "summary": "Cancelamos los 4.0 km de carrera de hoy viernes por dolor de rodilla. Aplicamos isometría suave de cuádriceps (efecto analgésico tendinoso) y movilidad sin impacto.",
              "steps": [
                {
                  "name": "Carrera Cancelada (Protección Rodilla)",
                  "target": "0 km — Eliminamos impacto para cortar la inflamación a tiempo"
                },
                {
                  "name": "Wall Sit Isométrico (Analgésico Rotuliano)",
                  "target": "4 × 30-40 seg a 60° de flexión (sin llegar a dolor >2/10) rec 90s"
                },
                {
                  "name": "Movilidad Cadera, Tobillo & Foam Roller Cuádriceps/TFL",
                  "target": "10 min liberación miofascial suave (nunca sobre la rótula)"
                }
              ]
            },
            {
              "id": "b1-w1-d6",
              "day_short": "SÁB 21 NOV",
              "day_name": "Sábado",
              "modality": "rest",
              "modality_label": "Descarga Rodilla · Sin Impacto",
              "title": "Descanso de Carrera Sabatino — Recuperación Articular Completa",
              "duration_min": 15,
              "distance_km": 0,
              "target_zone": "Cero Impacto · Activación Glúteo Medio",
              "summary": "Cancelamos los 5.0 km del sábado para encadenar 4 días completos sin impacto de carrera (Jueves a Domingo) y llegar al Lunes 23 Nov con la rodilla limpia.",
              "steps": [
                {
                  "name": "Tirada Cancelada (Protección Rodilla)",
                  "target": "0 km de carrera (si tienes bici estática sin resistencia, 20 min opcionales con dolor 0/10)"
                },
                {
                  "name": "Puente Glúteo + Clamshells / Monster Walk",
                  "target": "3 × 15 reps suaves para activar glúteo medio y estabilizar valgo de rodilla"
                },
                {
                  "name": "Hidratación + Colágeno Hidrolizado (15g) + Vitamina C",
                  "target": "Síntesis de colágeno tendinoso durante el fin de semana"
                }
              ]
            },
            {
              "id": "b1-w1-d7",
              "day_short": "DOM 22 NOV",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso (Recarga Body Battery >80)",
              "summary": "Día fijo de descanso personal y familiar. Tus piernas acumulan 72h sin impacto hasta el martes al mediodía.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento programado · Hidratación y sueño >7.5h"
                }
              ]
            }
          ]
        },
        {
          "week_number": 2,
          "label": "Semana 2 (Test Asimetría Unilateral Izq/Der + Retorno Z2 10.5 km)",
          "dates": "23 Nov – 29 Nov 2026",
          "phase_type": "Evaluación Descompensación Pierna Izq vs Der & Retorno Z2 Sin Series",
          "run_km_target": 10.5,
          "strength_sessions_target": 3,
          "coach_note": "OBJETIVO CLAVE DEL LUNES 23 NOV: Si la rodilla no duele, realizamos la Sesión de Evaluación Unilateral (Izquierda vs Derecha) en los 5 bloques (Búlgara, Prensa 1 Pierna / Step-Up, Extensión Cuádriceps 1 Pierna, Curl Femoral 1 Pierna y Hip Thrust + Sóleo 1 Pierna). Anota en la tarjeta cuántas reps/kilos sientes en la Izquierda vs la Derecha (RIR 2) para ajustar el resto del plan.",
          "days": [
            {
              "id": "b1-w2-d1",
              "day_short": "LUN 23 NOV",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower Unilateral (Test Izq/Der)",
              "title": "Evaluación de Asimetría Unilateral (Izquierda vs Derecha) & Blindaje Rotuliano",
              "duration_min": 55,
              "target_zone": "Test Izq vs Der (RIR 2) · 0 Dolor Rotuliano",
              "summary": "Sesión clave de diagnóstico unilateral (Lunes 13:30, con 53.5h antes de correr el miércoles): evalúa con el mismo peso en cada pierna la diferencia de fuerza, estabilidad de cadera/rodilla y RIR entre tu pierna derecha y tu pierna izquierda. Empieza siempre por el lado de la rodilla sensible y anota los datos abajo.",
              "steps": [
                {
                  "name": "1. Sentadilla Búlgara Unilateral Mancuernas (Test Estabilidad & Glúteo/Cuádriceps)",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.72,
                  "rir": "Test Izq vs Der (RIR 2 · tibia vertical)"
                },
                {
                  "name": "2. Prensa a 1 Pierna / Step-Up Alto en Cajón (Test Empuje Unilateral)",
                  "aux_type": "single_leg_press",
                  "sets": 3,
                  "reps": "10/pierna",
                  "weight_kg": 50,
                  "rest_sec": 75,
                  "rir": "Test Izq vs Der @ 50 kg en Prensa (o 16 kg/manc en Step-Up)",
                  "target": "3 series × 10 reps/pierna (comparar control de valgo Izq vs Der)"
                },
                {
                  "name": "3. Extensión de Cuádriceps a 1 Pierna en Máquina (Test Analítico Cuádriceps/Rótula)",
                  "aux_type": "single_leg_extension",
                  "sets": 3,
                  "reps": "12/pierna",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "Test Izq vs Der · Rango 90°->30° sin dolor + 2s isométrico arriba",
                  "target": "3 series × 12 reps/pierna (pausa 2s arriba · medir % diferencia Izq vs Der)"
                },
                {
                  "name": "4. Curl Femoral a 1 Pierna Sentado/Tumbado (Test Analítico Isquios)",
                  "aux_type": "single_leg_curl",
                  "sets": 3,
                  "reps": "10-12/pierna",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "Test Izq vs Der · Excéntrica 3s (ratio Isquio:Cuádriceps)",
                  "target": "3 series × 10-12 reps/pierna (excéntrica 3s controlada)"
                },
                {
                  "name": "5. Hip Thrust / Puente Glúteo a 1 Pierna (Test Extensión Cadera Unilateral)",
                  "aux_type": "single_leg_hip_thrust",
                  "sets": 3,
                  "reps": "10/pierna",
                  "weight_kg": 15,
                  "rest_sec": 60,
                  "rir": "Test Izq vs Der · 1s pausa arriba con pelvis nivelada",
                  "target": "3 series × 10 reps/pierna"
                },
                {
                  "name": "6. Elevación de Sóleo/Gemelo a 1 Pierna (Test Aquiles & Propulsión)",
                  "aux_type": "single_leg_calf",
                  "sets": 3,
                  "reps": "12-15/pierna",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "Test Izq vs Der · 1s pausa arriba y 2s bajada",
                  "target": "3 series × 12-15 reps/pierna"
                }
              ],
              "completed_in_garmin": true
            },
            {
              "id": "b1-w2-d2",
              "day_short": "MAR 24 NOV",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Progresión 4×5 ({bench:0.82} Banca)",
              "duration_min": 55,
              "target_zone": "80–82% 1RM | RIR 2",
              "summary": "Progresión lineal al 82% 1RM en Press Banca y tracción vertical.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "5",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Dominadas Lastradas / Estrictras",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "6",
                  "pct": 0.5,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "6-8",
                  "pct": 0.78,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.78,
                  "rir": "RIR 2"
                },
                {
                  "name": "Curl Bíceps + Extensión Tríceps",
                  "aux_type": "arm_superset",
                  "sets": 2,
                  "reps": "12",
                  "rest_sec": 60,
                  "rir": "Superserie brazos",
                  "target": "2 superseries × 12 reps"
                }
              ]
            },
            {
              "id": "b1-w2-d3",
              "day_short": "MIÉ 25 NOV",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Test Rodilla Z2",
              "title": "Rodaje Suave de Retorno 3.0 km en Z2 (Llano)",
              "duration_min": 19,
              "distance_km": 3,
              "target_zone": "Z1-Z2 (132 - 146 ppm) | 6:15 - 6:25 /km",
              "summary": "53.5 horas después de la sesión de pierna del lunes: test suave de 3.0 km en terreno 100% llano, sin rectas finales y con cadencia alta (>=168 spm) para reducir un 15% la carga femoropatelar.",
              "steps": [
                {
                  "name": "Activación Pre-Carrera",
                  "target": "4 min movilidad + 2×20s Wall Sit isométrico para activar tendón rotuliano"
                },
                {
                  "name": "Rodaje Continuo Z2 (Sin Strides)",
                  "target": "3.0 km @ 6:15-6:25/km en llano (FC < 146 ppm, pasos cortos y cadencia >=168 spm)"
                },
                {
                  "name": "Regla del Semáforo Rotuliano",
                  "target": "Molestia 0-2/10 que no sube: OK · Si pasa de 3/10: caminar"
                }
              ]
            },
            {
              "id": "b1-w2-d4",
              "day_short": "JUE 26 NOV",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.84} Militar) + Fondos & DB Snatch",
              "duration_min": 50,
              "target_zone": "80–84% 1RM | RIR 1-2",
              "summary": "Tercer y último día de gimnasio de la semana: empuje vertical, press inclinado, fondos en paralelas y arrancada con mancuerna a una mano.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "4",
                  "pct": 0.84,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Banca Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.8,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna Unilateral",
                  "lift": "row_db",
                  "sets": 4,
                  "reps": "8-10",
                  "pct": 0.8,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 4,
                  "reps": "7-8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "4 series × 7-8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 25 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 25 kg (descanso 75s)"
                }
              ]
            },
            {
              "id": "b1-w2-d5",
              "day_short": "VIE 27 NOV",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Base Z2 Protegida",
              "title": "Rodaje Aeróbico Estable 3.5 km en Z2 (Sustituye al Fartlek)",
              "duration_min": 22,
              "distance_km": 3.5,
              "target_zone": "Z2 (135 - 149 ppm) | 6:10 - 6:20 /km",
              "summary": "Más de 100 horas después de hacer pierna el lunes: sustituimos el Fartlek original por 3.5 km aeróbicos estables en Zona 2 para consolidar la tolerancia de la rodilla sin picos de velocidad.",
              "steps": [
                {
                  "name": "Calentamiento articular",
                  "target": "4 min caminata rápida + activación glúteo"
                },
                {
                  "name": "Rodaje Z2 Continuo",
                  "target": "3.5 km @ 6:10-6:20/km (FC 136-149 ppm, cadencia >=168 spm, cero cuestas abajo)"
                }
              ]
            },
            {
              "id": "b1-w2-d6",
              "day_short": "SÁB 28 NOV",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Z2 Controlada",
              "title": "Tirada Sabatina Progresiva 4.0 km en Z2",
              "duration_min": 25,
              "distance_km": 4,
              "target_zone": "Z2 (135 - 150 ppm) | 6:05 - 6:15 /km",
              "summary": "Cerramos la semana del retorno con 4.0 km cómodos a las 09:00 AM (10.5 km semanales en total) antes de tu comida de restaurante y el descanso dominical.",
              "steps": [
                {
                  "name": "Km 1 (Entrada suave)",
                  "target": "1.0 km @ 6:20/km (FC < 140 ppm)"
                },
                {
                  "name": "Km 2 a 4 (Crucero Z2)",
                  "target": "3.0 km @ 6:05-6:15/km (FC 140-150 ppm, zancada corta y reactiva)"
                }
              ]
            },
            {
              "id": "b1-w2-d7",
              "day_short": "DOM 29 NOV",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Día completo de descanso personal. Asimilación de las 6 sesiones de lunes a sábado.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento · Sueño reparador y tiempo libre"
                }
              ]
            }
          ]
        },
        {
          "week_number": 3,
          "label": "Semana 3 (Corrección Pierna Derecha 4:2 + 13.5 km)",
          "dates": "30 Nov – 06 Dic 2026",
          "phase_type": "Protocolo Asimetría Derecha 4:2 (Sin Prensa) & Carrera 13.5 km",
          "run_km_target": 13.5,
          "strength_sessions_target": 3,
          "coach_note": "PROTOCOLO CORRECTIVO (Tras Test 23 Nov): Eliminamos la Prensa a 1 pierna (dolor rotuliano). El Lunes 30 Nov aplicamos volumen 4:2 (4 series Derecha / 2 series Izquierda) en Extensión Cuádriceps, Curl Femoral y Gemelo, Búlgara asistida con mano en rack (0 valgo) e Hip Thrust 1P sin peso buscando extensión completa.",
          "days": [
            {
              "id": "b1-w3-d1",
              "day_short": "LUN 30 NOV",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower Correctivo (4:2 Derecha)",
              "title": "Corrección Asimetría Pierna Derecha (4s DER / 2s IZQ) — Cero Dolor Rotuliano",
              "duration_min": 55,
              "target_zone": "Protocolo 4:2 (Derecha Primero) · RIR 1-2",
              "summary": "Basado en tu test del 23 Nov: eliminamos Prensa a 1 pierna (causó molestia rotuliana) y priorizamos la pierna DERECHA con 4 series vs 2 de mantenimiento en la IZQUIERDA (mismas reps que saque la derecha). En Búlgara, sujeta ligeramente el rack con la mano contraria para anular el valgo.",
              "steps": [
                {
                  "name": "1. Activación Glúteo Medio (Clamshell / Monster Walk con Banda)",
                  "aux_type": "glute_med_band",
                  "sets": 2,
                  "reps": "15/lado",
                  "weight_kg": 0,
                  "rest_sec": 45,
                  "rir": "Foco glúteo medio derecho (anti-valgo)",
                  "target": "2 series × 15 reps/lado antes de cargar"
                },
                {
                  "name": "2. Sentadilla Búlgara Asistida (Mano en Rack · 0 Valgo)",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.72,
                  "rir": "3s DER / 2s IZQ · 1 mancuerna + mano libre en rack para estabilidad total"
                },
                {
                  "name": "3. Extensión de Cuádriceps a 1 Pierna (Prioridad #1 · Sin Dolor)",
                  "aux_type": "single_leg_extension",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "4 series DER (RIR 1-2) / 2 series IZQ · Pausa 2s arriba",
                  "target": "4 series DER × 10-12 reps / 2 series IZQ × 10-12 reps (pausa 2s arriba)"
                },
                {
                  "name": "4. Curl Femoral Sentado a 1 Pierna (Prioridad #2)",
                  "aux_type": "single_leg_curl",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "4 series DER (RIR 1-2) / 2 series IZQ · Excéntrica 3s",
                  "target": "4 series DER × 10-12 reps / 2 series IZQ × 10-12 reps (excéntrica 3s)"
                },
                {
                  "name": "5. Hip Thrust a 1 Pierna Sin Peso (Bloqueo Extensión Cadera)",
                  "aux_type": "single_leg_hip_thrust",
                  "sets": 3,
                  "reps": "10-12",
                  "weight_kg": 0,
                  "rest_sec": 60,
                  "rir": "Peso Corporal · 3s DER / 2s IZQ · Pausa 2s en extensión TOTAL arriba",
                  "target": "3 series DER / 2 series IZQ × 10-12 reps @ Peso Corporal (extensión completa arriba)"
                },
                {
                  "name": "6. Elevación de Gemelo / Sóleo a 1 Pierna (Prioridad #3)",
                  "aux_type": "single_leg_calf",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "4 series DER (objetivo subir de 10 -> 13+ reps) / 2 series IZQ",
                  "target": "4 series DER × 10-12 reps / 2 series IZQ × 10-12 reps (1s pausa arriba)"
                }
              ]
            },
            {
              "id": "b1-w3-d2",
              "day_short": "MAR 01 DIC",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Intensidad 4×4 ({bench:0.85} Banca)",
              "duration_min": 55,
              "target_zone": "85% 1RM | RIR 1-2",
              "summary": "Trabajo pesado al 85% de tu 1RM en Press Banca y tracción.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "4",
                  "pct": 0.85,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Dominadas Lastradas / Estrictras",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "5-6",
                  "pct": 0.65,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "6",
                  "pct": 0.8,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna Unilateral",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.82,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b1-w3-d3",
              "day_short": "MIÉ 02 DIC",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 3.5 km en Z2",
              "duration_min": 22,
              "distance_km": 3.5,
              "target_zone": "Z2 (135 - 150 ppm) | 6:05 - 6:15 /km",
              "summary": "Rodaje aeróbico fluido tras la sesión de pierna del martes.",
              "steps": [
                {
                  "name": "Rodaje Z2",
                  "target": "3.5 km @ 6:05-6:15/km (FC < 150 ppm, cadencia >=168 spm)"
                }
              ]
            },
            {
              "id": "b1-w3-d4",
              "day_short": "JUE 03 DIC",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B — Pico Bloque 1 ({ohp:0.86} Militar) + Fondos & DB Snatch",
              "duration_min": 52,
              "target_zone": "82–86% 1RM | RIR 1-2",
              "summary": "Sesión fuerte de torso cerrando los 3 días de gimnasio de la semana con Fondos y Arrancada con Mancuerna a 1 Mano.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "3-4",
                  "pct": 0.86,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 4,
                  "reps": "8",
                  "pct": 0.84,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 4,
                  "reps": "8",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 4,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 1-2)",
                  "target": "4 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 25 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 25 kg (explosivas)"
                }
              ]
            },
            {
              "id": "b1-w3-d5",
              "day_short": "VIE 04 DIC",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Fartlek Suave",
              "title": "Fartlek Controlado 4 × (2 min Z3 + 2 min Z1)",
              "duration_min": 28,
              "distance_km": 4.5,
              "target_zone": "Z3-Z4 (155 - 163 ppm) | 5:10 - 5:20 /km",
              "summary": "Con más de 100 horas de recuperación desde la pierna del lunes, introducimos 4 cambios suaves a ritmo Z3 (5:20-5:25/km) sin forzar la articulación.",
              "steps": [
                {
                  "name": "Calentamiento Z1/Z2",
                  "target": "1.2 km suaves @ 6:15/km"
                },
                {
                  "name": "4 Cambios Controlados Z3",
                  "target": "4 × [2 min @ 5:20-5:25/km (FC 154-160 ppm) + 2 min trote @ 6:30/km]"
                },
                {
                  "name": "Enfriamiento Z1",
                  "target": "0.7 km suaves"
                }
              ]
            },
            {
              "id": "b1-w3-d6",
              "day_short": "SÁB 05 DIC",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga Z2",
              "title": "Tirada Sabatina 5.5 km en Z2",
              "duration_min": 34,
              "distance_km": 5.5,
              "target_zone": "Z2 (138 - 153 ppm) | 5:55 - 6:15 /km",
              "summary": "Tu tirada aeróbica más larga del Bloque 1 sabiendo que mañana domingo tienes descanso total.",
              "steps": [
                {
                  "name": "Km 1 a 4 (Z2 Pura)",
                  "target": "4.0 km @ 6:10/km (FC 138-149 ppm)"
                },
                {
                  "name": "Km 4 a 5.5 (Z2 Estable)",
                  "target": "1.5 km @ 5:58-6:05/km (FC < 152 ppm)"
                }
              ]
            },
            {
              "id": "b1-w3-d7",
              "day_short": "DOM 06 DIC",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Supercompensación",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Descanso completo tras completar las 6 sesiones de la semana pico del Bloque 1.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Cero entrenamiento · Recuperación muscular y articular"
                }
              ]
            }
          ]
        },
        {
          "week_number": 4,
          "label": "Semana 4 (Descarga 3:1 · 70–75% 1RM)",
          "dates": "07 Dic – 13 Dic 2026",
          "phase_type": "Supercompensación & Descarga (70–75% 1RM · -25% Volumen)",
          "run_km_target": 12,
          "strength_sessions_target": 3,
          "coach_note": "Semana de descarga del Bloque 1: mantienes Lunes, Martes y Jueves de gimnasio al 70–75% 1RM con mitad de series (RIR 3-4) para supercompensar.",
          "days": [
            {
              "id": "b1-w4-d1",
              "day_short": "LUN 07 DIC",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Descarga Lower Correctivo",
              "title": "Tren Inferior — Descarga Unilateral & Control Progreso Pierna Derecha",
              "duration_min": 42,
              "target_zone": "Descarga 3:1 · Control Asimetría",
              "summary": "Bajamos volumen total manteniendo el foco en la pierna derecha (3s DER / 2s IZQ) y comprobando si la extensión de cuádriceps y gemelo derecho ya se acercan a la izquierda.",
              "steps": [
                {
                  "name": "Activación Glúteo Medio (Banda)",
                  "aux_type": "glute_med_band",
                  "sets": 2,
                  "reps": "15/lado",
                  "weight_kg": 0,
                  "rest_sec": 45,
                  "rir": "Estabilidad cadera derecha",
                  "target": "2 series × 15 reps/lado"
                },
                {
                  "name": "Sentadilla Búlgara Asistida (Mano en Rack)",
                  "lift": "split_squat_db",
                  "sets": 2,
                  "reps": "8/pierna",
                  "pct": 0.68,
                  "rir": "RIR 3 · Control alineación rodilla"
                },
                {
                  "name": "Extensión de Cuádriceps a 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "3s DER / 2s IZQ · Pausa 2s arriba",
                  "target": "3 series DER / 2 series IZQ × 12 reps"
                },
                {
                  "name": "Curl Femoral Sentado a 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "3s DER / 2s IZQ · Excéntrica 3s",
                  "target": "3 series DER / 2 series IZQ × 12 reps"
                },
                {
                  "name": "Hip Thrust a 1 Pierna Sin Peso",
                  "aux_type": "single_leg_hip_thrust",
                  "sets": 2,
                  "reps": "12",
                  "weight_kg": 0,
                  "rest_sec": 60,
                  "rir": "Peso Corporal · Extensión completa 2s",
                  "target": "2 series × 12 reps/pierna @ Peso Corporal"
                },
                {
                  "name": "Elevación de Gemelo / Sóleo a 1 Pierna",
                  "aux_type": "single_leg_calf",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "3s DER / 2s IZQ",
                  "target": "3 series DER / 2 series IZQ × 12 reps"
                }
              ]
            },
            {
              "id": "b1-w4-d2",
              "day_short": "MAR 08 DIC",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Descarga Upper A",
              "title": "Tren Superior A — Descarga Neural ({bench:0.75} Banca)",
              "duration_min": 40,
              "target_zone": "72–75% 1RM | RIR 3",
              "summary": "Mantenemos velocidad de barra al 75% 1RM reduciendo las series a la mitad.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.75,
                  "rir": "RIR 3 (rápidas)"
                },
                {
                  "name": "Dominadas Estrictras",
                  "lift": "pullup_load",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0,
                  "rir": "Peso Corporal (RIR 3)"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 2,
                  "reps": "6",
                  "pct": 0.72,
                  "rir": "RIR 3"
                },
                {
                  "name": "Remo con Mancuerna",
                  "lift": "row_db",
                  "sets": 2,
                  "reps": "10",
                  "pct": 0.7,
                  "rir": "RIR 3"
                }
              ]
            },
            {
              "id": "b1-w4-d3",
              "day_short": "MIÉ 09 DIC",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Fácil 3.5 km",
              "duration_min": 22,
              "distance_km": 3.5,
              "target_zone": "Z2 Baja (135 - 146 ppm)",
              "summary": "Comprueba cómo ha bajado tu FC a 6:05/km respecto a la Semana 1.",
              "steps": [
                {
                  "name": "Rodaje Z2",
                  "target": "3.5 km @ 6:05/km observando eficiencia cardíaca"
                }
              ]
            },
            {
              "id": "b1-w4-d4",
              "day_short": "JUE 10 DIC",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Descarga Upper B",
              "title": "Tren Superior B — Bombeo, Fondos & DB Snatch ({incline_db:0.72})",
              "duration_min": 38,
              "target_zone": "70–72% 1RM | RIR 3",
              "summary": "Sesión ligera y técnica cerrando el gimnasio de la semana.",
              "steps": [
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.72,
                  "rir": "RIR 3"
                },
                {
                  "name": "Remo en Polea / Barra",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "10",
                  "pct": 0.7,
                  "rir": "RIR 3"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 2,
                  "reps": "6",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 3)",
                  "target": "2 series × 6 reps @ Peso Corporal (RIR 3)"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (Activación)",
                  "aux_type": "db_snatch",
                  "sets": 2,
                  "reps": "10",
                  "weight_kg": 22.5,
                  "rest_sec": 75,
                  "rir": "5/brazo explosivas @ 22.5 kg",
                  "target": "2 series × 10 reps (5/brazo) @ 22.5 kg"
                }
              ]
            },
            {
              "id": "b1-w4-d5",
              "day_short": "VIE 11 DIC",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Chispa",
              "title": "Activación de Ritmo 4 × 400m Fluidos",
              "duration_min": 25,
              "distance_km": 4,
              "target_zone": "Z2 + Toques Z4 (5:00/km)",
              "summary": "Sesión corta y fresca para sentir ligereza de piernas sin fatigar para mañana.",
              "steps": [
                {
                  "name": "Calentamiento Z2",
                  "target": "1.5 km @ 6:15/km"
                },
                {
                  "name": "4 × 400m",
                  "target": "4 × 400m @ 5:00/km (1:12 por 400m) rec 200m trote"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.9 km suaves"
                }
              ]
            },
            {
              "id": "b1-w4-d6",
              "day_short": "SÁB 12 DIC",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Z2",
              "title": "Tirada Sabatina Cómoda 4.5 km en Z2",
              "duration_min": 27,
              "distance_km": 4.5,
              "target_zone": "Z2 (138 - 150 ppm) | 6:00 /km",
              "summary": "Cierre del Bloque 1 con sensación de reserva total de energía.",
              "steps": [
                {
                  "name": "Rodaje Continuo Z2",
                  "target": "4.5 km @ 6:00/km (FC < 150 ppm)"
                }
              ]
            },
            {
              "id": "b1-w4-d7",
              "day_short": "DOM 13 DIC",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Fin del Bloque 1",
              "duration_min": 0,
              "target_zone": "Recuperación",
              "summary": "Objetivo: llevar la VFC semanal por encima de 54 ms antes de iniciar el Bloque 2.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento · Sueño >7.5h"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "block-2",
      "number": 2,
      "name": "Bloque 2: Desarrollo de Umbral (LTHR) & Fuerza Máxima (85%–92% 1RM)",
      "dates": "14 Dic 2026 – 10 Ene 2027 (Semanas 5 a 8)",
      "focus": "Desplazar tu ritmo de Umbral de Lactato (163 ppm) hacia 5:05-5:10/km los viernes + tiradas sabatinas Z2, trabajando del 85% al 92% 1RM los Lunes-Martes-Jueves.",
      "target_run_km_range": "15.0 → 19.5 km/sem",
      "target_strength_sessions": "3 sesiones/sem (Lun: Lower · Mar: Upper A · Jue: Upper B)",
      "weeks": [
        {
          "week_number": 5,
          "label": "Semana 5 (Inicio Umbral · 85% 1RM)",
          "dates": "14 Dic – 20 Dic 2026",
          "phase_type": "Construcción de Umbral & Fuerza (84–86% 1RM)",
          "run_km_target": 15,
          "strength_sessions_target": 3,
          "coach_note": "Lunes Sentadilla al 85% ({squat:0.85}) + RDL ({rdl:0.84}), Martes Banca al 86% 1RM ({bench:0.86}), Miércoles 4.0 km Z2, Jueves Upper B, Viernes 3×1.000m Umbral (4.5 km) y Sábado 6.5 km Z2.",
          "days": [
            {
              "id": "b2-w5-d1",
              "day_short": "LUN 14 DIC",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower Correctivo (4:2) + RDL",
              "title": "Tren Inferior — Corrección Derecha (4:2) + RDL ({rdl:0.82})",
              "duration_min": 50,
              "target_zone": "84–85% 1RM | RIR 2",
              "summary": "Seguimos cerrando la brecha de la pierna derecha (4s DER / 2s IZQ) e introducimos Peso Muerto Rumano (cero estrés rotuliano) para cadena posterior.",
              "steps": [
                {
                  "name": "Peso Muerto Rumano (RDL · Cadena Posterior sin dolor rotuliano)",
                  "lift": "rdl",
                  "sets": 3,
                  "reps": "6",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Sentadilla Búlgara Asistida (Mano en Rack)",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.78,
                  "rir": "3s DER / 2s IZQ (0 valgo)"
                },
                {
                  "name": "Extensión de Cuádriceps a 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ · Pausa 2s arriba",
                  "target": "4 series DER / 2 series IZQ × 10-12 reps"
                },
                {
                  "name": "Curl Femoral Sentado a 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ · Excéntrica 3s",
                  "target": "4 series DER / 2 series IZQ × 10-12 reps"
                },
                {
                  "name": "Hip Thrust a 1 Pierna (Sin Peso o +5 kg si ya bloqueas 12 reps)",
                  "aux_type": "single_leg_hip_thrust",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 0,
                  "rest_sec": 60,
                  "rir": "Extensión completa 2s arriba",
                  "target": "3 series × 12 reps/pierna"
                },
                {
                  "name": "Elevación de Gemelo / Sóleo a 1 Pierna",
                  "aux_type": "single_leg_calf",
                  "sets": 4,
                  "reps": "12-15",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ (igualar 15 reps)",
                  "target": "4 series DER / 2 series IZQ × 12-15 reps"
                }
              ]
            },
            {
              "id": "b2-w5-d2",
              "day_short": "MAR 15 DIC",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Bloque Fuerza ({bench:0.86} Banca)",
              "duration_min": 55,
              "target_zone": "84–86% 1RM | RIR 1-2",
              "summary": "Subimos al 86% de tu 1RM en Press Banca en series de 4 repeticiones.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "4",
                  "pct": 0.86,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "5-6",
                  "pct": 0.7,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5-6",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna Unilateral",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.84,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b2-w5-d3",
              "day_short": "MIÉ 16 DIC",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 4.0 km",
              "duration_min": 24,
              "distance_km": 4,
              "target_zone": "Z2 (135 - 150 ppm) | 5:55 - 6:10 /km",
              "summary": "Rodaje fluido de recuperación activa post-pierna.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.0 km @ 6:00/km (FC < 150 ppm)"
                }
              ]
            },
            {
              "id": "b2-w5-d4",
              "day_short": "JUE 17 DIC",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.86} Militar) + Fondos & DB Snatch",
              "duration_min": 50,
              "target_zone": "84–86% 1RM | RIR 2",
              "summary": "Fuerza de torso, fondos en paralelas y potencia explosiva unilateral con Arrancada de Mancuerna.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "4",
                  "pct": 0.86,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 4,
                  "reps": "8",
                  "pct": 0.84,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 8 Fondos @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "14",
                  "weight_kg": 25,
                  "rest_sec": 75,
                  "rir": "7/brazo explosivas @ 25 kg",
                  "target": "3 series × 14 reps (7/brazo) @ 25 kg"
                }
              ]
            },
            {
              "id": "b2-w5-d5",
              "day_short": "VIE 18 DIC",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Calidad Umbral",
              "title": "Bloques de Umbral 3 × 1.000m (Z3/Z4)",
              "duration_min": 28,
              "distance_km": 4.5,
              "target_zone": "Z4 (160 - 165 ppm) | 5:08 - 5:15 /km",
              "summary": "Con 72h de recuperación desde el martes, acumulamos 4.5 km a ritmo de umbral con 90s de descanso.",
              "steps": [
                {
                  "name": "Calentamiento Z1/Z2",
                  "target": "1.0 km @ 6:15/km"
                },
                {
                  "name": "3 × 1.000m Umbral",
                  "target": "3 × 1.0 km @ 5:12-5:15/km (FC 158-163 ppm) rec 90s trote"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km trote suave"
                }
              ]
            },
            {
              "id": "b2-w5-d6",
              "day_short": "SÁB 19 DIC",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga Z2",
              "title": "Tirada Larga Sabatina 6.5 km en Z2",
              "duration_min": 39,
              "distance_km": 6.5,
              "target_zone": "Z2 (138 - 151 ppm) | 5:55 - 6:05 /km",
              "summary": "Más de 50 minutos continuos en Zona 2 aeróbica estricta antes del domingo libre.",
              "steps": [
                {
                  "name": "Tirada Continua Z2",
                  "target": "6.5 km @ 6:00/km (FC media ~145 ppm, sin pasar de 151 ppm)"
                }
              ]
            },
            {
              "id": "b2-w5-d7",
              "day_short": "DOM 20 DIC",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Día de descanso personal fijo.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento · Recuperación muscular y sueño"
                }
              ]
            }
          ]
        },
        {
          "week_number": 6,
          "label": "Semana 6 (Consolidación · 88% 1RM)",
          "dates": "21 Dic – 27 Dic 2026",
          "phase_type": "Carga Específica Híbrida (88% 1RM · 17.5 km Carrera)",
          "run_km_target": 17.5,
          "strength_sessions_target": 3,
          "coach_note": "Progresión limpia a 17.5 km semanales: Lunes Peso Muerto al 88% ({deadlift:0.88}), Martes Banca al 88% ({bench:0.88}), Viernes 3×1.500m Umbral (5.5 km) y Sábado 8.0 km Z2.",
          "days": [
            {
              "id": "b2-w6-d1",
              "day_short": "LUN 21 DIC",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower Correctivo (4:2) + PM",
              "title": "Tren Inferior — Peso Muerto ({deadlift:0.86}) & Corrección Derecha (4:2)",
              "duration_min": 50,
              "target_zone": "82–88% 1RM | RIR 2",
              "summary": "3×3 al 88% 1RM en Peso Muerto con velocidad de barra alta.",
              "steps": [
                {
                  "name": "Peso Muerto Barra (Deadlift)",
                  "lift": "deadlift",
                  "sets": 3,
                  "reps": "3-4",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.8,
                  "rir": "3s DER / 2s IZQ (tibia vertical)"
                },
                {
                  "name": "Extensión de Cuádriceps a 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 30,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ · Pausa 2s arriba",
                  "target": "4 series DER / 2 series IZQ × 10-12 reps"
                },
                {
                  "name": "Curl Femoral Sentado a 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 4,
                  "reps": "10-12",
                  "weight_kg": 30,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ · Excéntrica 3s",
                  "target": "4 series DER / 2 series IZQ × 10-12 reps"
                },
                {
                  "name": "Elevación de Gemelo / Sóleo a 1 Pierna",
                  "aux_type": "single_leg_calf",
                  "sets": 4,
                  "reps": "12-15",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "4s DER / 2s IZQ",
                  "target": "4 series DER / 2 series IZQ × 12-15 reps"
                }
              ]
            },
            {
              "id": "b2-w6-d2",
              "day_short": "MAR 22 DIC",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Serie Top 88% 1RM ({bench:0.88} Banca)",
              "duration_min": 55,
              "target_zone": "88% 1RM | RIR 1-2",
              "summary": "Bloques de 3 repeticiones al 88% de tu 1RM en Press Banca.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "3",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "5",
                  "pct": 0.75,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.84,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.85,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b2-w6-d3",
              "day_short": "MIÉ 23 DIC",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico Z2 4.0 km",
              "duration_min": 24,
              "distance_km": 4,
              "target_zone": "Z2 (135 - 150 ppm) | 5:55 - 6:05 /km",
              "summary": "Rodaje cómodo de oxigenación a mitad de semana.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.0 km @ 6:00/km"
                }
              ]
            },
            {
              "id": "b2-w6-d4",
              "day_short": "JUE 24 DIC",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.88} Militar) + Fondos & DB Snatch — Nochebuena",
              "duration_min": 48,
              "target_zone": "85–88% 1RM | RIR 2",
              "summary": "Completamos los 3 días de gimnasio (L-M-J) al mediodía incluyendo Fondos y Arrancada con Mancuerna a 1 Mano.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "3-4",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "14",
                  "weight_kg": 27.5,
                  "rest_sec": 75,
                  "rir": "7/brazo explosivas @ 27.5 kg",
                  "target": "3 series × 14 reps (7/brazo) @ 27.5 kg"
                }
              ]
            },
            {
              "id": "b2-w6-d5",
              "day_short": "VIE 25 DIC",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Calidad 2×2km+1km",
              "title": "Cruise Intervals: 3 × 1.500m en Umbral (Z4)",
              "duration_min": 34,
              "distance_km": 5.5,
              "target_zone": "Z4 (161 - 166 ppm) | 5:05 - 5:12 /km",
              "summary": "Sostener 10 minutos seguidos a ritmo de umbral con pulso estable al aire libre.",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "0.5 km @ 6:15/km"
                },
                {
                  "name": "3 × 1.500m Umbral",
                  "target": "3×1.5km @ 5:10/km (rec 90s trote)"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km trote"
                }
              ]
            },
            {
              "id": "b2-w6-d6",
              "day_short": "SÁB 26 DIC",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga Z2",
              "title": "Tirada Larga Sabatina 8.0 km en Z2",
              "duration_min": 48,
              "distance_km": 8,
              "target_zone": "Z2 (138 - 152 ppm) | 5:50 - 6:05 /km",
              "summary": "Rozando la distancia de 10K íntegramente en Zona 2 aeróbica antes de tu domingo de descanso.",
              "steps": [
                {
                  "name": "Km 1 a 6 (Z2 Estable)",
                  "target": "6.0 km @ 6:00/km (FC < 149 ppm)"
                },
                {
                  "name": "Km 6 a 8.0 (Z2 Techo)",
                  "target": "2.0 km @ 5:48/km (FC 149-152 ppm)"
                }
              ]
            },
            {
              "id": "b2-w6-d7",
              "day_short": "DOM 27 DIC",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Descanso completo fijo del domingo.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento"
                }
              ]
            }
          ]
        },
        {
          "week_number": 7,
          "label": "Semana 7 (Pico Bloque 2 · 90–92% 1RM)",
          "dates": "28 Dic 2026 – 03 Ene 2027",
          "phase_type": "Pico de Umbral & Fuerza (90–92% 1RM · 19.5 km Carrera)",
          "run_km_target": 19.5,
          "strength_sessions_target": 3,
          "coach_note": "Semana cumbre del Bloque 2: Lunes Sentadilla al 90% ({squat:0.90}), Martes Banca al 92% 1RM ({bench:0.92}), Viernes 2×2.000m Umbral (6.0 km) y Sábado 9.0 km Z2.",
          "days": [
            {
              "id": "b2-w7-d1",
              "day_short": "LUN 28 DIC",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower",
              "title": "Tren Inferior — Sentadilla 90% 1RM ({squat:0.90}) & RDL ({rdl:0.86})",
              "duration_min": 52,
              "target_zone": "86–90% 1RM | RIR 1-2",
              "summary": "Fuerza máxima controlada en tren inferior con 53.5h hasta el miércoles y >100h de margen hasta el Tempo Run del viernes.",
              "steps": [
                {
                  "name": "Sentadilla Trasera Barra",
                  "lift": "squat",
                  "sets": 3,
                  "reps": "3",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Peso Muerto Rumano (RDL)",
                  "lift": "rdl",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.82,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Curl Femoral 1 Pierna + Extensión Cuádriceps 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 3,
                  "reps": "10/pierna",
                  "weight_kg": 30,
                  "rest_sec": 60,
                  "rir": "Simetría Izq/Der",
                  "target": "3 series × 10 reps/pierna"
                },
                {
                  "name": "Elevación de Sóleo Sentado / 1 Pierna",
                  "lift": "soleus",
                  "sets": 4,
                  "reps": "10-12",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                }
              ]
            },
            {
              "id": "b2-w7-d2",
              "day_short": "MAR 29 DIC",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Pico 92% 1RM ({bench:0.92} Press Banca)",
              "duration_min": 55,
              "target_zone": "90–92% 1RM | RIR 1",
              "summary": "Series pesadas de 2-3 repeticiones al 92% de tu 1RM manteniendo 22 km de carrera semanal.",
              "steps": [
                {
                  "name": "Press Banca Barra (Pico)",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "2-3",
                  "pct": 0.92,
                  "rir": "RIR 1"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "4-5",
                  "pct": 0.85,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.86,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Remo con Mancuerna",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.86,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b2-w7-d3",
              "day_short": "MIÉ 30 DIC",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 4.5 km en Z2",
              "duration_min": 27,
              "distance_km": 4.5,
              "target_zone": "Z2 (138 - 151 ppm) | 5:50 - 6:00 /km",
              "summary": "Rodaje aeróbico fluido a mitad de semana.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.5 km @ 5:55/km"
                }
              ]
            },
            {
              "id": "b2-w7-d4",
              "day_short": "JUE 31 DIC",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.90} Militar) + Fondos & DB Snatch — Fin de Año",
              "duration_min": 50,
              "target_zone": "86–90% 1RM | RIR 1-2",
              "summary": "Última sesión de gimnasio del año el jueves al mediodía con Fondos y Arrancada con Mancuerna a 1 Mano.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "3",
                  "pct": 0.9,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 4,
                  "reps": "8",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 1-2)",
                  "target": "3 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "14",
                  "weight_kg": 27.5,
                  "rest_sec": 75,
                  "rir": "7/brazo explosivas @ 27.5 kg",
                  "target": "3 series × 14 reps (7/brazo) @ 27.5 kg"
                }
              ]
            },
            {
              "id": "b2-w7-d5",
              "day_short": "VIE 01 ENE",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Tempo 4K",
              "title": "Tempo Run Continuo 4.0 km en Z3/Z4",
              "duration_min": 36,
              "distance_km": 6,
              "target_zone": "Z3-Z4 (158 - 165 ppm) | 5:05 - 5:10 /km",
              "summary": "20 minutos continuos a ritmo de umbral con piernas totalmente recuperadas del martes.",
              "steps": [
                {
                  "name": "Calentamiento Z1/Z2",
                  "target": "1.5 km @ 6:10/km"
                },
                {
                  "name": "Bloque Tempo Continuo",
                  "target": "4.0 km @ 5:05-5:10/km (FC 158-165 ppm)"
                },
                {
                  "name": "Enfriamiento Z1",
                  "target": "1.0 km @ 6:25/km"
                }
              ]
            },
            {
              "id": "b2-w7-d6",
              "day_short": "SÁB 02 ENE",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga Z2",
              "title": "Tirada Larga Sabatina 9.0 km en Z2",
              "duration_min": 53,
              "distance_km": 9,
              "target_zone": "Z2 (138 - 152 ppm) | 5:50 - 6:00 /km",
              "summary": "Superamos la distancia de 10 km en entrenamiento aeróbico cómodo antes del descanso dominical.",
              "steps": [
                {
                  "name": "Rodaje 9.0 km Z2",
                  "target": "9.0 km @ 5:55/km (FC < 152 ppm)"
                }
              ]
            },
            {
              "id": "b2-w7-d7",
              "day_short": "DOM 03 ENE",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Día completo de descanso tras superar los 22 km semanales.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento · Sueño >7.5h"
                }
              ]
            }
          ]
        },
        {
          "week_number": 8,
          "label": "Semana 8 (Descarga 3:1 · 75% 1RM)",
          "dates": "04 Ene – 10 Ene 2027",
          "phase_type": "Descarga & Asimilación Bloque 2 (72–75% 1RM)",
          "run_km_target": 14.5,
          "strength_sessions_target": 3,
          "coach_note": "Semana de descarga del Bloque 2: bajamos cargas al 72–75% 1RM (RIR 3-4) manteniendo Lunes-Martes-Jueves en gimnasio y Miércoles-Viernes-Sábado de carrera.",
          "days": [
            {
              "id": "b2-w8-d1",
              "day_short": "LUN 04 ENE",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Descarga Lower",
              "title": "Tren Inferior Ligero ({squat:0.74} Sentadilla) & Movilidad",
              "duration_min": 38,
              "target_zone": "72–74% 1RM | RIR 3-4",
              "summary": "Mantenimiento neuromuscular sin daño muscular.",
              "steps": [
                {
                  "name": "Re-Test Simetría: Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.78,
                  "rir": "Evaluar estabilidad y 0 valgo DER vs IZQ"
                },
                {
                  "name": "Re-Test Simetría: Extensión Cuádriceps a 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "Objetivo: diferencia <=1 RIR entre DER e IZQ",
                  "target": "3 series × 12 reps/pierna (comparar RIR DER vs IZQ)"
                },
                {
                  "name": "Re-Test Simetría: Curl Femoral Sentado a 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "Objetivo: diferencia <=1 RIR entre DER e IZQ",
                  "target": "3 series × 12 reps/pierna"
                },
                {
                  "name": "Re-Test Simetría: Gemelo / Sóleo a 1 Pierna",
                  "aux_type": "single_leg_calf",
                  "sets": 3,
                  "reps": "15",
                  "weight_kg": 25,
                  "rest_sec": 60,
                  "rir": "Objetivo: 15 reps en ambas piernas",
                  "target": "3 series × 15 reps/pierna"
                }
              ]
            },
            {
              "id": "b2-w8-d2",
              "day_short": "MAR 05 ENE",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Descarga Upper A",
              "title": "Tren Superior A — Descarga Activa ({bench:0.75} Banca)",
              "duration_min": 40,
              "target_zone": "75% 1RM | RIR 3",
              "summary": "3 series fluidas sin fatiga acumulada.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.75,
                  "rir": "RIR 3"
                },
                {
                  "name": "Dominadas Estrictras",
                  "lift": "pullup_load",
                  "sets": 3,
                  "reps": "6",
                  "pct": 0,
                  "rir": "Peso Corporal"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 2,
                  "reps": "6",
                  "pct": 0.74,
                  "rir": "RIR 3"
                }
              ]
            },
            {
              "id": "b2-w8-d3",
              "day_short": "MIÉ 06 ENE",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Suave 4.0 km",
              "duration_min": 24,
              "distance_km": 4,
              "target_zone": "Z2 (135 - 148 ppm)",
              "summary": "Piernas sueltas y cadencia ágil.",
              "steps": [
                {
                  "name": "Rodaje Z2",
                  "target": "4.0 km @ 5:55/km"
                }
              ]
            },
            {
              "id": "b2-w8-d4",
              "day_short": "JUE 07 ENE",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Descarga Upper B",
              "title": "Tren Superior B Ligero ({incline_db:0.74}) + Fondos & DB Snatch",
              "duration_min": 38,
              "target_zone": "72–74% 1RM | RIR 3",
              "summary": "Bombeo articular sin estrés sistémico.",
              "steps": [
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.74,
                  "rir": "RIR 3"
                },
                {
                  "name": "Remo en Polea / Barra",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8-10",
                  "pct": 0.72,
                  "rir": "RIR 3"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 2,
                  "reps": "7",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 3)",
                  "target": "2 series × 7 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (Activación)",
                  "aux_type": "db_snatch",
                  "sets": 2,
                  "reps": "10",
                  "weight_kg": 22.5,
                  "rest_sec": 75,
                  "rir": "5/brazo fluido @ 22.5 kg",
                  "target": "2 series × 10 reps (5/brazo) @ 22.5 kg"
                }
              ]
            },
            {
              "id": "b2-w8-d5",
              "day_short": "VIE 08 ENE",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Ritmo 10K",
              "title": "3 × 1.000m a Ritmo 10K Objetivo (4:58/km)",
              "duration_min": 28,
              "distance_km": 4.5,
              "target_zone": "Z4 (160 - 165 ppm) | 4:55 - 5:00 /km",
              "summary": "Toma de contacto con el ritmo Sub-50' con volumen bajo.",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "1.0 km @ 6:10/km"
                },
                {
                  "name": "3 × 1.000m",
                  "target": "3 × 1km @ 4:58/km rec 2 min"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km suaves"
                }
              ]
            },
            {
              "id": "b2-w8-d6",
              "day_short": "SÁB 09 ENE",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Z2",
              "title": "Tirada Sabatina 6.0 km en Z2",
              "duration_min": 35,
              "distance_km": 6,
              "target_zone": "Z2 (138 - 150 ppm) | 5:50 /km",
              "summary": "Notarás que a 5:50/km el pulso va 5-7 ppm más bajo que en noviembre.",
              "steps": [
                {
                  "name": "Rodaje Z2",
                  "target": "6.0 km @ 5:50/km"
                }
              ]
            },
            {
              "id": "b2-w8-d7",
              "day_short": "DOM 10 ENE",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Fin del Bloque 2",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Recarga completa antes de entrar en el Bloque 3 específico Sub-50'.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Dormir >7.5h y recargar Body Battery"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "block-3",
      "number": 3,
      "name": "Bloque 3: Pico Específico VO2máx & Mantenimiento Neural (85%–92% 1RM)",
      "dates": "11 Ene 2027 – 07 Feb 2027 (Semanas 9 a 12)",
      "focus": "Series específicas de VO2máx y ritmo 10K (<5:00/km) los viernes, tiradas largas de hasta 12 km los sábados y mantenimiento neural de fuerza L-M-J con bajo volumen.",
      "target_run_km_range": "19.5 → 22.5 km/sem (Tapering Sem 12)",
      "target_strength_sessions": "3 sesiones/sem (Lun: Lower · Mar: Upper A Neural · Jue: Upper B)",
      "weeks": [
        {
          "week_number": 9,
          "label": "Semana 9 (VO2máx 800m)",
          "dates": "11 Ene – 17 Ene 2027",
          "phase_type": "Potencia Aeróbica VO2máx & Fuerza Neural (86–90% 1RM)",
          "run_km_target": 19.5,
          "strength_sessions_target": 3,
          "coach_note": "Lunes pierna neural (3×3 al 86% 1RM en Sentadilla {squat:0.86} con bajo volumen) para llegar pletórico al 6×800m del viernes.",
          "days": [
            {
              "id": "b3-w9-d1",
              "day_short": "LUN 11 ENE",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower Neural",
              "title": "Tren Inferior — Mantenimiento Neural ({squat:0.86} Sentadilla)",
              "duration_min": 45,
              "target_zone": "84–86% 1RM | RIR 2-3",
              "summary": "Pocas repeticiones, alta carga y cero fatiga metabólica para llegar fresco al viernes.",
              "steps": [
                {
                  "name": "Sentadilla Trasera Barra",
                  "lift": "squat",
                  "sets": 3,
                  "reps": "3",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "6-8/pierna",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Curl Femoral 1 Pierna + Extensión Cuádriceps 1 Pierna",
                  "aux_type": "single_leg_curl",
                  "sets": 3,
                  "reps": "10/pierna",
                  "weight_kg": 30,
                  "rest_sec": 60,
                  "rir": "Mantenimiento unilateral",
                  "target": "3 series × 10 reps/pierna"
                },
                {
                  "name": "Elevación de Sóleo Sentado Pesado",
                  "lift": "soleus",
                  "sets": 4,
                  "reps": "10",
                  "pct": 0.88,
                  "rir": "RIR 1-2"
                }
              ]
            },
            {
              "id": "b3-w9-d2",
              "day_short": "MAR 12 ENE",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Fuerza Pura 4×3 ({bench:0.90} Banca)",
              "duration_min": 50,
              "target_zone": "88–90% 1RM | RIR 2",
              "summary": "Mantenimiento de alta intensidad en torso.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "3",
                  "pct": 0.9,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "5",
                  "pct": 0.8,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.85,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b3-w9-d3",
              "day_short": "MIÉ 13 ENE",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 4.5 km + 4 Strides",
              "duration_min": 27,
              "distance_km": 4.5,
              "target_zone": "Z2 (136 - 150 ppm) | 5:50 /km",
              "summary": "Rodaje fácil de asimilación tras el martes de gimnasio.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.5 km @ 5:50/km"
                }
              ]
            },
            {
              "id": "b3-w9-d4",
              "day_short": "JUE 14 ENE",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.88} Militar) + Fondos, DB Snatch & Core",
              "duration_min": 50,
              "target_zone": "85–88% 1RM | RIR 2",
              "summary": "Empuje, tracción, fondos en paralelas, arrancada con mancuerna a 1 mano y estabilidad de tronco.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "4",
                  "pct": 0.88,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 27.5,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 27.5 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 27.5 kg"
                },
                {
                  "name": "Press Pallof + Plancha Lateral",
                  "aux_type": "core",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 0,
                  "rest_sec": 45,
                  "rir": "Core antirotación",
                  "target": "3 series × 12 reps/lado"
                }
              ]
            },
            {
              "id": "b3-w9-d5",
              "day_short": "VIE 15 ENE",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Calidad 6×800m",
              "title": "Series VO2máx / Ritmo 10K: 6 × 800m",
              "duration_min": 38,
              "distance_km": 5.5,
              "target_zone": "Z4-Z5 (163 - 172 ppm) | 4:48 - 4:54 /km",
              "summary": "4.8 km acumulados por debajo de 5:00/km con piernas descansadas (72h post-pierna).",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "1.2 km @ 6:05/km + 3 rectas"
                },
                {
                  "name": "6 × 800m",
                  "target": "6 × 800m @ 4:50/km (3:52 por 800m) rec 90s trote"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km suaves"
                }
              ]
            },
            {
              "id": "b3-w9-d6",
              "day_short": "SÁB 16 ENE",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada 10.5K Z2",
              "title": "Tirada Larga Sabatina 9.5 km en Z2",
              "duration_min": 56,
              "distance_km": 9.5,
              "target_zone": "Z2 Estricta (136 - 150 ppm) | 5:50 - 6:00 /km",
              "summary": "Resistencia aeróbica en Zona 2 antes de tu domingo completo de descanso.",
              "steps": [
                {
                  "name": "Km 1 a 9.5 (Z2 Pura)",
                  "target": "9.5 km @ 5:55/km (FC < 150 ppm)"
                }
              ]
            },
            {
              "id": "b3-w9-d7",
              "day_short": "DOM 17 ENE",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Día de descanso personal fijo.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento"
                }
              ]
            }
          ]
        },
        {
          "week_number": 10,
          "label": "Semana 10 (Específico 5×1000m · 90–92% 1RM)",
          "dates": "18 Ene – 24 Ene 2027",
          "phase_type": "Especificidad 10K & Pico Neural (90–92% 1RM)",
          "run_km_target": 21.5,
          "strength_sessions_target": 3,
          "coach_note": "Lunes Peso Muerto al 92% 1RM ({deadlift:0.92}, bajo volumen), Viernes sesión reina 5 × 1.000m @ 4:50-4:55/km y Sábado tirada de 11.5 km Z2.",
          "days": [
            {
              "id": "b3-w10-d1",
              "day_short": "LUN 18 ENE",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower",
              "title": "Tren Inferior — Peso Muerto 92% 1RM ({deadlift:0.92}) & Sentadilla ({squat:0.84})",
              "duration_min": 45,
              "target_zone": "84–92% 1RM | RIR 2",
              "summary": "Series cortas de 2-3 repeticiones al 92% 1RM en Peso Muerto a 53.5h hasta el miércoles y >100h del 5×1000m del viernes.",
              "steps": [
                {
                  "name": "Peso Muerto Barra (Deadlift)",
                  "lift": "deadlift",
                  "sets": 3,
                  "reps": "2-3",
                  "pct": 0.9,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 3,
                  "reps": "8/pierna",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Extensión Cuádriceps 1 Pierna + Curl Femoral 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 3,
                  "reps": "10/pierna",
                  "weight_kg": 30,
                  "rest_sec": 60,
                  "rir": "Mantenimiento simetría Izq/Der",
                  "target": "3 series × 10 reps/pierna"
                },
                {
                  "name": "Hip Thrust a 1 Pierna + Sóleo a 1 Pierna",
                  "aux_type": "single_leg_calf",
                  "sets": 3,
                  "reps": "12/pierna",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "Potencia glúteo/Aquiles",
                  "target": "3 series × 12 reps/pierna"
                }
              ]
            },
            {
              "id": "b3-w10-d2",
              "day_short": "MAR 19 ENE",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — Pesado Controlado ({bench:0.92} Banca)",
              "duration_min": 50,
              "target_zone": "90–92% 1RM | RIR 1-2",
              "summary": "Mantenimiento de fuerza máxima en banca y dominadas.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "2-3",
                  "pct": 0.92,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "4-5",
                  "pct": 0.85,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.86,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b3-w10-d3",
              "day_short": "MIÉ 20 ENE",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 4.5 km",
              "duration_min": 29,
              "distance_km": 4.5,
              "target_zone": "Z2 (136 - 150 ppm) | 5:50 /km",
              "summary": "Rodaje cómodo de 5 km a mitad de semana.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.5 km @ 5:50/km"
                }
              ]
            },
            {
              "id": "b3-w10-d4",
              "day_short": "JUE 21 ENE",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B ({ohp:0.90} Militar) + Fondos & DB Snatch",
              "duration_min": 48,
              "target_zone": "86–90% 1RM | RIR 2",
              "summary": "Tercer día de gimnasio (Jueves): torso fuerte, fondos en paralelas y arrancada con mancuerna a 1 mano sin fatiga de piernas.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 4,
                  "reps": "3",
                  "pct": 0.9,
                  "rir": "RIR 1-2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.88,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Mancuerna",
                  "lift": "row_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.86,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 27.5,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 27.5 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 27.5 kg"
                }
              ]
            },
            {
              "id": "b3-w10-d5",
              "day_short": "VIE 22 ENE",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Calidad 5×1.000m",
              "title": "Específico 10K: 5 × 1.000m (Rec 90s)",
              "duration_min": 40,
              "distance_km": 6.5,
              "target_zone": "Z4-Z5 (162 - 170 ppm) | 4:50 - 4:55 /km",
              "summary": "5 kilómetros fraccionados más rápido que el ritmo objetivo de Sub-50'.",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "1.5 km @ 6:05/km"
                },
                {
                  "name": "5 × 1.000m",
                  "target": "5 × 1km @ 4:50-4:55/km rec 90s trote suave"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km trote"
                }
              ]
            },
            {
              "id": "b3-w10-d6",
              "day_short": "SÁB 23 ENE",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga 11.5K",
              "title": "Tirada Larga Sabatina 10.5 km en Z2",
              "duration_min": 61,
              "distance_km": 10.5,
              "target_zone": "Z2 (138 - 151 ppm) | 5:50 - 5:55 /km",
              "summary": "Resistencia aeróbica sobrada para que los kilómetros 8 a 10 del 10K no pesen.",
              "steps": [
                {
                  "name": "Tirada 10.5 km Z2",
                  "target": "10.5 km @ 5:52/km (FC < 151 ppm)"
                }
              ]
            },
            {
              "id": "b3-w10-d7",
              "day_short": "DOM 24 ENE",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Recuperación Completa",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Descanso completo fijo del domingo.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento"
                }
              ]
            }
          ]
        },
        {
          "week_number": 11,
          "label": "Semana 11 (Simulacro Específico · 85–88% 1RM)",
          "dates": "25 Ene – 31 Ene 2027",
          "phase_type": "Pico Específico 10K (85–88% 1RM · 22.5 km Carrera)",
          "run_km_target": 22.5,
          "strength_sessions_target": 3,
          "coach_note": "Última semana fuerte antes del Tapering: Gimnasio L-M-J al 85–88% 1RM, Viernes simulacro 3×2.000m @ 4:56/km y Sábado tirada pico de 12 km Z2.",
          "days": [
            {
              "id": "b3-w11-d1",
              "day_short": "LUN 25 ENE",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · Lower",
              "title": "Tren Inferior — Activación 3×3 ({squat:0.84} Sentadilla)",
              "duration_min": 42,
              "target_zone": "82–84% 1RM | RIR 2-3",
              "summary": "Última sesión pesada de pierna a 53.5h hasta el miércoles y >100h del 3×2.000m del viernes.",
              "steps": [
                {
                  "name": "Sentadilla Trasera Barra",
                  "lift": "squat",
                  "sets": 3,
                  "reps": "3",
                  "pct": 0.84,
                  "rir": "RIR 2-3"
                },
                {
                  "name": "Sentadilla Búlgara Unilateral",
                  "lift": "split_squat_db",
                  "sets": 2,
                  "reps": "8/pierna",
                  "pct": 0.78,
                  "rir": "RIR 2-3"
                },
                {
                  "name": "Extensión Cuádriceps 1 Pierna + Curl Femoral 1 Pierna",
                  "aux_type": "single_leg_extension",
                  "sets": 2,
                  "reps": "10/pierna",
                  "weight_kg": 27.5,
                  "rest_sec": 60,
                  "rir": "RIR 2-3",
                  "target": "2 series × 10 reps/pierna"
                },
                {
                  "name": "Elevación de Sóleo Sentado",
                  "lift": "soleus",
                  "sets": 3,
                  "reps": "12",
                  "pct": 0.82,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b3-w11-d2",
              "day_short": "MAR 26 ENE",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Upper A",
              "title": "Tren Superior A — 4×3 ({bench:0.88} Banca)",
              "duration_min": 48,
              "target_zone": "88% 1RM | RIR 2",
              "summary": "Fuerza sólida sin llegar al fallo.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 4,
                  "reps": "3",
                  "pct": 0.88,
                  "rir": "RIR 2"
                },
                {
                  "name": "Dominadas Lastradas",
                  "lift": "pullup_load",
                  "sets": 4,
                  "reps": "5",
                  "pct": 0.75,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "5",
                  "pct": 0.84,
                  "rir": "RIR 2"
                }
              ]
            },
            {
              "id": "b3-w11-d3",
              "day_short": "MIÉ 27 ENE",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Base Z2",
              "title": "Rodaje Aeróbico 4.5 km",
              "duration_min": 26,
              "distance_km": 4.5,
              "target_zone": "Z2 (135 - 149 ppm) | 5:48 /km",
              "summary": "Rodaje fluido y económico.",
              "steps": [
                {
                  "name": "Rodaje Z2 + 4 Strides",
                  "target": "4.5 km @ 5:48/km"
                }
              ]
            },
            {
              "id": "b3-w11-d4",
              "day_short": "JUE 28 ENE",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Upper B",
              "title": "Tren Superior B — Mantenimiento ({ohp:0.85} Militar) + Fondos & DB Snatch",
              "duration_min": 48,
              "target_zone": "84–85% 1RM | RIR 2",
              "summary": "Sesión limpia de torso con Fondos y Arrancada con Mancuerna a 1 Mano cerrando el gimnasio semanal.",
              "steps": [
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 3,
                  "reps": "4-5",
                  "pct": 0.85,
                  "rir": "RIR 2"
                },
                {
                  "name": "Press Inclinado Mancuernas",
                  "lift": "incline_db",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.84,
                  "rir": "RIR 2"
                },
                {
                  "name": "Remo con Barra / Polea",
                  "lift": "row_bar",
                  "sets": 3,
                  "reps": "8",
                  "pct": 0.82,
                  "rir": "RIR 2"
                },
                {
                  "name": "Fondos en Paralelas (Dips)",
                  "aux_type": "dips",
                  "sets": 3,
                  "reps": "8",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 2)",
                  "target": "3 series × 8 reps @ Peso Corporal"
                },
                {
                  "name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)",
                  "aux_type": "db_snatch",
                  "sets": 3,
                  "reps": "12",
                  "weight_kg": 25,
                  "rest_sec": 75,
                  "rir": "6/brazo explosivas @ 25 kg",
                  "target": "3 series × 12 reps (6/brazo) @ 25 kg"
                }
              ]
            },
            {
              "id": "b3-w11-d5",
              "day_short": "VIE 29 ENE",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Calidad 3×2.000m",
              "title": "Simulacro Ritmo 10K: 3 × 2.000m @ 4:56/km",
              "duration_min": 42,
              "distance_km": 7,
              "target_zone": "Z4 (161 - 167 ppm) | 4:55 - 4:58 /km",
              "summary": "6 km totales a ritmo Sub-50' divididos en 3 bloques de 2 km. Te dará confianza total.",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "1.0 km @ 6:05/km"
                },
                {
                  "name": "3 × 2.000m",
                  "target": "3 × 2km @ 4:56/km (9:52 cada 2km) rec 2 min trote"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.5 km suaves"
                }
              ]
            },
            {
              "id": "b3-w11-d6",
              "day_short": "SÁB 30 ENE",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · Tirada Larga 12K",
              "title": "Tirada Larga Sabatina Pico 11.0 km en Z2",
              "duration_min": 64,
              "distance_km": 11,
              "target_zone": "Z2 (138 - 151 ppm) | 5:50 /km",
              "summary": "Tu mayor volumen aeróbico en 6 meses: 12 km cómodos en Z2 antes de descansar el domingo.",
              "steps": [
                {
                  "name": "Tirada 11.0 km Z2",
                  "target": "11.0 km @ 5:50/km"
                }
              ]
            },
            {
              "id": "b3-w11-d7",
              "day_short": "DOM 31 ENE",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Inicio del Tapering",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Descanso completo antes de la semana del Test 10K.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Sin entrenamiento"
                }
              ]
            }
          ]
        },
        {
          "week_number": 12,
          "label": "Semana 12 (Tapering + Test 10K Sábado)",
          "dates": "01 Feb – 07 Feb 2027",
          "phase_type": "Tapering (70–80% 1RM) & Objetivo 10K Sub-50' el Sábado",
          "run_km_target": 16.5,
          "strength_sessions_target": 3,
          "coach_note": "Semana de Tapering respetando tus días L-M-J de gimnasio (activación neural 70–80% 1RM, RIR 3-4) y X-V-S de carrera: el Sábado 06 Feb atacas el 10K Sub-50' y el Domingo 07 Feb disfrutas de tu descanso total.",
          "days": [
            {
              "id": "b3-w12-d1",
              "day_short": "LUN 01 FEB",
              "day_name": "Lunes",
              "modality": "strength",
              "modality_label": "Gimnasio 1 · PAP Lower",
              "title": "Potenciación Tren Inferior ({squat:0.72} Sentadilla, 96h antes del 10K)",
              "duration_min": 30,
              "target_zone": "70–72% 1RM | RIR 4",
              "summary": "Último toque de pierna el lunes (a 4 días completos del 10K del sábado): cargas moderadas a máxima velocidad.",
              "steps": [
                {
                  "name": "Sentadilla Trasera (Velocidad)",
                  "lift": "squat",
                  "sets": 3,
                  "reps": "2",
                  "pct": 0.72,
                  "rir": "RIR 4 (explosivas)"
                },
                {
                  "name": "Sóleo Sentado Ligero",
                  "lift": "soleus",
                  "sets": 2,
                  "reps": "10",
                  "pct": 0.65,
                  "rir": "RIR 4"
                },
                {
                  "name": "Movilidad Completa Cadera/Tobillo",
                  "target": "10 min"
                }
              ]
            },
            {
              "id": "b3-w12-d2",
              "day_short": "MAR 02 FEB",
              "day_name": "Martes",
              "modality": "strength",
              "modality_label": "Gimnasio 2 · Tapering Upper",
              "title": "Tren Superior — Activación Neural 3×3 ({bench:0.80} Banca)",
              "duration_min": 38,
              "target_zone": "78–80% 1RM | RIR 3",
              "summary": "Mantener tono neuromuscular sin desgaste.",
              "steps": [
                {
                  "name": "Press Banca Barra",
                  "lift": "bench",
                  "sets": 3,
                  "reps": "3",
                  "pct": 0.8,
                  "rir": "RIR 3 (rápidas)"
                },
                {
                  "name": "Dominadas Estrictras",
                  "lift": "pullup_load",
                  "sets": 3,
                  "reps": "6",
                  "pct": 0,
                  "rir": "Peso Corporal"
                },
                {
                  "name": "Press Militar Barra",
                  "lift": "ohp",
                  "sets": 2,
                  "reps": "5",
                  "pct": 0.78,
                  "rir": "RIR 3"
                }
              ]
            },
            {
              "id": "b3-w12-d3",
              "day_short": "MIÉ 03 FEB",
              "day_name": "Miércoles",
              "modality": "run",
              "modality_label": "Carrera 1 · Activación Ritmo",
              "title": "3 × 800m a Ritmo 10K (4:55/km)",
              "duration_min": 25,
              "distance_km": 4,
              "target_zone": "Z3-Z4 (156 - 163 ppm)",
              "summary": "Recordatorio neuromuscular del ritmo objetivo a 72h de la prueba.",
              "steps": [
                {
                  "name": "Calentamiento",
                  "target": "1.0 km @ 6:05/km"
                },
                {
                  "name": "3 × 800m",
                  "target": "3 × 800m @ 4:55/km rec 90s"
                },
                {
                  "name": "Enfriamiento",
                  "target": "0.6 km trote"
                }
              ]
            },
            {
              "id": "b3-w12-d4",
              "day_short": "JUE 04 FEB",
              "day_name": "Jueves",
              "modality": "strength",
              "modality_label": "Gimnasio 3 · Movilidad & Core",
              "title": "Sesión Ligera de Torso ({incline_db:0.68}), Fondos & Movilidad",
              "duration_min": 30,
              "target_zone": "65–68% 1RM | RIR 4",
              "summary": "Aprovechamos el jueves de gimnasio para bombeo suave de torso y liberación miofascial.",
              "steps": [
                {
                  "name": "Press Inclinado Mancuernas Ligero",
                  "lift": "incline_db",
                  "sets": 2,
                  "reps": "8",
                  "pct": 0.68,
                  "rir": "RIR 4"
                },
                {
                  "name": "Remo Polea Ligero",
                  "lift": "row_bar",
                  "sets": 2,
                  "reps": "8",
                  "pct": 0.65,
                  "rir": "RIR 4"
                },
                {
                  "name": "Fondos en Paralelas (Activación)",
                  "aux_type": "dips",
                  "sets": 2,
                  "reps": "6",
                  "weight_kg": 0,
                  "rest_sec": 75,
                  "rir": "Peso Corporal (RIR 4)",
                  "target": "2 series × 6 reps @ Peso Corporal (RIR 4)"
                },
                {
                  "name": "Estiramientos Dinámicos & Foam Roller",
                  "target": "12 min"
                }
              ]
            },
            {
              "id": "b3-w12-d5",
              "day_short": "VIE 05 FEB",
              "day_name": "Viernes",
              "modality": "run",
              "modality_label": "Carrera 2 · Activación Pre-10K",
              "title": "Suelta de Piernas 2.5 km + 3 Strides",
              "duration_min": 16,
              "distance_km": 2.5,
              "target_zone": "Z1-Z2 (130 - 145 ppm)",
              "summary": "Apenas 15 minutos suaves el viernes + carga de hidratos para despertar el sábado con Body Battery >85.",
              "steps": [
                {
                  "name": "Rodaje 2.5 km + 3 Strides",
                  "target": "2.5 km @ 6:00/km + 3 rectas de 12s"
                }
              ]
            },
            {
              "id": "b3-w12-d6",
              "day_short": "SÁB 06 FEB",
              "day_name": "Sábado",
              "modality": "run",
              "modality_label": "Carrera 3 · OBJETIVO 10K",
              "title": "Test / Carrera 10K Oficial — Objetivo Sub 50:00 (4:58/km)",
              "duration_min": 50,
              "distance_km": 10,
              "target_zone": "Z4 -> Z5 (160 -> 175 ppm) | 4:58 /km",
              "summary": "Estrategia Negative Split el sábado por la mañana: primeros 3 km a 5:02/km, km 4-8 a 4:57/km y últimos 2 km a <4:50/km.",
              "steps": [
                {
                  "name": "Km 1 a 3 (Control)",
                  "target": "3.0 km @ 5:00-5:02/km (FC < 161 ppm)"
                },
                {
                  "name": "Km 4 a 8 (Crucero Umbral)",
                  "target": "5.0 km @ 4:56-4:58/km (FC 162-166 ppm)"
                },
                {
                  "name": "Km 9 a 10 (Kick Final)",
                  "target": "2.0 km @ 4:45-4:50/km (Z5 hasta meta)"
                }
              ]
            },
            {
              "id": "b3-w12-d7",
              "day_short": "DOM 07 FEB",
              "day_name": "Domingo",
              "modality": "rest",
              "modality_label": "Descanso Total",
              "title": "Descanso Total Dominical — Celebración & Recuperación Post-10K",
              "duration_min": 0,
              "target_zone": "Descanso",
              "summary": "Domingo libre completo tras lograr el objetivo Sub-50'.",
              "steps": [
                {
                  "name": "Descanso Completo",
                  "target": "Descanso total personal y familiar"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

window.NUTRITION_PLAN_DATA = {
  "biometrics": {
    "start_weight_kg": 100.4,
    "intermediate_weight_kg": 90.0,
    "target_weight_kg": 86.5,
    "total_loss_kg": 13.9,
    "estimated_height_cm": 177,
    "estimated_ffm_kg": 73.0,
    "estimated_bf_pct": 27.3,
    "target_bf_pct": 15.6,
    "start_bmi": 32.05,
    "target_bmi": 27.6,
    "age": 33,
    "bmr_mifflin_kcal": 1950,
    "bmr_katch_kcal": 1947,
    "garmin_resting_kcal": 2379,
    "garmin_resting_ratio": 1.22,
    "garmin_avg_active_kcal": 301,
    "garmin_avg_tdee_kcal": 2677,
    "plan_avg_tdee_kcal": 2900,
    "protein_target_g": 185,
    "hydration_goal_ml": 3400,
    "neat_floor_steps": 10000,
    "neat_weekly_avg_steps": 11000,
    "weekly_loss_target_kg": "0.50 – 0.60 kg/sem",
    "estimated_duration_weeks": "24 – 28 semanas (con Diet Breaks)",
    "pace_gain_10k_estimate": "De 54:05 a ~49:50 (Sub-50') · ~2.2 s/km por kg perdido y -40 kg impacto/zancada"
  },
  "flat_option": {
    "target_kcal": 2250,
    "protein_g": 185,
    "carbs_g": 225,
    "fat_g": 68,
    "deficit_kcal": "550 – 650 kcal/día",
    "note": "Si prefieres simplicidad total sin cambiar objetivos cada día, usa 2.250 kcal fijas diarias (misma pérdida semanal; el ciclado solo optimiza glucógeno en carrera)."
  },
  "phase0_checklist": [
    {
      "id": "sleep_reset",
      "title": "1. Reseteo de Sueño & VFC (Prioridad #1)",
      "detail": "Apagar pantallas a las 23:30 y acostarte ≤ 00:15 para encadenar ≥ 7.0–7.5 h reales (meta: VFC ≥ 50 ms y FC reposo ≤ 47 ppm). Corte estricto de cafeína a las 15:00 y 0 alcohol esta semana."
    },
    {
      "id": "weight_base",
      "title": "2. Fijar Peso Base Real (7 días)",
      "detail": "Pésate cada mañana en ayunas tras ir al baño y regístralo en Garmin Connect (o en el tracker de esta pestaña). La media de 7 días será tu Semana 0 real."
    },
    {
      "id": "waist_base",
      "title": "3. Medir Perímetro Abdominal",
      "detail": "Con cinta métrica a la altura del ombligo en ayunas tras exhalar suavemente. Objetivo en definición: bajar 0.5–1.0 cm cada 14 días."
    },
    {
      "id": "calib_maint",
      "title": "4. Calibración a Mantenimiento (~2.650 kcal · 185 g P)",
      "detail": "Durante 7 días practica llegar a 185 g de proteína sin déficit agresivo antes de activar el Bloque 1 (2.286 kcal de media semanal)."
    }
  ],
  "day_types": [
    {
      "id": "gym",
      "badge": "LUNES · MARTES · JUEVES (GYM ~13:30–14:15)",
      "title": "🏋️ Día de Fuerza (5 Comidas · 2.250 kcal)",
      "garmin_tdee_kcal": 2820,
      "garmin_raw_tdee_kcal": 2707,
      "target_kcal": 2250,
      "deficit_kcal": 570,
      "protein_g": 185,
      "carbs_g": 224,
      "fat_g": 68,
      "water_l": 3.4,
      "steps_floor": 10000,
      "focus": "Proteína blindada en 185 g (2.5 g/kg FFM) y carbohidratos concentrados alrededor de tu gimnasio al mediodía (13:30–14:15) para mantener los kilos en barra (RIR 1–2). Nota: Garmin subestima la fuerza (~200 kcal a 85 ppm ópticas) frente a ~290–320 kcal reales.",
      "meals": [
        {
          "time": "08:30 · Comida 1: Desayuno Fuerte en Casa",
          "name": "Tostadas Masa Madre con Ibérico o Huevos en Sartén + Fruta",
          "kcal": 490,
          "macros": "38g P · 52g C · 14g G",
          "items": [
            "75 g de pan 100% integral de masa madre tostado con tomate natural rallado y 5 g de AOVE",
            "80 g de jamón ibérico/serrano magro (o 2 huevos revueltos/tortilla en sartén + 100 ml claras — nunca cocidos)",
            "1 pieza de fruta (kiwi o frutos rojos) + Café solo o con leche desnatada"
          ]
        },
        {
          "time": "12:30 – 13:00 · Comida 2: Pre-Gimnasio Digestivo (60–75 min antes)",
          "name": "Carga Rápida Pre-Fuerza + Creatina",
          "kcal": 260,
          "macros": "24g P · 37g C · 2g G",
          "items": [
            "200 g de Skyr / Queso Fresco Batido 0% (o 1 cazo de Whey Isolate en agua)",
            "1 plátano mediano (110 g) + 2 tortitas de arroz (energía rápida sin pesadez para las 13:30–14:15)",
            "5 g de Creatina Monohidrato + 1 café solo (último café antes de las 15:00; el Lunes añade 15 g Colágeno + Vit C para rodilla/Aquiles)"
          ]
        },
        {
          "time": "15:15 – 15:30 · Comida 3: Comida Principal Post-Gym",
          "name": "Pollo / Solomillo Ternera + Patata Cocida o Arroz Basmati",
          "kcal": 720,
          "macros": "58g P · 82g C · 18g G",
          "items": [
            "220 g de pechuga de pollo/pavo o solomillo/lomo de ternera magra (peso en crudo)",
            "90 g de arroz basmati en crudo (~230 g cocido) o 380–400 g de patata cocida/Airfryer (máximo índice de saciedad)",
            "250 g de verduras salteadas o ensalada grande (brócoli, calabacín, pimientos, espárragos) con 10 g de AOVE"
          ]
        },
        {
          "time": "18:30 · Comida 4: Merienda Saciante",
          "name": "Skyr / Yogur Proteico 0% + Fruta Entera",
          "kcal": 210,
          "macros": "23g P · 21g C · 4g G",
          "items": [
            "200 g de Skyr natural o yogur proteico 0% con canela (o 30 g de Whey en leche desnatada)",
            "1 manzana o pera entera + 6–8 almendras naturales (evita llegar con hambre a la cena)"
          ]
        },
        {
          "time": "20:30 – 21:00 · Comida 5: Cena Temprana para Sueño & VFC",
          "name": "Salmón / Lubina / Sepia a la Plancha + Patata + Ensalada",
          "kcal": 570,
          "macros": "42g P · 32g C · 30g G",
          "items": [
            "200 g de salmón al horno, lubina, dorada, merluza o sepia a la plancha (0% atún)",
            "150 g de patata cocida/asada + parrillada de verduras o ensalada con 50 g de aguacate y 10 g AOVE",
            "Cenar ≥ 2.5 h antes de dormir + 300 mg de Magnesio Bisglicinato 30 min antes de acostarte"
          ]
        }
      ]
    },
    {
      "id": "run_weekday",
      "badge": "MIÉRCOLES · VIERNES (CARRERA 19:00 · Z2 / CALIDAD)",
      "title": "🏃 Día de Carrera Entre Semana (5 Comidas · 2.400 kcal)",
      "garmin_tdee_kcal": 3000,
      "garmin_raw_tdee_kcal": 2997,
      "target_kcal": 2400,
      "deficit_kcal": 600,
      "protein_g": 185,
      "carbs_g": 269,
      "fat_g": 65,
      "water_l": 3.6,
      "steps_floor": 12500,
      "focus": "A 100 kg cada km quemado son ~95 kcal reales. Subimos a 269 g de carbohidratos repartidos en desayuno, comida (sin fibra pesada) y pre-entreno 17:45 para correr en Z2 estricta (140–155 ppm) sin derivar a Z3 ni hundir la VFC nocturna.",
      "meals": [
        {
          "time": "08:30 · Comida 1: Desayuno Energético",
          "name": "Tostadas Masa Madre con Ibérico & Queso Fresco + Fruta",
          "kcal": 540,
          "macros": "38g P · 66g C · 14g G",
          "items": [
            "90 g de pan integral de masa madre con tomate natural, 75 g de jamón serrano/ibérico magro y 50 g de queso fresco",
            "(Alternativa dulce): 65 g de copos de avena cocidos + 1 cazo de Whey + canela + frutos rojos",
            "1 plátano o kiwi + Café"
          ]
        },
        {
          "time": "11:30 · Comida 2: Media Mañana Ligera",
          "name": "Yogur Proteico 0% + Fruta",
          "kcal": 190,
          "macros": "21g P · 24g C · 1g G",
          "items": [
            "200 g de yogur proteico 0% o Skyr natural",
            "1 pieza de fruta de temporada (pera, manzana o 2 mandarinas)"
          ]
        },
        {
          "time": "14:30 · Comida 3: Digestión Limpia Pre-Carrera",
          "name": "Arroz Basmati / Pasta + Pollo o Solomillo",
          "kcal": 730,
          "macros": "54g P · 92g C · 16g G",
          "items": [
            "95 g de arroz basmati o pasta en seco (~245 g cocido) o 420 g de patata asada",
            "210 g de pechuga de pollo/pavo o solomillo de ternera a la plancha",
            "180 g de calabacín, zanahoria o espárragos (evita legumbres o coliflor antes de correr) + 10 g AOVE"
          ]
        },
        {
          "time": "17:45 · Comida 4: Pre-Carrera (75 min antes de las 19:00)",
          "name": "Protocolo Tendón de Aquiles + Glucógeno Rápido",
          "kcal": 310,
          "macros": "22g P · 51g C · 2g G",
          "items": [
            "15 g de Colágeno Hidrolizado + 50 mg Vitamina C en agua (protege tendón de Aquiles y rodilla)",
            "1 plátano maduro + 2 tortitas de arroz con 1 cucharadita de miel + 150 g yogur proteico 0% (o ½ cazo Whey)"
          ]
        },
        {
          "time": "20:45 · Comida 5: Cena Post-Carrera & Recuperación",
          "name": "Salmón / Merluza / Lubina + Boniato Asado + Verdura",
          "kcal": 630,
          "macros": "50g P · 36g C · 32g G",
          "items": [
            "5 g de Creatina Monohidrato + 500 ml de agua con electrolitos/sal marina al llegar de correr",
            "220 g de salmón, merluza, lubina o pollo al horno/Airfryer (0% atún)",
            "180 g de boniato o patata asada + ensalada con 50 g aguacate y 10 g AOVE (repone glucógeno y frena el cortisol nocturno)"
          ]
        }
      ]
    },
    {
      "id": "run_weekend",
      "badge": "SÁBADO (TIRADA LARGA Z2 09:00 AM + RESTAURANTE)",
      "title": "🌅 Sábado: Tirada Larga + Restaurante (4 Comidas · 2.450 kcal)",
      "garmin_tdee_kcal": 3100,
      "garmin_raw_tdee_kcal": 3050,
      "target_kcal": 2450,
      "deficit_kcal": 650,
      "protein_g": 185,
      "carbs_g": 274,
      "fat_g": 68,
      "water_l": 3.8,
      "steps_floor": 14000,
      "focus": "Tu gran motor del déficit semanal (~650–950 kcal en carrera Z2 estricta 140–155 ppm). Aprovecha la sensibilidad a la insulina post-tirada larga para disfrutar tu comida de restaurante al mediodía sin salirte del déficit.",
      "meals": [
        {
          "time": "07:45 · Comida 1: Desayuno Pre-Tirada Larga (75 min antes)",
          "name": "Tostadas con Miel + Plátano + Whey & Colágeno",
          "kcal": 440,
          "macros": "35g P · 68g C · 3g G",
          "items": [
            "70 g de pan tostado (blanco o masa madre suave) con 15 g de miel o mermelada",
            "1 plátano maduro + 25 g de Whey Isolate + 15 g de Colágeno Hidrolizado + café solo",
            "Digestión rápida (<45 min) para salir ligero a las 09:00 AM"
          ]
        },
        {
          "time": "10:30 · Comida 2: Almuerzo Post-Tirada en Casa",
          "name": "Revuelto / Tortilla en Sartén con Ibérico + Creatina",
          "kcal": 440,
          "macros": "36g P · 42g C · 14g G",
          "items": [
            "2 huevos en sartén (revueltos o tortilla — nunca cocidos) + 100 ml claras + 50 g jamón ibérico magro",
            "65 g de pan integral con tomate natural + 1 fruta",
            "5 g de Creatina Monohidrato + 500 ml de agua con electrolitos"
          ]
        },
        {
          "time": "14:30 – 15:30 · Comida 3: 🍽️ Comida Semanal en Restaurante",
          "name": "Estrategia Inteligente Post-Tirada Larga",
          "kcal": 990,
          "macros": "64g P · 104g C · 35g G",
          "items": [
            "Entrante para compartir: Sepia/calamares plancha, pulpo a la brasa, jamón ibérico/cecina, gambas o parrillada de verduras",
            "Plato principal: Solomillo/entrecot a la brasa con patata asada, lubina/dorada/rodaballo al horno o 1 ración de arroz/paella",
            "Regla de oro: Agua con gas/limón en lugar de alcohol/refrescos, no repetir cesta de pan y pedir fruta o café de postre"
          ]
        },
        {
          "time": "20:45 · Comida 4: Cena Ligera de Compensación",
          "name": "Pescado Blanco / Pavo + Crema de Verduras + Patata",
          "kcal": 580,
          "macros": "50g P · 60g C · 16g G",
          "items": [
            "230 g de merluza, bacalao, lenguado o pechuga de pavo a la plancha (0% atún)",
            "Crema casera de calabacín/calabaza (sin nata) + 180 g de patata cocida con 8 g AOVE",
            "1 yogur proteico 0% + 300 mg Magnesio Bisglicinato antes de dormir"
          ]
        }
      ]
    },
    {
      "id": "rest",
      "badge": "DOMINGO (DESCANSO ACTIVO · CAMINATA ≥ 11.000 PASOS)",
      "title": "🧘 Domingo de Descanso Activo (4 Comidas · 2.000 kcal)",
      "garmin_tdee_kcal": 2550,
      "garmin_raw_tdee_kcal": 2528,
      "target_kcal": 2000,
      "deficit_kcal": 550,
      "protein_g": 185,
      "carbs_g": 158,
      "fat_g": 70,
      "water_l": 3.2,
      "steps_floor": 11000,
      "focus": "Tus domingos ya son tu mejor día de NEAT (media real Garmin: 12.689 pasos). Mantenemos 185 g de proteína y bajamos almidones a 158 g priorizando patata, verduras y fibra (30–35 g) para oxidar grasa sin hambre y dormir ≥ 7.5 h.",
      "meals": [
        {
          "time": "09:00 · Comida 1: Desayuno Dominical Completo",
          "name": "Huevos a la Plancha/Revueltos + Aguacate + Ibérico + Fruta",
          "kcal": 520,
          "macros": "40g P · 36g C · 24g G",
          "items": [
            "2 huevos a la plancha o revueltos en sartén + 100 ml claras + 60 g jamón ibérico magro o salmón ahumado (nunca cocidos)",
            "60 g de pan integral de masa madre con 1/3 aguacate y tomate",
            "100 g de frutos rojos o 1 kiwi + Café largo"
          ]
        },
        {
          "time": "14:30 · Comida 2: Comida Dominical en Casa",
          "name": "Asado de Carne Magra / Lubina al Horno + Patata Panadera",
          "kcal": 680,
          "macros": "58g P · 56g C · 25g G",
          "items": [
            "230 g de solomillo/lomo de ternera, pollo de corral asado o lubina/dorada al horno",
            "220 g de patata al horno con romero + ensalada grande de brotes, tomate y espárragos con 10 g AOVE",
            "5 g de Creatina Monohidrato"
          ]
        },
        {
          "time": "18:00 · Comida 3: Merienda Saciante",
          "name": "Bol de Skyr 0% con Nueces y Manzana",
          "kcal": 250,
          "macros": "26g P · 22g C · 7g G",
          "items": [
            "250 g de Skyr 0% o Queso Fresco Batido 0% con canela",
            "12 g de nueces naturales + 1 manzana troceada"
          ]
        },
        {
          "time": "20:30 · Comida 4: Cena Temprana Pre-Lunes",
          "name": "Sepia / Calamar / Gambas a la Plancha + Salteado + Boniato",
          "kcal": 550,
          "macros": "61g P · 44g C · 14g G",
          "items": [
            "250 g de sepia, calamar a la plancha, gambas al ajillo o pechuga de pollo (0% atún)",
            "300 g de verduras salteadas (champiñones, espárragos trigueros, calabacín) + 150 g boniato/patata + 10 g AOVE",
            "300 mg de Magnesio Bisglicinato + acostarse ≤ 00:15 para arrancar el Lunes con VFC > 50 ms"
          ]
        }
      ]
    }
  ],
  "phases_periodized": [
    {
      "phase": "Fase 0 · Semana de Reseteo (1 sem)",
      "weight_range": "Peso Base (~100.4 kg)",
      "kcal_avg": "~2.650 kcal/día (Mantenimiento · 185g P)",
      "tag": "RESETEO",
      "running_impact": "Sin déficit agresivo aún: objetivo devolver VFC ≥ 50 ms, FC reposo ≤ 47 ppm, acostarse ≤ 00:15 y registrar 7 pesajes seguidos en Garmin + perímetro abdominal."
    },
    {
      "phase": "Bloque 1 · Semanas 1 a 8 (Arranque)",
      "weight_range": "100.4 → ~96.0 kg (-4.4 kg)",
      "kcal_avg": "2.286 kcal/día media (2.400 / 2.450 / 2.250 / 2.000)",
      "tag": "DÉFICIT",
      "running_impact": "-4 a -5 cm de cintura manteniendo el 100% de tus 1RM. Tu VO2máx relativo sube a ~46.0 mL/kg/min y el impacto en rodilla baja ~15 kg por zancada."
    },
    {
      "phase": "Diet Break 1 · Semanas 9 a 10 (Pausa Metabólica)",
      "weight_range": "Estabilizar ~96.0 kg (±0.3 kg)",
      "kcal_avg": "~2.750 kcal/día (+carbohidratos · 180g P)",
      "tag": "DIET BREAK",
      "running_impact": "Basado en estudio MATADOR: normaliza leptina y T3, recarga glucógeno muscular, sube tu VFC a zona verde y frena la adaptación metabólica antes del Bloque 2."
    },
    {
      "phase": "Bloque 2 · Semanas 11 a 18 (Consolidación)",
      "weight_range": "96.0 → ~91.5 kg (-4.5 kg)",
      "kcal_avg": "2.180 kcal/día (-100 kcal o +1.000 pasos)",
      "tag": "DÉFICIT",
      "running_impact": "Al acercarte a 90 kg (~19% grasa est.), tu VO2máx sube a ~48.5 mL/kg/min, tu ritmo 10K proyectado baja a ~5:08/km (51:20) y las dominadas se sienten mucho más ligeras."
    },
    {
      "phase": "Diet Break 2 · Semanas 19 a 20 (Consolidación)",
      "weight_range": "Estabilizar ~91.5 kg (±0.3 kg)",
      "kcal_avg": "~2.650 kcal/día (Mantenimiento · 180g P)",
      "tag": "DIET BREAK",
      "running_impact": "Asientas ~9 kg menos sin fatiga crónica ni hambre descontrolada y preparas un pico de fuerza y carrera para el último bloque."
    },
    {
      "phase": "Bloque 3 · Semanas 21 a 28 (Definición Final)",
      "weight_range": "91.5 → ~86.5 kg (-5.0 kg · META)",
      "kcal_avg": "2.100 kcal/día (nunca < 2.000 kcal media)",
      "tag": "META FINAL",
      "running_impact": "Alcanzas ~15.5% grasa estimada conservando ~73 kg FFM. VO2máx relativo ~50.5–51 mL/kg/min, 10K proyectado Sub-50:00 (~4:59/km) y -40 kg menos de carga por zancada en rodilla."
    }
  ],
  "vo2_and_pace_projection": [
    { "stage": "Hoy (Base)", "weight_kg": 100.4, "loss_kg": "0 kg", "bf_est": "~27.3%", "vo2_rel": "43.2", "pace_10k": "5:31 /km", "time_10k": "54:05", "knee_load": "~281 kg/paso" },
    { "stage": "Hito Bloque 1", "weight_kg": 95.0, "loss_kg": "-5.4 kg", "bf_est": "~23.4%", "vo2_rel": "45.7", "pace_10k": "~5:19 /km", "time_10k": "~53:10", "knee_load": "~266 kg/paso" },
    { "stage": "Hito Intermedio", "weight_kg": 90.0, "loss_kg": "-10.4 kg", "bf_est": "~19.1%", "vo2_rel": "48.2", "pace_10k": "~5:08 /km", "time_10k": "~51:20", "knee_load": "~252 kg/paso" },
    { "stage": "Meta Óptima", "weight_kg": 86.0, "loss_kg": "-14.4 kg", "bf_est": "~15.3%", "vo2_rel": "50.4", "pace_10k": "~4:59 /km", "time_10k": "~49:53 (Sub-50')", "knee_load": "~241 kg/paso (-40 kg)" }
  ],
  "science_explainer": [
    {
      "badge": "1 · BIOQUÍMICA",
      "title": "Cómo sale físicamente la grasa (y por qué la báscula engaña)",
      "summary": "Lipólisis → Transporte → β-oxidación mitocondrial: el 84% de la grasa oxidada se exhala como CO₂ y el 16% sale como H₂O.",
      "points": [
        "El déficit energético sostenido activa ATGL/HSL para liberar ácidos grasos del adipocito; sin déficit global de 24h, los ácidos grasos movilizados vuelven a almacenarse.",
        "La Zona 2 (140–155 ppm) no quema grasa por magia: es útil porque te permite gastar ~95 kcal/km con muy poca fatiga nerviosa y menor hambre compensatoria que Z3/HIIT.",
        "En un atleta de 100 kg, el glucógeno (1 g retiene 3–4 g de agua), el sodio y la inflamación muscular mueven la báscula ±1.5–2.0 kg en 48 h. Usa siempre la media móvil de 7 días."
      ]
    },
    {
      "badge": "2 · DECODIFICADOR GARMIN",
      "title": "TMB pura (1.950) vs. Garmin Resting (2.379) y los 2 sesgos de tu reloj",
      "summary": "Tus calorías 'en reposo' de Garmin NO son tu TMB pura: incluyen un factor ~1.22× de actividad sedentaria basal.",
      "points": [
        "Mifflin-St Jeor (100.4 kg · 177 cm · 33a) = 1.950 kcal; Katch-McArdle (73 kg FFM) = 1.947 kcal. Garmin Resting (2.379 kcal mediana) ya suma ~430 kcal de vida básica diaria.",
        "Sesgo en fuerza: en tus 51 sesiones (42.8 min), la FC óptica marcó 85.1 ppm y solo 200 kcal/sesión; el gasto real en 100 kg con cargas altas es ~280–320 kcal.",
        "Precisión en carrera: tus rodajes queman ~94–95 kcal/km (~0.95 kcal/kg/km). No persigas el 'IMC 21 (66 kg)' de Garmin: tu FFM ya ronda los 73 kg."
      ]
    },
    {
      "badge": "3 · EL FACTOR OCULTO: SUEÑO",
      "title": "Por qué dormir < 7 h sabotea tu pérdida de grasa (tus 181 noches)",
      "summary": "En tus datos reales, dormir < 6 h frente a ≥ 7 h desploma tu Body Battery de 81.4 a 63.4 (-18 pts), baja la VFC y eleva la FC reposo.",
      "points": [
        "Estudio Nedeltcheva et al. (Ann Intern Med 2010): con idéntico déficit calórico, dormir 5.5 h vs 8.5 h redujo la pérdida de grasa un 55% y aumentó la pérdida muscular un 60%.",
        "La falta de sueño sube cortisol (retención hídrica + grasa visceral) y grelina (hambre nocturna a partir de las 23:30–01:00 AM).",
        "Tu meta operativa: ≥ 70% de noches ≥ 7.0 h, acostarte ≤ 00:15 y corte absoluto de cafeína a las 15:00."
      ]
    },
    {
      "badge": "4 · MÚSCULO & ADAPTACIÓN",
      "title": "Partición de nutrientes y por qué usamos Diet Breaks cada 8 semanas",
      "summary": "Para que >90% del peso perdido sea grasa y no músculo: tensión mecánica alta + 185 g proteína + ritmo de 0.5–0.6 kg/sem.",
      "points": [
        "Fuerza en déficit: mantén los kilos en barra (RIR 1–2). Si aparece fatiga (Ámbar/Rojo), recorta 1 serie de accesorios, nunca el peso de los básicos.",
        "Al bajar peso, tu TDEE cae por menor masa y por recorte inconsciente de NEAT: por eso blindamos un suelo de ≥ 10.000 pasos/día (media ≥ 11.000).",
        "Cada 8 semanas hacemos 2 semanas a mantenimiento (Diet Break) para recuperar leptina, glucógeno y VFC."
      ]
    }
  ],
  "decision_algorithm_14d": [
    {
      "condition": "Bajas 0.45 – 0.70 kg/sem + cintura baja + fuerza estable + VFC ≥ 48 ms",
      "status": "ZONA ÓPTIMA",
      "badge": "green",
      "action": "No toques nada. Mantén calorías, pasos y entrenamiento 2 semanas más."
    },
    {
      "condition": "Bajas < 0.25 kg/sem (y cintura igual) con adherencia > 90% y pasos ≥ 10.500",
      "status": "AJUSTAR DÉFICIT",
      "badge": "amber",
      "action": "Recorta -150 kcal/día (de carbohidratos/grasas, nunca proteína) O sube +1.500 pasos/día."
    },
    {
      "condition": "Bajas < 0.25 kg/sem pero adherencia < 80% o fines de semana libres",
      "status": "FUGA CALÓRICA",
      "badge": "amber",
      "action": "No bajes calorías objetivo. Audita aceites, salsas, picoteos nocturnos y comidas sociales."
    },
    {
      "condition": "Bajas > 0.90 kg/sem (pasadas Sem 1–2) o cae tu fuerza > 5%",
      "status": "MUY RÁPIDO",
      "badge": "amber",
      "action": "Sube +150–200 kcal/día en carbohidratos los días de entrenamiento para proteger músculo."
    },
    {
      "condition": "VFC 7d < 45 ms + RHR ≥ +4 ppm + sueño < 6.5 h varios días",
      "status": "FRENO CORTISOL",
      "badge": "red",
      "action": "Haz 3 días a mantenimiento (+400 kcal CH), acuéstate a las 23:30 y cambia calidad por Z2 suave."
    }
  ],
  "supplements_and_rules": [
    {
      "title": "1. Regla del Semáforo Garmin en Definición (Verde / Ámbar / Rojo)",
      "detail": "Verde (VFC ≥ 50 ms, sueño ≥ 7h): 100% del plan. Ámbar (VFC 45–49 ms): mantén pesos en barra pero quita 1 serie accesoria y pasa carrera de calidad a Z2. Rojo (VFC < 45 ms 3+ días): caminata rápida Z1 + sube 250–300 kcal en carbohidratos."
    },
    {
      "title": "2. Corte de Cafeína a las 15:00 & Magnesio Bisglicinato (300 mg)",
      "detail": "La cafeína tiene vida media de 5–7 h: un café a las 17:00 fragmenta tu sueño profundo y explica parte de tus ~48 min despierto nocturnos. Toma 300 mg de Magnesio Bisglicinato 30 min antes de dormir."
    },
    {
      "title": "3. Creatina (5 g/día) + Colágeno (15 g + Vit C en Pierna/Carrera)",
      "detail": "5 g de creatina diarios blindan tu fuerza en déficit (ojo: al empezar puede subir +0.8–1.5 kg de agua intramuscular beneficiosa, no es grasa). El colágeno 60 min antes de pierna/carrera protege rodilla derecha y tendón de Aquiles."
    },
    {
      "title": "4. 100% Adaptado a tus Gustos (0% Huevos Cocidos · 0% Atún · Restaurante Sábado)",
      "detail": "Proteínas principales: pollo, pavo, solomillo/lomo ternera, jamón ibérico/serrano magro, salmón, lubina, dorada, merluza, bacalao, sepia/calamar, gambas, Skyr 0%, Whey Isolate y huevos solo en sartén (revueltos, tortilla o plancha)."
    },
    {
      "title": "5. Suelo Inviolable de NEAT: ≥ 10.000 pasos/día (Media ≥ 11.000)",
      "detail": "En déficit el cerebro recorta movimiento inconsciente. El 46% de tus días bajaste de 10.000 pasos: blinda el suelo de 10.000 pasos diarios y mantén tu gran hábito dominical (~12.700 pasos)."
    }
  ],
  "modular_menu": {
    "formula_summary": "1 Desayuno (~490) + 2 Almuerzo/Merienda (~230 × 2) + 1 Comida Base (~720) + 1 Cena Base (~570) = 2.250 kcal · 185 g Proteína · 224 g Carbos · 68 g Grasas",
    "day_switches": [
      { "day_type": "Fuerza (Lun · Mar · Jue) / Plan Fijo", "kcal": "2.250 kcal", "rule": "Bloques base tal cual: 1 Desayuno + 2 Tomas (Pre-Gym + Merienda) + 1 Comida + 1 Cena." },
      { "day_type": "Carrera Entre Semana (Mié · Vie)", "kcal": "2.400 kcal", "rule": "Mismos bloques + 1 Extra Carrera antes de las 19:00 (+1 plátano o 2 tortitas de arroz con 15 g miel ≈ +150 kcal / +37 g CH)." },
      { "day_type": "Sábado (Tirada 09:00 + Restaurante)", "kcal": "2.450 kcal", "rule": "Pre-tirada ligero (pan + miel + plátano + Whey) + Post-tirada (D2 ligero) + Restaurante mediodía (~980 kcal) + 1 Cena Base (N2 o N3)." },
      { "day_type": "Domingo (Descanso Activo ≥ 11k pasos)", "kcal": "2.000 kcal", "rule": "1 Desayuno + 1 sola Merienda (sin media mañana) + 1 Comida Base con ½ ración de arroz/patata (+extra verdura) + 1 Cena Base." }
    ],
    "categories": [
      {
        "id": "breakfasts",
        "label": "Desayunos (3 opciones)",
        "short_label": "Desayunos (3)",
        "slot_target": "~490 kcal · 38 g P · 52 g C · 14 g G",
        "options": [
          {
            "code": "D1",
            "name": "Tostadas Masa Madre con Jamón Ibérico + Skyr",
            "kcal": 486,
            "macros": "38g P · 52g C · 14g G",
            "prep_min": "4 min",
            "items": [
              "75 g de pan 100% integral de masa madre tostado + tomate natural rallado + 5 g AOVE",
              "75 g de jamón serrano o ibérico magro",
              "150 g de Skyr natural 0% + 1 kiwi o 100 g frutos rojos + café"
            ]
          },
          {
            "code": "D2",
            "name": "Revuelto o Tortilla en Sartén + Tostada + Fruta",
            "kcal": 487,
            "macros": "38g P · 50g C · 15g G",
            "prep_min": "6 min",
            "items": [
              "2 huevos camperos + 150 ml claras en sartén (revuelto, tortilla o plancha — nunca cocidos) con 5 g AOVE",
              "70 g de pan integral de masa madre tostado con tomate natural",
              "1 pieza de fruta (manzana, pera o kiwi) + café"
            ]
          },
          {
            "code": "D3",
            "name": "Bol / Porridge de Avena Proteico con Frutos Rojos",
            "kcal": 485,
            "macros": "38g P · 54g C · 13g G",
            "prep_min": "5 min",
            "items": [
              "60 g de copos de avena suaves cocidos en 200 ml leche desnatada o bebida vegetal sin azúcar + canela",
              "1 cazo (30 g) de Proteína Whey Isolate (mezclar fuera del fuego)",
              "100 g de frutos rojos + 12 g de nueces o almendras picadas + café"
            ]
          }
        ]
      },
      {
        "id": "snacks",
        "label": "Almuerzo & Merienda (3 opciones · 2 tomas/día)",
        "short_label": "Almuerzo / Merienda (3)",
        "slot_target": "~230 kcal · 23 g P · 28 g C · 3 g G (por toma)",
        "options": [
          {
            "code": "S1",
            "name": "Pre-Entreno Rápido (Ideal 60 min antes de Gym o Carrera)",
            "kcal": 230,
            "macros": "23g P · 30g C · 2g G",
            "prep_min": "2 min",
            "items": [
              "200 g de Skyr natural 0% o Queso Fresco Batido 0% (o 25 g Whey en agua)",
              "1 plátano mediano (110 g) + 1 tortita de arroz sin sal",
              "Tip entreno: añade aquí 5 g creatina (y 15 g colágeno + Vit C antes de pierna/carrera)"
            ]
          },
          {
            "code": "S2",
            "name": "Bol Saciante de Skyr 0% + Fruta Entera + Almendras",
            "kcal": 232,
            "macros": "23g P · 26g C · 4g G",
            "prep_min": "2 min",
            "items": [
              "200 g de Skyr natural 0% o yogur proteico 0% con canela",
              "1 manzana o pera entera troceada",
              "8 g de almendras o nueces naturales sin sal (máxima saciedad para la tarde)"
            ]
          },
          {
            "code": "S3",
            "name": "Batido Whey + 2 Tortitas de Arroz + Fruta",
            "kcal": 226,
            "macros": "24g P · 28g C · 2g G",
            "prep_min": "1 min",
            "items": [
              "1 cazo (30 g) de Proteína Whey Isolate con agua fría",
              "2 tortitas de arroz integral sin sal",
              "1 kiwi, 1 manzana pequeña o 2 mandarinas (cero preparación, ideal oficina/tarde)"
            ]
          }
        ]
      },
      {
        "id": "lunches",
        "label": "Comidas Base (4 opciones)",
        "short_label": "Comidas (4)",
        "slot_target": "~720 kcal · 58 g P · 82 g C · 18 g G",
        "options": [
          {
            "code": "C1",
            "name": "Pechuga de Pollo a la Plancha + Arroz Basmati + Verdura",
            "kcal": 713,
            "macros": "58g P · 82g C · 17g G",
            "prep_min": "12 min",
            "items": [
              "220 g de pechuga de pollo o pavo a la plancha (peso en crudo) con especias/limón",
              "90 g de arroz basmati en seco (~230 g cocido o 2 vasitos rápidos)",
              "250 g de calabacín, pimientos o brócoli salteados/plancha con 12 g de AOVE"
            ]
          },
          {
            "code": "C2",
            "name": "Solomillo / Filete de Ternera + Patata Airfryer + Ensalada",
            "kcal": 723,
            "macros": "58g P · 80g C · 19g G",
            "prep_min": "15 min",
            "items": [
              "220 g de solomillo, lomo o filetes de ternera magra a la plancha (peso en crudo)",
              "380–400 g de patata troceada en Airfryer/horno o cocida (top saciedad)",
              "Ensalada grande de brotes verdes y tomate natural con 10 g de AOVE y vinagre"
            ]
          },
          {
            "code": "C3",
            "name": "Pasta con Carne Picada Magra de Pavo y Tomate Natural",
            "kcal": 721,
            "macros": "58g P · 84g C · 17g G",
            "prep_min": "12 min",
            "items": [
              "90 g de pasta (macarrones o espaguetis, peso en seco)",
              "220 g de carne picada magra de pavo (o pollo) salteada con ajo, orégano y 10 g AOVE",
              "150 g de tomate triturado natural (sin azúcar) + 150 g de champiñones o calabacín (ideal día de carrera)"
            ]
          },
          {
            "code": "C4",
            "name": "Salteado de Pavo/Pollo + Boniato Asado + Brócoli/Calabacín",
            "kcal": 722,
            "macros": "58g P · 82g C · 18g G",
            "prep_min": "15 min",
            "items": [
              "220 g de tiras de pechuga de pavo o pollo salteadas con curry, pimentón o salsa de soja baja en sal",
              "350 g de boniato (batata) asado en Airfryer o microondas (8 min)",
              "250 g de brócoli y calabacín con 12 g de AOVE"
            ]
          }
        ]
      },
      {
        "id": "dinners",
        "label": "Cenas Base (4 opciones · 0% atún · 0% huevo cocido)",
        "short_label": "Cenas (4)",
        "slot_target": "~570 kcal · 43 g P · 34 g C · 30 g G",
        "options": [
          {
            "code": "N1",
            "name": "Salmón al Horno/Airfryer + Patata Cocida + Ensalada",
            "kcal": 574,
            "macros": "43g P · 33g C · 30g G",
            "prep_min": "12 min",
            "items": [
              "200 g de lomo de salmón fresco al horno o Airfryer (10 min a 190°C)",
              "160 g de patata cocida/vapor (o en microondas)",
              "Ensalada grande de brotes y tomate con 5 g de AOVE (el salmón ya aporta Omega-3 de calidad)"
            ]
          },
          {
            "code": "N2",
            "name": "Lubina / Dorada / Merluza + Patata + Aguacate",
            "kcal": 569,
            "macros": "43g P · 34g C · 29g G",
            "prep_min": "12 min",
            "items": [
              "220 g de lomos de merluza, lubina, dorada o bacalao a la plancha/horno",
              "160 g de patata cocida/asada + parrillada de espárragos o calabacín",
              "½ aguacate (~75 g) + 12 g de AOVE"
            ]
          },
          {
            "code": "N3",
            "name": "Sepia / Calamar / Gambas a la Plancha + Boniato + Verduras",
            "kcal": 568,
            "macros": "44g P · 35g C · 28g G",
            "prep_min": "10 min",
            "items": [
              "250 g de sepia limpia, calamar o gambas a la plancha con ajo y perejil",
              "160 g de boniato o patata asada",
              "250 g de champiñones y espárragos salteados con 15 g AOVE + 50 g aguacate"
            ]
          },
          {
            "code": "N4",
            "name": "Tortilla Francesa / Revuelto en Sartén + Ibérico + Pan Masa Madre",
            "kcal": 574,
            "macros": "42g P · 34g C · 30g G",
            "prep_min": "6 min",
            "items": [
              "2 huevos + 150 ml claras en tortilla francesa o revuelto en sartén (nunca cocidos) con 10 g AOVE",
              "60 g de jamón ibérico o serrano magro",
              "60 g de pan integral de masa madre + ensalada de tomate con 50 g aguacate (cena exprés 6 min)"
            ]
          }
        ]
      }
    ],
    "weekly_schedule": [
      { "day": "Lunes", "type": "Fuerza · Pierna 4:2", "kcal": "2.250 kcal", "breakfast": "D1 · Ibérico + Skyr", "snack1": "S1 · Pre-Gym (12:45)", "lunch": "C1 · Pollo + Arroz Basmati", "snack2": "S2 · Skyr + Manzana", "dinner": "N1 · Salmón + Patata" },
      { "day": "Martes", "type": "Fuerza · Upper A", "kcal": "2.250 kcal", "breakfast": "D2 · Revuelto + Tostada", "snack1": "S1 · Pre-Gym (12:45)", "lunch": "C2 · Ternera + Patata Airfryer", "snack2": "S3 · Whey + Tortitas", "dinner": "N2 · Merluza/Lubina + Aguacate" },
      { "day": "Miércoles", "type": "Carrera Z2 (19:00)", "kcal": "2.400 kcal", "breakfast": "D3 · Porridge Avena Whey", "snack1": "S2 · Media Mañana (11:30)", "lunch": "C3 · Pasta + Pavo Picado", "snack2": "S1 + Extra Carrera (17:45)", "dinner": "N3 · Sepia/Gambas + Boniato" },
      { "day": "Jueves", "type": "Fuerza · Upper B", "kcal": "2.250 kcal", "breakfast": "D1 · Ibérico + Skyr", "snack1": "S1 · Pre-Gym (12:45)", "lunch": "C4 · Salteado Pavo + Boniato", "snack2": "S2 · Skyr + Pera", "dinner": "N4 · Tortilla + Ibérico + Pan" },
      { "day": "Viernes", "type": "Carrera Calidad/Z2", "kcal": "2.400 kcal", "breakfast": "D2 · Revuelto + Tostada", "snack1": "S3 · Media Mañana (11:30)", "lunch": "C1 · Pollo + Arroz Basmati", "snack2": "S1 + Extra Carrera (17:45)", "dinner": "N1 · Salmón + Patata" },
      { "day": "Sábado", "type": "Tirada Larga + Rest.", "kcal": "2.450 kcal", "breakfast": "Pre-Tirada (Pan + Miel + Whey)", "snack1": "Post-Tirada (D2 ligero 10:30)", "lunch": "🍽️ Restaurante Mediodía (~980 kcal)", "snack2": "— (incluido en restaurante)", "dinner": "N2 · Merluza/Lubina + Patata" },
      { "day": "Domingo", "type": "Descanso Activo (11k)", "kcal": "2.000 kcal", "breakfast": "D2 · Huevos Plancha + Pan", "snack1": "— (sin media mañana)", "lunch": "C2 (½ patata) · Ternera Horno", "snack2": "S2 · Skyr + Nueces + Manzana", "dinner": "N3 · Sepia/Gambas + Boniato" }
    ],
    "shopping_list": [
      {
        "aisle": "🥩 Carnicería & Embutido",
        "items": [
          { "id": "shop_chicken", "name": "Pechuga de pollo o pavo fresca", "qty": "700 g (3 comidas · ~220 g/ración)" },
          { "id": "shop_turkey_mince", "name": "Carne picada magra de pavo (o pollo)", "qty": "250 g (1 comida pasta)" },
          { "id": "shop_beef", "name": "Solomillo o filetes de ternera magra", "qty": "450 g (2 comidas · ~220 g/ración)" },
          { "id": "shop_ham", "name": "Jamón serrano o ibérico magro en lonchas", "qty": "350 – 400 g" }
        ]
      },
      {
        "aisle": "🐟 Pescadería (0% Atún)",
        "items": [
          { "id": "shop_salmon", "name": "Salmón fresco (2 lomos de ~200 g)", "qty": "400 g (2 cenas N1)" },
          { "id": "shop_whitefish", "name": "Merluza, lubina o dorada en lomos", "qty": "450 g (2 cenas N2)" },
          { "id": "shop_seafood", "name": "Sepia limpia, calamar o gambas peladas", "qty": "500 g (2 cenas N3)" }
        ]
      },
      {
        "aisle": "🥛 Lácteos & Huevos",
        "items": [
          { "id": "shop_eggs", "name": "Huevos camperos talla L (solo sartén)", "qty": "1 docena (12 uds)" },
          { "id": "shop_eggwhites", "name": "Claras de huevo líquidas pasteurizadas", "qty": "1 brick (1 L)" },
          { "id": "shop_skyr", "name": "Skyr natural 0% o Yogur Proteico 0%", "qty": "1,8 – 2,0 kg (~9–10 tomas)" },
          { "id": "shop_milk", "name": "Leche desnatada o bebida vegetal sin azúcar", "qty": "1 L (café y porridge)" }
        ]
      },
      {
        "aisle": "🍞 Panadería & Carbohidratos",
        "items": [
          { "id": "shop_bread", "name": "Pan 100% integral de masa madre (rebanado)", "qty": "1 hogaza (~600 g)" },
          { "id": "shop_potato", "name": "Patata para cocer / Airfryer", "qty": "1,5 kg" },
          { "id": "shop_sweetpotato", "name": "Boniato (batata)", "qty": "800 g" },
          { "id": "shop_rice", "name": "Arroz basmati (seco o vasitos rápidos)", "qty": "250 g/sem (1 paquete)" },
          { "id": "shop_pasta", "name": "Pasta (macarrones/espaguetis)", "qty": "100 g/sem (1 paquete)" },
          { "id": "shop_oats", "name": "Copos de avena suaves + Tortitas de arroz sin sal", "qty": "1 paquete de cada" }
        ]
      },
      {
        "aisle": "🥦 Fruta & Verdura",
        "items": [
          { "id": "shop_bananas", "name": "Plátanos medianos", "qty": "7 – 8 unidades" },
          { "id": "shop_fruit", "name": "Manzanas, peras o kiwis", "qty": "7 – 8 unidades" },
          { "id": "shop_berries", "name": "Frutos rojos (frescos o congelados)", "qty": "1 bandeja (250 g)" },
          { "id": "shop_tomato", "name": "Tomate natural (tostadas y ensaladas)", "qty": "1 kg" },
          { "id": "shop_avocado", "name": "Aguacates", "qty": "3 unidades" },
          { "id": "shop_greens", "name": "Bolsas de brotes verdes / ensalada lavada", "qty": "2 – 3 bolsas" },
          { "id": "shop_veggies", "name": "Verdura variada (calabacín, brócoli, champiñón, espárragos, pimiento)", "qty": "2 kg (fresca o congelada)" }
        ]
      },
      {
        "aisle": "🫙 Despensa & Suplementos",
        "items": [
          { "id": "shop_aove", "name": "Aceite de Oliva Virgen Extra (AOVE)", "qty": "En casa (~200 ml/sem)" },
          { "id": "shop_tomatocrushed", "name": "Tomate triturado natural sin azúcar", "qty": "1 bote (400 g)" },
          { "id": "shop_nuts", "name": "Almendras o nueces naturales sin sal + Miel natural", "qty": "1 bolsa (150 g) + 1 tarro" },
          { "id": "shop_whey", "name": "Proteína Whey Isolate", "qty": "~250 g/sem (~8 cazos)" },
          { "id": "shop_supps", "name": "Creatina (5g/d) · Colágeno + Vit C · Magnesio Bisglicinato (300mg)", "qty": "Stock mensual" }
        ]
      }
    ]
  }
};


