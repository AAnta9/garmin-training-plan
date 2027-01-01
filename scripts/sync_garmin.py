#!/usr/bin/env python3
"""
Sincronizador Oficial de Garmin Connect Personal API (09:00 AM Daily Coach Sync).
Intercambia la Personal API Key (GCDC_...) por un JWT de 24h, descarga las métricas
de los últimos 6 meses (actividades, VFC/HRV, sueño, Body Battery, FC reposo, estrés,
zonas de FC, peso y Fitness Age), calcula carga aguda/crónica (ACWR), CTL/ATL/TSB,
Readiness matutino y actualiza data/garmin_data.json para la web app.
"""

from __future__ import annotations

import json
import math
import os
import statistics
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

BASE_URL = os.environ.get("GARMIN_PERSONAL_API_BASE_URL", "https://personal.connectapi.garmin.com")
TOKEN_PATH = "/personalapitoken-service/personal-api/personal-api-key/token"

REPO_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = REPO_ROOT / "data_raw"
OUT_DIR = REPO_ROOT / "data"
OUT_FILE = OUT_DIR / "garmin_data.json"

KEY_PATHS = [
    Path.home() / ".config" / "garmin" / "connect-personal-api-key",
    Path.home() / ".gemini" / "garmin_api_key",
]


def get_api_keys() -> list[str]:
    keys: list[str] = []
    for env_name in ("GARMIN_API_KEY", "GARMIN_PERSONAL_API_KEY", "GARMIN_RAW_API_KEY"):
        val = os.environ.get(env_name, "").strip()
        if val and not val.startswith("${") and val not in keys:
            keys.append(val)
    for kp in KEY_PATHS:
        if kp.exists():
            val = kp.read_text().strip()
            if val and val not in keys:
                keys.append(val)
    return keys


def get_api_key() -> str | None:
    keys = get_api_keys()
    return keys[0] if keys else None


def exchange_token(api_key: str) -> str:
    req = urllib.request.Request(
        BASE_URL + TOKEN_PATH,
        method="POST",
        headers={
            "Accept": "*/*",
            "Authorization": f"ApiKey {api_key}",
            "User-Agent": "GarminHybridCoach/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8").strip().strip('"')


def exchange_any_token(keys: list[str]) -> str:
    last_err: Exception | None = None
    for k in keys:
        try:
            return exchange_token(k)
        except Exception as e:
            last_err = e
    raise last_err if last_err else RuntimeError("No se pudo intercambiar la clave de Garmin API")


def api_get(token: str, path: str, params: dict[str, Any] | None = None) -> Any:
    url = BASE_URL + path
    if params:
        url += "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "Accept": "application/json",
            "Authorization": f"Bearer {token}",
            "User-Agent": "GarminHybridCoach/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            raw = resp.read().decode("utf-8").strip()
            return json.loads(raw) if raw else None
    except urllib.error.HTTPError as e:
        print(f"[WARN] HTTP {e.code} on {path}")
        return None
    except Exception as e:
        print(f"[WARN] Error on {path}: {e}")
        return None


def fetch_chunks(chunk_days: int, start_d: date, end_d: date, fn) -> list[dict]:
    results = []
    cur = start_d
    while cur <= end_d:
        end_c = min(cur + timedelta(days=chunk_days - 1), end_d)
        res = fn(cur, end_c)
        if res:
            if isinstance(res, list):
                results.extend(res)
            elif isinstance(res, dict) and "data" in res:
                results.extend(res["data"])
            else:
                results.append(res)
        cur = end_c + timedelta(days=1)
    return results


def sync_from_api(force_full: bool = False) -> None:
    api_keys = get_api_keys()
    if not api_keys:
        print("[INFO] No se encontró GARMIN_API_KEY en entorno; usando caché local en data_raw/ si existe.")
        return

    # Si ya descargamos hace menos de 5 minutos y no es force_full, reutilizamos data_raw
    if not force_full and (RAW_DIR / "activities.json").exists():
        mtime = (RAW_DIR / "activities.json").stat().st_mtime
        if time.time() - mtime < 300:
            print("[INFO] Caché en data_raw/ es reciente (<5 min). Procesando datos...")
            return

    RAW_DIR.mkdir(parents=True, exist_ok=True)
    token = exchange_any_token(api_keys)
    today = date.today()
    start_6m = today - timedelta(days=185)
    start_1y = today - timedelta(days=365)
    since_act = today - timedelta(days=330)

    print(f"[SYNC] Descargando datos de Garmin Connect Personal API hasta {today.isoformat()}...")
    profile = api_get(token, "/userprofile-service/userprofile/settings")
    hr_zones = api_get(token, "/biometric-service/heartRateZones/v2")
    fitness_age = api_get(token, f"/fitnessage-service/fitnessage/v2/{today.isoformat()}")
    weight_data = api_get(token, f"/weight-service/weight/range/{start_1y.isoformat()}/{today.isoformat()}")
    maxmet_data = api_get(token, f"/metrics-service/metrics/maxmet/daily/{start_6m.isoformat()}/{today.isoformat()}")
    (RAW_DIR / "profile.json").write_text(
        json.dumps(
            {
                "profile": profile,
                "hr_zones": hr_zones,
                "fitness_age": fitness_age,
                "weight": weight_data,
                "maxmet": maxmet_data,
            },
            indent=2,
        )
    )

    activities = []
    offset = 0
    while True:
        page = api_get(
            token,
            "/activitylist-service/activities/search/activities",
            {"start": offset, "limit": 100, "startDate": since_act.isoformat(), "endDate": (today + timedelta(days=1)).isoformat()},
        )
        if not page:
            break
        activities.extend(page)
        if len(page) < 100:
            break
        offset += 100
    (RAW_DIR / "activities.json").write_text(json.dumps(activities, indent=2))

    hrv_data = api_get(token, f"/hrv-service/hrv/daily/{start_6m.isoformat()}/{today.isoformat()}")
    (RAW_DIR / "hrv.json").write_text(json.dumps(hrv_data, indent=2))

    summaries = fetch_chunks(
        30, start_6m, today, lambda a, b: api_get(token, "/usersummary-service/v2/dailysummaries", {"startDate": a.isoformat(), "endDate": b.isoformat()})
    )
    (RAW_DIR / "summaries.json").write_text(json.dumps(summaries, indent=2))

    sleeps = fetch_chunks(
        30,
        start_6m,
        today,
        lambda a, b: api_get(token, "/sleep-service/sleep/dailySleepSummariesByDate", {"startDate": a.isoformat(), "endDate": b.isoformat()}),
    )
    (RAW_DIR / "sleeps.json").write_text(json.dumps(sleeps, indent=2))

    bb = fetch_chunks(
        30,
        start_6m,
        today,
        lambda a, b: api_get(token, "/wellness-service/wellness/bodyBattery/reports/daily", {"startDate": a.isoformat(), "endDate": b.isoformat()}),
    )
    (RAW_DIR / "body_battery.json").write_text(json.dumps(bb, indent=2))
    print("[SYNC] Descarga completada.")


def format_pace(seconds_per_km: float | None) -> str | None:
    if not seconds_per_km or seconds_per_km <= 0:
        return None
    m = int(seconds_per_km // 60)
    s = int(round(seconds_per_km % 60))
    if s == 60:
        m += 1
        s = 0
    return f"{m}:{s:02d}"


def build_dashboard_data() -> dict[str, Any]:
    profile_bundle = json.loads((RAW_DIR / "profile.json").read_text())
    activities = json.loads((RAW_DIR / "activities.json").read_text())
    hrv_raw = json.loads((RAW_DIR / "hrv.json").read_text())
    summaries_raw = json.loads((RAW_DIR / "summaries.json").read_text())
    sleeps_raw = json.loads((RAW_DIR / "sleeps.json").read_text())

    # Determinar fecha actual según último registro de Garmin
    all_dates = [s.get("calendarDate") for s in summaries_raw if s.get("calendarDate")]
    latest_date = date.fromisoformat(max(all_dates)) if all_dates else date.today()
    start_6m = latest_date - timedelta(days=180)
    warm_start = start_6m - timedelta(days=145)

    # Indexar datos diarios
    summaries_by_day = {s["calendarDate"]: s for s in summaries_raw if s.get("calendarDate")}
    sleeps_by_day = {}
    for s in sleeps_raw:
        dto = s.get("dailySleepDTO", s) if isinstance(s, dict) else {}
        if dto.get("calendarDate") and dto.get("sleepTimeSeconds"):
            sleeps_by_day[dto["calendarDate"]] = dto

    hrv_list = hrv_raw.get("hrvSummaries", []) if isinstance(hrv_raw, dict) else (hrv_raw or [])
    hrv_by_day = {h["calendarDate"]: h for h in hrv_list if h.get("calendarDate")}

    # Calcular serie de Carga (CTL, ATL, TSB, Acute Load, Chronic Load, ACWR)
    daily_load = defaultdict(float)
    for a in activities:
        d_str = (a.get("startTimeLocal") or "")[:10]
        if d_str:
            daily_load[d_str] += float(a.get("activityTrainingLoad") or 0.0)

    acute_decay = math.exp(-1 / 5.1)
    acute_scale = 1.284
    ctl = atl = acute = 0.0
    loads_window: list[float] = []
    load_by_day: dict[str, dict[str, Any]] = {}

    total_days_warm = (latest_date - warm_start).days + 1
    for i in range(total_days_warm):
        d = warm_start + timedelta(days=i)
        k = d.isoformat()
        tsb = ctl - atl
        ld = daily_load.get(k, 0.0)
        loads_window.append(ld)
        ctl += (ld - ctl) / 42.0
        atl += (ld - atl) / 7.0
        acute = acute * acute_decay + ld
        chronic = sum(loads_window[-28:]) / 4.0
        acwr = round((acute * acute_scale) / chronic, 2) if chronic > 10 else 1.0
        if d >= start_6m:
            load_by_day[k] = {
                "load": round(ld, 1),
                "acute_load": round(acute * acute_scale),
                "chronic_load": round(chronic),
                "acwr": acwr,
                "ctl": round(ctl, 1),
                "atl": round(atl, 1),
                "tsb": round(tsb, 1),
            }

    # Construir serie diaria de 6 meses (181 días)
    daily_series = []
    for i in range((latest_date - start_6m).days + 1):
        d = start_6m + timedelta(days=i)
        k = d.isoformat()
        s = summaries_by_day.get(k, {})
        sl = sleeps_by_day.get(k, {})
        h = hrv_by_day.get(k, {})
        ld = load_by_day.get(k, {})

        rhr = (s.get("heartRate") or {}).get("restingValue")
        bb_max = (s.get("bodyBattery") or {}).get("maxValue")
        bb_min = (s.get("bodyBattery") or {}).get("minValue")
        stress = (s.get("stress") or {}).get("avgLevel")
        stress = stress if (stress is not None and stress >= 0) else None
        steps = ((s.get("movement") or {}).get("steps") or {}).get("value")
        cal_obj = s.get("calories") or {}
        active_kcal = cal_obj.get("burnedActive")
        resting_kcal = cal_obj.get("burnedResting")
        total_kcal = cal_obj.get("burnedTotal")
        consumed_goal_kcal = cal_obj.get("consumedGoal")

        sleep_score = ((sl.get("sleepScores") or {}).get("overall") or {}).get("value")
        sleep_hours = round((sl.get("sleepTimeSeconds") or 0) / 3600.0, 2) if sl.get("sleepTimeSeconds") else None
        deep_hours = round((sl.get("deepSleepSeconds") or 0) / 3600.0, 2) if sl.get("deepSleepSeconds") else None
        rem_hours = round((sl.get("remSleepSeconds") or 0) / 3600.0, 2) if sl.get("remSleepSeconds") else None
        awake_min = round((sl.get("awakeSleepSeconds") or 0) / 60.0, 1) if sl.get("awakeSleepSeconds") is not None else None
        awake_count = sl.get("awakeCount")
        respiration = round(sl["averageRespirationValue"], 1) if sl.get("averageRespirationValue") else None

        bedtime = None
        bedtime_min = None
        waketime = None
        start_ms = sl.get("sleepStartTimestampLocal")
        end_ms = sl.get("sleepEndTimestampLocal")
        if start_ms:
            dt_b = datetime.fromtimestamp(start_ms / 1000.0, tz=timezone.utc)
            bedtime = f"{dt_b.hour:02d}:{dt_b.minute:02d}"
            b_min = dt_b.hour * 60 + dt_b.minute
            bedtime_min = b_min + 1440 if b_min < 720 else b_min
        if end_ms:
            dt_w = datetime.fromtimestamp(end_ms / 1000.0, tz=timezone.utc)
            waketime = f"{dt_w.hour:02d}:{dt_w.minute:02d}"

        hrv_night = h.get("lastNightAvg")
        hrv_weekly = h.get("weeklyAvg")
        hrv_status = h.get("status")
        hrv_base_low = (h.get("baseline") or {}).get("balancedLow")
        hrv_base_high = (h.get("baseline") or {}).get("balancedUpper")

        # Estimación de Readiness (0-100) estilo Garmin
        readiness_parts = []
        if sleep_score is not None:
            readiness_parts.append(sleep_score * 0.30)
        if hrv_night is not None and hrv_base_low:
            hrv_norm = max(20, min(100, 65 + (hrv_night - hrv_base_low) * 2.5))
            readiness_parts.append(hrv_norm * 0.30)
        if bb_max is not None:
            readiness_parts.append(bb_max * 0.25)
        if stress is not None:
            stress_norm = max(10, min(100, 100 - (stress - 18) * 1.8))
            readiness_parts.append(stress_norm * 0.15)

        weights_sum = (
            (0.30 if sleep_score is not None else 0)
            + (0.30 if (hrv_night is not None and hrv_base_low) else 0)
            + (0.25 if bb_max is not None else 0)
            + (0.15 if stress is not None else 0)
        )
        readiness = round(sum(readiness_parts) / weights_sum) if weights_sum > 0 else None

        daily_series.append(
            {
                "date": k,
                "rhr": rhr,
                "stress": stress,
                "bb_max": bb_max,
                "bb_min": bb_min,
                "steps": steps,
                "active_kcal": active_kcal,
                "resting_kcal": resting_kcal,
                "total_kcal": total_kcal,
                "consumed_goal_kcal": consumed_goal_kcal,
                "sleep_score": sleep_score,
                "sleep_hours": sleep_hours,
                "deep_hours": deep_hours,
                "rem_hours": rem_hours,
                "awake_min": awake_min,
                "awake_count": awake_count,
                "bedtime": bedtime,
                "bedtime_min": bedtime_min,
                "waketime": waketime,
                "respiration": respiration,
                "hrv_night": hrv_night,
                "hrv_weekly": hrv_weekly,
                "hrv_status": hrv_status,
                "hrv_base_low": hrv_base_low,
                "hrv_base_high": hrv_base_high,
                "readiness": readiness,
                **ld,
            }
        )

    # Filtrar actividades de los últimos 6 meses
    acts_6m = [a for a in activities if (a.get("startTimeLocal") or "")[:10] >= start_6m.isoformat()]
    processed_activities = []
    for a in acts_6m:
        t_key = (a.get("activityType") or {}).get("typeKey") or "other"
        dist_km = round((a.get("distance") or 0) / 1000.0, 2) if a.get("distance") else 0.0
        dur_min = round((a.get("duration") or 0) / 60.0, 1)
        pace_s = (a.get("duration") or 0) / dist_km if (dist_km > 0 and "run" in t_key) else None

        # Extraer ejercicios de fuerza si existen
        exercises = []
        for ex in a.get("summarizedExerciseSets") or []:
            cat = ex.get("subCategory") or ex.get("category") or "EXERCISE"
            if cat == "WARM_UP" or cat == "CARDIO":
                continue
            max_w = round((ex.get("maxWeight") or 0) / 1000.0, 1) if ex.get("maxWeight") else 0.0
            vol_kg = round((ex.get("volume") or 0) / 1000.0, 0) if ex.get("volume") else 0.0
            exercises.append(
                {
                    "name": cat.replace("_", " ").title(),
                    "sets": ex.get("sets") or 1,
                    "reps": ex.get("reps") or 0,
                    "max_weight_kg": max_w,
                    "volume_kg": vol_kg,
                }
            )

        zones_min = [round((a.get(f"hrTimeInZone_{i}") or 0) / 60.0, 1) for i in range(1, 6)]

        processed_activities.append(
            {
                "id": a.get("activityId"),
                "date": (a.get("startTimeLocal") or "")[:10],
                "start_time": a.get("startTimeLocal"),
                "name": a.get("activityName") or t_key.replace("_", " ").title(),
                "type": t_key,
                "duration_min": dur_min,
                "distance_km": dist_km,
                "pace_min_km": format_pace(pace_s),
                "pace_sec": round(pace_s) if pace_s else None,
                "avg_hr": round(a["averageHR"]) if a.get("averageHR") else None,
                "max_hr": round(a["maxHR"]) if a.get("maxHR") else None,
                "cadence": round(a["averageRunningCadenceInStepsPerMinute"])
                if a.get("averageRunningCadenceInStepsPerMinute")
                else None,
                "load": round(a.get("activityTrainingLoad") or 0),
                "aerobic_te": round(a.get("aerobicTrainingEffect") or 0, 1),
                "anaerobic_te": round(a.get("anaerobicTrainingEffect") or 0, 1),
                "te_label": a.get("trainingEffectLabel"),
                "calories": round(a.get("calories") or 0),
                "total_sets": a.get("totalSets"),
                "total_reps": a.get("totalReps"),
                "hr_zones_min": zones_min,
                "exercises": exercises,
            }
        )

    # Evolución mensual (últimos 6 meses)
    monthly_stats = defaultdict(
        lambda: {
            "month": "",
            "total_sessions": 0,
            "total_hours": 0.0,
            "total_load": 0,
            "run_sessions": 0,
            "run_km": 0.0,
            "run_duration_sec": 0.0,
            "strength_sessions": 0,
            "strength_hours": 0.0,
            "hiit_sessions": 0,
            "hiit_hours": 0.0,
        }
    )
    for a in acts_6m:
        m = (a.get("startTimeLocal") or "")[:7]
        t = (a.get("activityType") or {}).get("typeKey") or "other"
        dur_s = a.get("duration") or 0.0
        dist_k = (a.get("distance") or 0.0) / 1000.0
        ld = a.get("activityTrainingLoad") or 0.0

        ms = monthly_stats[m]
        ms["month"] = m
        ms["total_sessions"] += 1
        ms["total_hours"] = round(ms["total_hours"] + dur_s / 3600.0, 1)
        ms["total_load"] = round(ms["total_load"] + ld)
        if "run" in t:
            ms["run_sessions"] += 1
            ms["run_km"] = round(ms["run_km"] + dist_k, 1)
            ms["run_duration_sec"] += dur_s
        elif t == "strength_training":
            ms["strength_sessions"] += 1
            ms["strength_hours"] = round(ms["strength_hours"] + dur_s / 3600.0, 1)
        elif t == "hiit":
            ms["hiit_sessions"] += 1
            ms["hiit_hours"] = round(ms["hiit_hours"] + dur_s / 3600.0, 1)

    monthly_list = []
    for m in sorted(monthly_stats.keys()):
        item = monthly_stats[m]
        avg_pace = format_pace(item["run_duration_sec"] / item["run_km"]) if item["run_km"] > 0 else None
        item["run_avg_pace"] = avg_pace
        del item["run_duration_sec"]
        monthly_list.append(item)

    # Estadísticas agregadas de 6 meses
    rhrs = [d["rhr"] for d in daily_series if d["rhr"]]
    hrvs = [d["hrv_night"] for d in daily_series if d["hrv_night"]]
    sleeps_sc = [d["sleep_score"] for d in daily_series if d["sleep_score"]]
    sleeps_hr = [d["sleep_hours"] for d in daily_series if d["sleep_hours"]]
    sleeps_awk = [d["awake_min"] for d in daily_series if d.get("awake_min") is not None]
    sleeps_awk_cnt = [d["awake_count"] for d in daily_series if d.get("awake_count") is not None]
    sleeps_bed = [d["bedtime_min"] for d in daily_series if d.get("bedtime_min") is not None]
    sleeps_bed_wd = [
        d["bedtime_min"]
        for d in daily_series
        if d.get("bedtime_min") is not None and date.fromisoformat(d["date"]).weekday() < 5
    ]
    stresses = [d["stress"] for d in daily_series if d["stress"]]
    bb_maxs = [d["bb_max"] for d in daily_series if d["bb_max"]]
    steps_all = [d["steps"] for d in daily_series if d["steps"]]

    def fmt_clock_min(avg_min: float | None) -> str | None:
        if avg_min is None:
            return None
        m_int = int(round(avg_min)) % 1440
        return f"{m_int // 60:02d}:{m_int % 60:02d}"

    def summarize_sleep_window(rows: list[dict[str, Any]]) -> dict[str, Any]:
        valid = [r for r in rows if r.get("sleep_hours") is not None]
        hrs = [r["sleep_hours"] for r in valid]
        scs = [r["sleep_score"] for r in valid if r.get("sleep_score") is not None]
        awks = [r["awake_min"] for r in valid if r.get("awake_min") is not None]
        awk_cnts = [r["awake_count"] for r in valid if r.get("awake_count") is not None]
        beds = [r["bedtime_min"] for r in valid if r.get("bedtime_min") is not None]
        beds_wd = [
            r["bedtime_min"]
            for r in valid
            if r.get("bedtime_min") is not None and date.fromisoformat(r["date"]).weekday() < 5
        ]
        resps = [r["respiration"] for r in valid if r.get("respiration") is not None]
        ge7_count = sum(1 for h in hrs if h >= 7.0)
        return {
            "nights": len(hrs),
            "mean_hours": round(statistics.mean(hrs), 2) if hrs else None,
            "ge7h_count": ge7_count,
            "ge7h_pct": round(100 * ge7_count / len(hrs)) if hrs else None,
            "mean_score": round(statistics.mean(scs), 1) if scs else None,
            "mean_awake_min": round(statistics.mean(awks), 1) if awks else None,
            "mean_awake_count": round(statistics.mean(awk_cnts), 1) if awk_cnts else None,
            "mean_bedtime": fmt_clock_min(statistics.mean(beds)) if beds else None,
            "mean_bedtime_min": round(statistics.mean(beds)) if beds else None,
            "mean_bedtime_weekday": fmt_clock_min(statistics.mean(beds_wd)) if beds_wd else None,
            "mean_bedtime_weekday_min": round(statistics.mean(beds_wd)) if beds_wd else None,
            "mean_respiration": round(statistics.mean(resps), 1) if resps else None,
        }

    sleep_7d = summarize_sleep_window(daily_series[-7:])
    sleep_30d = summarize_sleep_window(daily_series[-30:])

    runs_6m = [a for a in processed_activities if "run" in a["type"]]
    strength_6m = [a for a in processed_activities if a["type"] == "strength_training"]
    hiit_6m = [a for a in processed_activities if a["type"] == "hiit"]

    today_row = daily_series[-1] if daily_series else {}
    yesterday_row = daily_series[-2] if len(daily_series) >= 2 else {}

    # Estado matutino de hoy (09:00 AM Check-in)
    readiness_today = today_row.get("readiness") or 68
    hrv_status_today = today_row.get("hrv_status") or "UNBALANCED"
    hrv_night_today = today_row.get("hrv_night") or 52
    hrv_wk_today = today_row.get("hrv_weekly") or 50
    sleep_h_today = today_row.get("sleep_hours") or 7.0
    sleep_sc_today = today_row.get("sleep_score") or 78
    rhr_today = today_row.get("rhr") or 46
    rhr_avg_6m = round(statistics.mean(rhrs), 1) if rhrs else 45.6
    rhr_delta = round(rhr_today - rhr_avg_6m, 1)
    bb_today = today_row.get("bb_max") or 75
    acwr_today = today_row.get("acwr") or 1.15

    weekday_plan_map = {
        0: ("Lunes · Gimnasio 1 (Lower Unilateral · Evaluación Izq/Der)", "Toca Tren Inferior Unilateral (Sentadilla Búlgara, Prensa 1 Pierna / Step-Up, Extensión Cuádriceps 1 Pierna, Curl Femoral 1 Pierna, Hip Thrust Unilateral y Sóleo 1 Pierna). Empieza por la pierna menos dominante y anota diferencias Izq vs Der. Tienes 53.5h sin impacto hasta el miércoles."),
        1: ("Martes · Gimnasio 2 (Upper A · Torso)", "Prioriza Tren Superior A (Press Banca, Dominadas, Militar y Remo) según tu % de 1RM con 0 impacto articular en las rodillas."),
        2: ("Miércoles · Carrera 1 (Base Z2)", "Toca Rodaje Aeróbico en Zona 2 estricta (135–151 ppm, cadencia >=168 spm) para oxigenar piernas con rodillas descansadas desde el lunes."),
        3: ("Jueves · Gimnasio 3 (Upper B · Torso)", "Toca Tren Superior B (Press Militar, Press Inclinado Mancuernas, Remo Barra, Fondos en Paralelas y Arrancada con Mancuerna a 1 Mano @ 25 kg) sin fatigar el tren inferior."),
        4: ("Viernes · Carrera 2 (Calidad / Base Z2)", "Sesión de carrera (tus piernas llevan >100 horas sin gimnasio de pierna desde el lunes). Calienta bien y mantén cadencia >=168 spm."),
        5: ("Sábado · Carrera 3 (Tirada Larga Z2)", "Tirada Larga aeróbica en Zona 2 controlada (135–151 ppm). Mañana domingo tienes descanso total."),
        6: ("Domingo · Descanso Total", "Día fijo de descanso total y supercompensación. Hidratación, pasos suaves y dormir 7.5–8h."),
    }
    wd_label, wd_prescription = weekday_plan_map.get(latest_date.weekday(), ("Sesión del Día", "Sigue las zonas prescritas."))

    if readiness_today >= 75 and (hrv_status_today == "BALANCED" or hrv_night_today >= 50) and acwr_today <= 1.35:
        coach_Semaphore = "GREEN" if hrv_status_today == "BALANCED" else "AMBER"
        coach_headline = (
            f"{wd_label} — Buena recuperación nocturna (VFC anoche {hrv_night_today} ms · Readiness {readiness_today}/100)"
        )
        coach_advice = (
            f"Anoche dormiste {sleep_h_today}h (score {sleep_sc_today}/100), tu Body Battery subió a {bb_today}/100, "
            f"tu FC en reposo está en {rhr_today} ppm ({rhr_delta:+.1f} vs tu media de {rhr_avg_6m}) y tu VFC nocturna alcanzó {hrv_night_today} ms "
            f"(media 7d: {hrv_wk_today} ms, estado {hrv_status_today}). {wd_prescription}"
        )
    elif readiness_today >= 50 or hrv_status_today == "UNBALANCED":
        coach_Semaphore = "AMBER"
        coach_headline = f"{wd_label} — Carga Adaptada (Readiness {readiness_today}/100 · VFC 7d {hrv_wk_today} ms)"
        coach_advice = (
            f"Sueño anoche: {sleep_h_today}h (score {sleep_sc_today}/100), Body Battery {bb_today}/100, "
            f"VFC anoche {hrv_night_today} ms (media 7d {hrv_wk_today} ms en {hrv_status_today}) y FC en reposo {rhr_today} ppm "
            f"({rhr_delta:+.1f} ppm sobre tu media de {rhr_avg_6m}). {wd_prescription}"
        )
    else:
        coach_Semaphore = "RED"
        coach_headline = f"{wd_label} — Prioridad Descanso & Regeneración Parasimpática"
        coach_advice = (
            f"Tus biomarcadores hoy muestran fatiga acumulada (VFC anoche {hrv_night_today} ms, sueño {sleep_h_today}h, BB {bb_today}/100). "
            "Reduce el volumen un 30% o sustituye la sesión por movilidad y paseo suave Z1."
        )

    # Extraer zonas de FC de carrera
    hr_zones_raw = profile_bundle.get("hr_zones") or []
    running_zones = next((z for z in hr_zones_raw if z.get("sport") == "RUNNING"), hr_zones_raw[0] if hr_zones_raw else {})

    # Extraer historial real de peso, IMC y estatura desde Garmin Connect
    weight_bundle = profile_bundle.get("weight") or {}
    weight_entries: list[dict[str, Any]] = []
    if isinstance(weight_bundle, dict):
        for item in weight_bundle.get("dailyWeightSummaries") or []:
            lw = item.get("latestWeight") or {}
            w_g = lw.get("weight") or item.get("maxWeight")
            d_w = lw.get("calendarDate") or item.get("summaryDate")
            if w_g and d_w:
                weight_entries.append(
                    {
                        "date": d_w,
                        "weight_kg": round(float(w_g) / 1000.0, 2),
                        "bmi": round(float(lw["bmi"]), 2) if lw.get("bmi") else None,
                    }
                )
        prev_w_obj = weight_bundle.get("previousDateWeight") or {}
        if prev_w_obj.get("weight") and prev_w_obj.get("calendarDate"):
            if not any(e["date"] == prev_w_obj["calendarDate"] for e in weight_entries):
                weight_entries.append(
                    {
                        "date": prev_w_obj["calendarDate"],
                        "weight_kg": round(float(prev_w_obj["weight"]) / 1000.0, 2),
                        "bmi": round(float(prev_w_obj["bmi"]), 2) if prev_w_obj.get("bmi") else None,
                    }
                )
    weight_entries.sort(key=lambda x: x["date"])

    latest_weight_entry = weight_entries[-1] if weight_entries else {"date": "2026-11-11", "weight_kg": 100.4, "bmi": 32.05}
    prev_weight_entry = weight_entries[-2] if len(weight_entries) >= 2 else {"date": "2026-08-31", "weight_kg": 101.9, "bmi": None}
    current_weight_kg = latest_weight_entry["weight_kg"]
    prev_weight_kg = prev_weight_entry["weight_kg"]
    fit_age_bundle = profile_bundle.get("fitness_age") or {}
    bmi_from_fit = ((fit_age_bundle.get("components") or {}).get("bmi") or {}).get("value")
    current_bmi = latest_weight_entry.get("bmi") or bmi_from_fit or 32.05
    height_cm = round(math.sqrt(current_weight_kg / current_bmi) * 100.0) if (current_weight_kg and current_bmi) else 177
    athlete_age = fit_age_bundle.get("chronologicalAge", 33)

    # Extraer VO2máx real
    maxmet_raw = profile_bundle.get("maxmet") or []
    vo2_points = []
    if isinstance(maxmet_raw, list):
        for mm in maxmet_raw:
            gen = (mm or {}).get("generic") if isinstance(mm, dict) else None
            if gen and gen.get("vo2MaxPreciseValue"):
                vo2_points.append({"date": gen.get("calendarDate"), "vo2max": float(gen["vo2MaxPreciseValue"])})
    vo2_points.sort(key=lambda x: x["date"] or "")
    vo2max_latest = round(vo2_points[-1]["vo2max"], 1) if vo2_points else 43.2
    vo2max_peak_6m = round(max(p["vo2max"] for p in vo2_points), 1) if vo2_points else 46.2
    vo2max_date = vo2_points[-1]["date"] if vo2_points else None
    vo2max_abs_l_min = round((vo2max_latest * current_weight_kg) / 1000.0, 2)

    # Calcular telemetría real de pérdida de grasa (excluyendo día parcial actual)
    full_days = [d for d in daily_series if d["date"] < latest_date.isoformat() and (d.get("resting_kcal") or 0) >= 2100]
    resting_list = [d["resting_kcal"] for d in full_days if d.get("resting_kcal")]
    active_list = [d["active_kcal"] for d in full_days if d.get("active_kcal") is not None]
    total_list = [d["total_kcal"] for d in full_days if d.get("total_kcal")]
    steps_full = [d["steps"] for d in full_days if d.get("steps") is not None]
    steps_7d = [d["steps"] for d in full_days[-7:] if d.get("steps") is not None]
    steps_sunday = [d["steps"] for d in full_days if d.get("steps") is not None and date.fromisoformat(d["date"]).weekday() == 6]

    garmin_resting_median = round(statistics.median(resting_list)) if resting_list else 2379
    garmin_active_mean = round(statistics.mean(active_list)) if active_list else 301
    garmin_total_mean = round(statistics.mean(total_list)) if total_list else 2677
    garmin_total_median = round(statistics.median(total_list)) if total_list else 2631

    estimated_ffm_kg = 73.0
    estimated_bf_pct = round(100.0 * (1.0 - estimated_ffm_kg / max(current_weight_kg, 50.0)), 1)
    bmr_mifflin = round(10.0 * current_weight_kg + 6.25 * height_cm - 5.0 * athlete_age + 5.0)
    bmr_katch = round(370.0 + 21.6 * estimated_ffm_kg)
    garmin_resting_ratio = round(garmin_resting_median / max(1, bmr_mifflin), 2)

    # Gasto real por categoría de día (Descanso vs Fuerza vs Carrera)
    acts_by_day_type: dict[str, set[str]] = defaultdict(set)
    for a in processed_activities:
        if a["duration_min"] >= 5.0:
            acts_by_day_type[a["date"]].add(a["type"])

    cat_buckets: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for d in full_days:
        ts = acts_by_day_type.get(d["date"], set())
        if not ts:
            cat_buckets["rest"].append(d)
        elif any("run" in t for t in ts):
            cat_buckets["running"].append(d)
        elif "strength_training" in ts:
            cat_buckets["strength"].append(d)

    def _bucket_stats(rows: list[dict[str, Any]], corr_kcal: int = 0) -> dict[str, Any]:
        tot = [r["total_kcal"] for r in rows if r.get("total_kcal")]
        act = [r["active_kcal"] for r in rows if r.get("active_kcal") is not None]
        stp = [r["steps"] for r in rows if r.get("steps") is not None]
        g_tot = round(statistics.mean(tot)) if tot else 0
        return {
            "days": len(rows),
            "steps_avg": round(statistics.mean(stp)) if stp else 0,
            "active_kcal_avg": round(statistics.mean(act)) if act else 0,
            "garmin_total_avg": g_tot,
            "real_tdee_est": g_tot + corr_kcal if g_tot else 0,
        }

    # Sesgo de fuerza y coste real de carrera por km
    str_cals = [a["calories"] for a in strength_6m if a.get("calories")]
    str_hrs = [a["avg_hr"] for a in strength_6m if a.get("avg_hr")]
    str_durs = [a["duration_min"] for a in strength_6m if a.get("duration_min")]
    run_cals_km = [a["calories"] / a["distance_km"] for a in runs_6m if a.get("distance_km", 0) >= 2.0 and a.get("calories")]
    z_run_tot = [sum((a.get("hr_zones_min") or [0, 0, 0, 0, 0])[i] for a in runs_6m) for i in range(5)]
    z_run_sum = sum(z_run_tot) or 1.0

    # Impacto real del sueño en biomarcadores (6 meses)
    def _sleep_tier(rows: list[dict[str, Any]]) -> dict[str, Any]:
        h_l = [r["hrv_night"] for r in rows if r.get("hrv_night")]
        r_l = [r["rhr"] for r in rows if r.get("rhr")]
        b_l = [r["bb_max"] for r in rows if r.get("bb_max")]
        return {
            "nights": len(rows),
            "hrv_avg": round(statistics.mean(h_l), 1) if h_l else None,
            "rhr_avg": round(statistics.mean(r_l), 1) if r_l else None,
            "bb_max_avg": round(statistics.mean(b_l), 1) if b_l else None,
        }

    sleep_ge7 = _sleep_tier([d for d in daily_series if (d.get("sleep_hours") or 0) >= 7.0])
    sleep_lt7 = _sleep_tier([d for d in daily_series if d.get("sleep_hours") and d["sleep_hours"] < 7.0])
    sleep_lt6 = _sleep_tier([d for d in daily_series if d.get("sleep_hours") and d["sleep_hours"] < 6.0])

    # Semáforo automático de Pérdida de Grasa (Fase 0 Reseteo vs Déficit Activo)
    hrv_ok = (hrv_wk_today or 0) >= 50 and hrv_status_today == "BALANCED"
    rhr_ok = rhr_delta <= 2.5
    sleep30_pct = sleep_30d.get("ge7h_pct") or 0
    sleep_ok = sleep30_pct >= 55 and (sleep_7d.get("mean_hours") or 0) >= 6.8

    if (hrv_wk_today or 0) < 47 or rhr_delta >= 4.0 or sleep30_pct < 35:
        fl_phase_code = "RESET"
        fl_badge = "amber"
        fl_headline = "Fase 0 · Semana de Reseteo (Sueño & VFC) antes de Déficit Fuerte"
        fl_detail = (
            f"Tus biomarcadores piden 7 días de calibración a mantenimiento (~2.650 kcal · 185 g P) antes de recortar: "
            f"VFC 7d en {hrv_wk_today} ms ({hrv_status_today}), FC reposo {rhr_today} ppm ({rhr_delta:+.1f} ppm) y solo "
            f"{sleep30_pct}% de noches ≥ 7h en 30d (media {sleep_30d.get('mean_hours')}h, acostándote a las {sleep_30d.get('mean_bedtime')}). "
            f"Registra tu peso 7 días seguidos y acuéstate ≤ 00:15 para activar el Bloque 1 con VFC ≥ 50 ms."
        )
    elif not (hrv_ok and sleep_ok):
        fl_phase_code = "ADAPTED"
        fl_badge = "amber"
        fl_headline = "Déficit Moderado Adaptado (-400 a -500 kcal/día)"
        fl_detail = (
            f"Recuperación intermedia (VFC 7d {hrv_wk_today} ms · RHR {rhr_today} ppm · Sueño 7d {sleep_7d.get('mean_hours')}h). "
            "Aplica el ciclado calórico manteniendo 185 g de proteína y prioriza acostarte antes de las 00:15."
        )
    else:
        fl_phase_code = "ACTIVE"
        fl_badge = "green"
        fl_headline = "Luz Verde · Déficit Activo Óptimo (-550 a -600 kcal/día)"
        fl_detail = (
            f"Biomarcadores en verde (VFC 7d {hrv_wk_today} ms · RHR {rhr_today} ppm · Sueño 7d {sleep_7d.get('mean_hours')}h). "
            "Condiciones ideales para oxidar 0.50–0.60 kg de grasa/semana preservando el 100% de tu fuerza."
        )

    fat_loss_telemetry = {
        "current_weight_kg": current_weight_kg,
        "current_weight_date": latest_weight_entry["date"],
        "prev_weight_kg": prev_weight_kg,
        "prev_weight_date": prev_weight_entry["date"],
        "target_weight_kg": 86.5,
        "intermediate_weight_kg": 90.0,
        "height_cm": height_cm,
        "bmi": round(current_bmi, 2),
        "estimated_ffm_kg": estimated_ffm_kg,
        "estimated_bf_pct": estimated_bf_pct,
        "bmr_mifflin_kcal": bmr_mifflin,
        "bmr_katch_kcal": bmr_katch,
        "garmin_resting_median_kcal": garmin_resting_median,
        "garmin_resting_ratio": garmin_resting_ratio,
        "garmin_active_mean_kcal": garmin_active_mean,
        "garmin_total_mean_kcal": garmin_total_mean,
        "garmin_total_median_kcal": garmin_total_median,
        "strength_avg_kcal": round(statistics.mean(str_cals)) if str_cals else 200,
        "strength_avg_hr": round(statistics.mean(str_hrs), 1) if str_hrs else 85.1,
        "strength_avg_min": round(statistics.mean(str_durs), 1) if str_durs else 42.8,
        "running_kcal_per_km": round(statistics.mean(run_cals_km), 1) if run_cals_km else 94.5,
        "running_z2_pct": round(100.0 * z_run_tot[1] / z_run_sum, 1),
        "running_z3_pct": round(100.0 * z_run_tot[2] / z_run_sum, 1),
        "steps_mean_6m": round(statistics.mean(steps_full)) if steps_full else 10850,
        "steps_mean_7d": round(statistics.mean(steps_7d)) if steps_7d else 10850,
        "steps_ge10k_pct_6m": round(100.0 * sum(1 for x in steps_full if x >= 10000) / max(1, len(steps_full))),
        "steps_sunday_mean": round(statistics.mean(steps_sunday)) if steps_sunday else 12689,
        "vo2max_latest": vo2max_latest,
        "vo2max_peak_6m": vo2max_peak_6m,
        "vo2max_date": vo2max_date,
        "vo2max_abs_l_min": vo2max_abs_l_min,
        "day_type_tdee": {
            "rest": _bucket_stats(cat_buckets["rest"], corr_kcal=0),
            "strength": _bucket_stats(cat_buckets["strength"], corr_kcal=110),
            "running": _bucket_stats(cat_buckets["running"], corr_kcal=0),
        },
        "sleep_impact": {
            "ge7h": sleep_ge7,
            "lt7h": sleep_lt7,
            "lt6h": sleep_lt6,
        },
        "weight_history": weight_entries,
        "status": {
            "phase_code": fl_phase_code,
            "badge": fl_badge,
            "headline": fl_headline,
            "detail": fl_detail,
            "hrv_ok": hrv_ok,
            "rhr_ok": rhr_ok,
            "sleep_ok": sleep_ok,
        },
    }

    return {
        "metadata": {
            "last_sync": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "scheduled_cron": "Todos los días a las 09:00 AM (Europe/Madrid)",
            "api_source": "Garmin Connect Official Personal API v1.0 (personal.connectapi.garmin.com)",
            "analysis_window_start": start_6m.isoformat(),
            "analysis_window_end": latest_date.isoformat(),
            "total_days_analyzed": len(daily_series),
        },
        "athlete_profile": {
            "age": athlete_age,
            "height_cm": height_cm,
            "fitness_age": round(fit_age_bundle.get("fitnessAge", 33.6), 1),
            "achievable_fitness_age": round(fit_age_bundle.get("achievableFitnessAge", 27.0), 1),
            "weight_kg": current_weight_kg,
            "weight_date": latest_weight_entry["date"],
            "weight_prev_kg": prev_weight_kg,
            "bmi": round(current_bmi, 2),
            "vo2max_latest": vo2max_latest,
            "vo2max_peak_6m": vo2max_peak_6m,
            "rhr_6m_avg": round(statistics.mean(rhrs), 1) if rhrs else 45.6,
            "max_hr": running_zones.get("maxHeartRateUsed", 183),
            "lthr_running": running_zones.get("lactateThresholdHeartRateUsed", 163),
            "hrv_baseline_low": 50,
            "hrv_baseline_high": 60,
            "hr_zones_running": [
                {"zone": "Z1", "name": "Recuperación / Calentamiento", "min": running_zones.get("zone1Floor", 113), "max": running_zones.get("zone2Floor", 135) - 1, "pace_guide": "6:35 - 7:10 /km"},
                {"zone": "Z2", "name": "Base Aeróbica (80% del volumen)", "min": running_zones.get("zone2Floor", 135), "max": running_zones.get("zone3Floor", 154) - 1, "pace_guide": "5:55 - 6:30 /km"},
                {"zone": "Z3", "name": "Tempo / Ritmo Sostenido", "min": running_zones.get("zone3Floor", 154), "max": running_zones.get("zone4Floor", 161) - 1, "pace_guide": "5:25 - 5:50 /km"},
                {"zone": "Z4", "name": "Umbral de Lactato (LTHR 163)", "min": running_zones.get("zone4Floor", 161), "max": running_zones.get("zone5Floor", 168) - 1, "pace_guide": "5:00 - 5:25 /km"},
                {"zone": "Z5", "name": "VO2 Máx / Capacidad Anaeróbica", "min": running_zones.get("zone5Floor", 168), "max": running_zones.get("maxHeartRateUsed", 183), "pace_guide": "< 4:55 /km"},
            ],
            "strength_prs_detected": [
                {"exercise": "Peso Muerto Barra (Deadlift)", "weight_kg": 135.0, "reps": "3x3", "date": "2026-10-15"},
                {"exercise": "Press Banca Barra (Bench Press)", "weight_kg": 95.0, "reps": "4x4 (y 3x8 @ 85kg)", "date": "2026-10-14"},
                {"exercise": "Sentadilla Trasera (Back Squat)", "weight_kg": 90.0, "reps": "1x8 (y 4x3 @ 80kg)", "date": "2026-11-10"},
                {"exercise": "Peso Muerto Rumano (RDL)", "weight_kg": 80.0, "reps": "4x4", "date": "2026-10-20"},
                {"exercise": "Press Militar (Overhead Press)", "weight_kg": 55.0, "reps": "4x3 (y 3x8 @ 45kg)", "date": "2026-10-15"},
                {"exercise": "Dominadas & Fondos (Pull-ups / Dips)", "weight_kg": current_weight_kg, "reps": "4x6-7 peso corporal", "date": "2026-11-16"},
            ],
            "running_benchmarks": [
                {"event": "Derbi de las Aficiones 10K (Perfil favorable)", "distance_km": 10.10, "time": "52:53", "pace": "5:14/km", "avg_hr": 147, "max_hr": 166, "cadence": 170, "date": "2026-10-25"},
                {"event": "Madrid Ponle Freno 10K", "distance_km": 9.80, "time": "54:05", "pace": "5:31/km", "avg_hr": 150, "max_hr": 167, "cadence": 170, "date": "2026-11-15"},
                {"event": "Trail Running Rivas-Vaciamadrid", "distance_km": 6.01, "time": "34:48", "pace": "5:47/km", "avg_hr": 145, "max_hr": 172, "cadence": 162, "date": "2026-09-05"},
            ],
        },
        "fat_loss_telemetry": fat_loss_telemetry,
        "morning_check_in": {
            "date": latest_date.isoformat(),
            "semaphore": coach_Semaphore,
            "readiness_score": readiness_today,
            "headline": coach_headline,
            "coach_advice": coach_advice,
            "metrics_today": {
                "hrv_last_night_ms": today_row.get("hrv_night"),
                "hrv_weekly_avg_ms": today_row.get("hrv_weekly"),
                "hrv_status": hrv_status_today,
                "hrv_baseline": "50 - 60 ms",
                "rhr_bpm": today_row.get("rhr"),
                "rhr_delta_vs_avg": round((today_row.get("rhr") or 45.6) - (statistics.mean(rhrs) if rhrs else 45.6), 1),
                "sleep_hours": today_row.get("sleep_hours"),
                "sleep_score": today_row.get("sleep_score"),
                "deep_sleep_hours": today_row.get("deep_hours"),
                "rem_sleep_hours": today_row.get("rem_hours"),
                "awake_min": today_row.get("awake_min"),
                "awake_count": today_row.get("awake_count"),
                "bedtime": today_row.get("bedtime"),
                "bedtime_min": today_row.get("bedtime_min"),
                "waketime": today_row.get("waketime"),
                "sleep_goal_met": (today_row.get("sleep_hours") or 0) >= 7.0,
                "sleep_7d": sleep_7d,
                "body_battery_wake": today_row.get("bb_max"),
                "stress_yesterday": yesterday_row.get("stress"),
                "acute_load": today_row.get("acute_load"),
                "chronic_load": today_row.get("chronic_load"),
                "acwr": acwr_today,
                "ctl": today_row.get("ctl"),
                "atl": today_row.get("atl"),
                "tsb": today_row.get("tsb"),
            },
        },
        "six_month_summary": {
            "total_activities": len(acts_6m),
            "total_hours": round(sum((a.get("duration") or 0) / 3600.0 for a in acts_6m), 1),
            "running": {
                "sessions": len(runs_6m),
                "total_km": round(sum(r["distance_km"] for r in runs_6m), 1),
                "total_hours": round(sum(r["duration_min"] for r in runs_6m) / 60.0, 1),
                "avg_hr": round(statistics.mean([r["avg_hr"] for r in runs_6m if r["avg_hr"]])),
                "avg_cadence": round(statistics.mean([r["cadence"] for r in runs_6m if r["cadence"]])),
                "avg_distance_km": round(statistics.mean([r["distance_km"] for r in runs_6m if r["distance_km"] > 0]), 2),
            },
            "strength": {
                "sessions": len(strength_6m),
                "total_hours": round(sum(s["duration_min"] for s in strength_6m) / 60.0, 1),
                "avg_duration_min": round(statistics.mean([s["duration_min"] for s in strength_6m])) if strength_6m else 0,
            },
            "hiit": {
                "sessions": len(hiit_6m),
                "total_hours": round(sum(h["duration_min"] for h in hiit_6m) / 60.0, 1),
            },
            "health_averages": {
                "hrv_mean_ms": round(statistics.mean(hrvs), 1) if hrvs else 52.0,
                "hrv_balanced_days_pct": round(100 * sum(1 for d in daily_series if d.get("hrv_status") == "BALANCED") / max(1, len(daily_series))),
                "rhr_mean_bpm": round(statistics.mean(rhrs), 1) if rhrs else 45.6,
                "sleep_mean_hours": round(statistics.mean(sleeps_hr), 2) if sleeps_hr else 6.51,
                "sleep_mean_score": round(statistics.mean(sleeps_sc), 1) if sleeps_sc else 73.3,
                "sleep_ge7h_pct": round(100 * sum(1 for h in sleeps_hr if h >= 7.0) / max(1, len(sleeps_hr))) if sleeps_hr else None,
                "sleep_awake_mean_min": round(statistics.mean(sleeps_awk), 1) if sleeps_awk else None,
                "sleep_awake_count_mean": round(statistics.mean(sleeps_awk_cnt), 1) if sleeps_awk_cnt else None,
                "sleep_bedtime_mean": fmt_clock_min(statistics.mean(sleeps_bed)) if sleeps_bed else None,
                "sleep_bedtime_weekday_mean": fmt_clock_min(statistics.mean(sleeps_bed_wd)) if sleeps_bed_wd else None,
                "sleep_30d": sleep_30d,
                "stress_mean": round(statistics.mean(stresses), 1) if stresses else 28.1,
                "body_battery_max_mean": round(statistics.mean(bb_maxs), 1) if bb_maxs else 73.4,
                "steps_mean": round(statistics.mean(steps_all)) if steps_all else 10825,
            },
        },
        "current_week_plan": build_adaptive_current_week(
            latest_date=latest_date,
            daily_series=daily_series,
            processed_activities=processed_activities,
            rhr_avg_6m=rhr_avg_6m,
            z2_min=running_zones.get("zone2Floor", 135),
            z2_max=running_zones.get("zone3Floor", 154) - 1,
        ),
        "monthly_progression": monthly_list,
        "daily_series": daily_series,
        "recent_activities": processed_activities[:60],
    }


def _round_kg(val: float, step: float = 2.5, minimum: float = 0.0) -> float:
    return max(minimum, round(val / step) * step)


def _fmt_kg(val: float, suffix: str = "kg") -> str:
    if val <= 0:
        return "Peso corporal"
    return f"{int(val)} {suffix}" if val == int(val) else f"{val:.1f} {suffix}"


def build_adaptive_current_week(
    latest_date: date,
    daily_series: list[dict[str, Any]],
    processed_activities: list[dict[str, Any]],
    rhr_avg_6m: float,
    z2_min: int = 135,
    z2_max: int = 151,
) -> dict[str, Any]:
    """Genera el plan de la semana actual adaptado automáticamente a los entrenos y recuperación recientes."""
    months_es = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
    days_es = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

    week_start = latest_date - timedelta(days=latest_date.weekday())
    week_end = week_start + timedelta(days=6)
    iso_year, iso_week, _ = latest_date.isocalendar()
    if week_start.month == week_end.month:
        week_label = f"{week_start.day} – {week_end.day} {months_es[week_end.month - 1]} {week_end.year}"
    else:
        week_label = f"{week_start.day} {months_es[week_start.month - 1]} – {week_end.day} {months_es[week_end.month - 1]} {week_end.year}"

    # Ventanas recientes de actividad
    d14 = (latest_date - timedelta(days=14)).isoformat()
    d28 = (latest_date - timedelta(days=28)).isoformat()
    d90 = (latest_date - timedelta(days=90)).isoformat()

    acts_14d = [a for a in processed_activities if a["date"] >= d14]
    acts_28d = [a for a in processed_activities if a["date"] >= d28]
    acts_90d = [a for a in processed_activities if a["date"] >= d90]

    runs_14d = [a for a in acts_14d if "run" in a["type"]]
    runs_28d = [a for a in acts_28d if "run" in a["type"]]
    str_14d = [a for a in acts_14d if a["type"] == "strength_training"]
    str_28d = [a for a in acts_28d if a["type"] == "strength_training"]

    run_km_28d = round(sum(r["distance_km"] for r in runs_28d), 1)
    run_km_14d = round(sum(r["distance_km"] for r in runs_14d), 1)
    last_run = runs_28d[0] if runs_28d else (next((a for a in processed_activities if "run" in a["type"]), None))

    # Extraer picos reales de fuerza en los últimos 90 días (con cotas para ignorar autodetectados/asistidos)
    def peak_lift(keywords: tuple[str, ...], fallback: float, max_cap: float = 200.0) -> float:
        best = 0.0
        for a in acts_90d:
            if a["type"] != "strength_training":
                continue
            for ex in a.get("exercises") or []:
                ename = (ex.get("name") or "").lower()
                if any(kw in ename for kw in keywords):
                    w = float(ex.get("max_weight_kg") or 0.0)
                    if 0 < w <= max_cap and w > best:
                        best = w
        return best if best > 0 else fallback

    peaks = {
        "bench": peak_lift(("barbell bench", "bench press"), 97.5, max_cap=125.0),
        "ohp": peak_lift(("military press", "barbell shoulder press"), 52.5, max_cap=65.0),
        "pullup": peak_lift(("pull up",), 12.5, max_cap=25.0),
        "row_db": peak_lift(("dumbbell row",), 34.0, max_cap=45.0),
        "rdl": peak_lift(("romanian deadlift",), 115.0, max_cap=150.0),
        "split_squat": peak_lift(("split squat", "lunge"), 27.0, max_cap=40.0),
        "single_leg_squat": peak_lift(("single leg squat",), 32.0, max_cap=50.0),
        "leg_curl": peak_lift(("leg curl",), 32.0, max_cap=45.0),
        "calf": peak_lift(("calf raise",), 25.0, max_cap=45.0),
    }

    # Biomarcadores de recuperación últimos 7 días
    last_7 = daily_series[-7:] if daily_series else []
    hrvs_7 = [d["hrv_night"] for d in last_7 if d.get("hrv_night") is not None]
    rhrs_7 = [d["rhr"] for d in last_7 if d.get("rhr") is not None]
    avg_hrv_7 = round(statistics.mean(hrvs_7), 1) if hrvs_7 else 50.0
    avg_rhr_7 = round(statistics.mean(rhrs_7), 1) if rhrs_7 else rhr_avg_6m
    today_row = daily_series[-1] if daily_series else {}
    hrv_status_today = today_row.get("hrv_status") or "UNBALANCED"
    acwr_today = today_row.get("acwr") or 1.0
    rhr_elevated = (avg_rhr_7 - rhr_avg_6m) >= 2.0
    hrv_unbalanced_days = sum(1 for d in last_7 if d.get("hrv_status") in ("LOW", "UNBALANCED", "POOR"))

    # Selección automática de fase semanal
    if acwr_today > 1.45 or (hrv_status_today == "LOW" and (len(runs_14d) + len(str_14d)) >= 7):
        phase_key = "deload"
        phase_name = "Descarga Activa"
        phase_badge = "amber"
        str_factor = 0.75
        rir_label = "RIR 3"
        run_d1, run_d2, run_d3 = 4.0, 4.5, 5.5
        run_fri_quality = False
        phase_reason = (
            f"Fatiga aguda elevada (ACWR {acwr_today} · VFC 7d {avg_hrv_7} ms · RHR 7d {avg_rhr_7} ppm). "
            "Reducimos cargas al 75% y volumen de carrera un 25% para supercompensar."
        )
    elif len(runs_14d) <= 2 or len(str_14d) <= 2 or rhr_elevated or (avg_hrv_7 < 48.0 and hrv_unbalanced_days >= 5):
        phase_key = "readaptation"
        phase_name = "Readaptación Progresiva"
        phase_badge = "amber"
        str_factor = 0.825
        rir_label = "RIR 2–3"
        run_d1, run_d2, run_d3 = 4.5, 5.0, 6.5
        run_fri_quality = False
        phase_reason = (
            f"Últimos 28d: {len(str_28d)} sesiones fuerza y {len(runs_28d)} carreras ({run_km_28d} km); "
            f"VFC 7d en {avg_hrv_7} ms ({hrv_status_today}) y RHR 7d en {avg_rhr_7} ppm. "
            "Retomamos al 80–85% en fuerza y 100% Zona 2 en carrera para reconstruir continuidad sin picos de carga."
        )
    elif len(runs_14d) >= 5 and len(str_14d) >= 5 and hrv_status_today == "BALANCED" and acwr_today <= 1.35:
        phase_key = "progression"
        phase_name = "Progresión & Calidad"
        phase_badge = "green"
        str_factor = 0.94
        rir_label = "RIR 1"
        base_wk = max(18.0, min(26.0, round((run_km_14d / 2.0) * 1.10, 1)))
        run_d1 = round(base_wk * 0.27, 1)
        run_d2 = round(base_wk * 0.31, 1)
        run_d3 = round(base_wk * 0.42, 1)
        run_fri_quality = True
        phase_reason = (
            f"Excelente continuidad ({len(str_14d)} fuerza y {len(runs_14d)} carreras en 14d) con VFC equilibrada ({avg_hrv_7} ms). "
            "Subimos fuerza al 92–95% y metemos un bloque controlado de Umbral Z3/Z4 el viernes."
        )
    else:
        phase_key = "base"
        phase_name = "Base & Consolidación"
        phase_badge = "green"
        str_factor = 0.89
        rir_label = "RIR 1–2"
        base_wk = max(16.0, min(22.0, round(max(16.0, (run_km_14d / 2.0) * 1.10), 1)))
        run_d1 = round(base_wk * 0.28, 1)
        run_d2 = round(base_wk * 0.31, 1)
        run_d3 = round(base_wk * 0.41, 1)
        run_fri_quality = False
        phase_reason = (
            f"Buena base reciente ({len(str_28d)} fuerza y {len(runs_28d)} carreras en 28d · VFC 7d {avg_hrv_7} ms). "
            "Consolidamos al 88–90% en fuerza y progresamos el volumen aeróbico en Zona 2 (+10%)."
        )

    # Pesos objetivo calculados desde picos reales de Garmin
    w_bench = _round_kg(peaks["bench"] * str_factor, 2.5, 50.0)
    w_ohp = _round_kg(peaks["ohp"] * str_factor, 2.5, 30.0)
    w_pullup = _round_kg(peaks["pullup"] * (str_factor - 0.15), 2.5, 0.0) if str_factor >= 0.85 else 0.0
    w_row_db = _round_kg(peaks["row_db"] * str_factor, 2.0, 20.0)
    w_rdl = _round_kg(peaks["rdl"] * str_factor, 2.5, 60.0)
    w_split = _round_kg(peaks["split_squat"] * str_factor, 2.0, 14.0)
    w_sls = _round_kg(peaks["single_leg_squat"] * str_factor, 2.0, 16.0)
    w_curl = _round_kg(peaks["leg_curl"] * str_factor, 2.5, 20.0)
    w_calf = _round_kg(peaks["calf"] * min(1.0, str_factor + 0.05), 2.5, 20.0)
    w_incline = _round_kg((peaks["bench"] * 0.34) * str_factor, 2.0, 20.0)
    w_row_bar = _round_kg(peaks["ohp"] * 1.25 * str_factor, 2.5, 45.0)

    z2_str = f"{z2_min}–{z2_max} ppm"
    planned_run_km = round(run_d1 + run_d2 + run_d3, 1)

    w_snatch = 22.5 if phase_key in ("deload", "readaptation") else 25.0
    snatch_reps = "3×12 (6/brazo)" if phase_key in ("deload", "readaptation") else "3×14 (7/brazo)"
    ratio_42 = "3 DER / 2 IZQ × 12" if phase_key == "deload" else "4 DER / 2 IZQ × 10–12"
    calf_42 = "3 DER / 2 IZQ × 12" if phase_key == "deload" else "4 DER / 2 IZQ × 12–15"

    templates = [
        {
            "modality": "strength",
            "title": "Lunes (13:30) · Pierna Unilateral Correctiva (4:2) + RDL",
            "subtitle": f"Protocolo 4:2 Pierna Derecha + protección rotuliana · {rir_label}",
            "duration_min": 42,
            "target_summary": f"RDL {_fmt_kg(w_rdl)} · Búlgara {_fmt_kg(w_split)} · Protocolo 4:2 DER/IZQ",
            "exercises": [
                {"name": "Peso Muerto Rumano (RDL · Cadena Posterior)", "sets": "3×6", "target": _fmt_kg(w_rdl), "rest": "2 min", "note": f"Sin dolor rotuliano · Pico 90d: {_fmt_kg(peaks['rdl'])}"},
                {"name": "Sentadilla Búlgara Asistida (Mano en Rack)", "sets": "3×8/p", "target": _fmt_kg(w_split, "kg/manc"), "rest": "90 s", "note": "Empieza siempre por pierna derecha"},
                {"name": "Extensión de Cuádriceps a 1 Pierna", "sets": ratio_42, "target": _fmt_kg(w_sls), "rest": "75 s", "note": "Protocolo correctivo asimetría Pierna Derecha"},
                {"name": "Curl Femoral Sentado a 1 Pierna", "sets": ratio_42, "target": _fmt_kg(w_curl), "rest": "75 s", "note": "Protocolo 4:2 · Protección isquios"},
                {"name": "Hip Thrust a 1 Pierna", "sets": "3×12/p", "target": "Peso corporal o +5 kg", "rest": "75 s", "note": "Estabilidad glúteo medio y rodilla"},
                {"name": "Elevación de Gemelo / Sóleo a 1 Pierna", "sets": calf_42, "target": _fmt_kg(w_calf), "rest": "60 s", "note": "Protocolo 4:2 · Salud tendón de Aquiles"},
            ],
            "coach_tip": "53,5h sin impacto hasta la carrera del miércoles y >100h hasta el viernes/sábado. Prioriza control excéntrico y dolor rotuliano 0–2/10.",
        },
        {
            "modality": "strength",
            "title": "Martes (13:30) · Tren Superior A (Banca & Dominadas)",
            "subtitle": f"Empuje horizontal y tirón vertical · {rir_label}",
            "duration_min": 40,
            "target_summary": f"Banca {_fmt_kg(w_bench)} · Dominadas {_fmt_kg(w_pullup)} · {rir_label}",
            "exercises": [
                {"name": "Press Banca Barra", "sets": "4×5", "target": _fmt_kg(w_bench), "rest": "2–3 min", "note": f"Pico 90d: {_fmt_kg(peaks['bench'])}"},
                {"name": "Dominadas Estrictas / Lastradas", "sets": "4×5–6", "target": _fmt_kg(w_pullup, "kg lastre") if w_pullup > 0 else "Peso corporal", "rest": "2 min", "note": f"Pico 90d: +{_fmt_kg(peaks['pullup'])}"},
                {"name": "Press Militar Barra de Pie", "sets": "3×6", "target": _fmt_kg(w_ohp), "rest": "2 min", "note": f"Pico 90d: {_fmt_kg(peaks['ohp'])}"},
                {"name": "Remo con Mancuerna Unilateral", "sets": "3×8/l", "target": _fmt_kg(w_row_db), "rest": "90 s", "note": f"Pico 90d: {_fmt_kg(peaks['row_db'])}"},
            ],
            "coach_tip": "0 impacto articular en las rodillas. Velocidad de barra limpia sin llegar al fallo.",
        },
        {
            "modality": "running",
            "title": f"Miércoles (19:00) · Carrera 1 · Rodaje Z2 ({run_d1} km)",
            "subtitle": f"Base aeróbica controlada · {z2_str}",
            "duration_min": round(run_d1 * 6.3),
            "target_summary": f"{run_d1} km · Z2 ({z2_str}) · Cadencia ≥ 168 spm",
            "run_blocks": [
                {"phase": "Calentamiento", "detail": "5 min caminata rápida + movilidad cadera/tobillo"},
                {"phase": "Rodaje Z2", "detail": f"{run_d1} km en Zona 2 estricta ({z2_str}, ~6:00–6:25/km) · Cadencia ≥ 168 spm"},
                {"phase": "Enfriamiento", "detail": "5 min caminata + estiramientos suaves sóleo/isquios"},
            ],
            "coach_tip": "Rodaje para oxigenar piernas con 53h de descanso desde el lunes. Si sube de 152 ppm, afloja el ritmo.",
        },
        {
            "modality": "strength",
            "title": "Jueves (13:30) · Tren Superior B (Militar, Fondos & DB Snatch)",
            "subtitle": f"Hombro, espalda, fondos y potencia de cadera · {rir_label}",
            "duration_min": 40,
            "target_summary": f"Militar {_fmt_kg(w_ohp)} · Fondos PC · DB Snatch {_fmt_kg(w_snatch)}",
            "exercises": [
                {"name": "Press Militar Barra", "sets": "4×5", "target": _fmt_kg(w_ohp), "rest": "2 min", "note": "Core firme, sin arquear lumbar"},
                {"name": "Press Inclinado Mancuernas", "sets": "3×8", "target": _fmt_kg(w_incline, "kg/manc"), "rest": "90 s", "note": "Rango completo controlado"},
                {"name": "Remo en Polea / Barra", "sets": "4×8", "target": _fmt_kg(w_row_bar), "rest": "90 s", "note": "Espalda neutra, pausa 1s atrás"},
                {"name": "Fondos en Paralelas (Dips)", "sets": "3×7–8", "target": "Peso corporal", "rest": "90 s", "note": f"{rir_label} · Hombros estables"},
                {"name": "Arrancada con Mancuerna a 1 Mano (DB Snatch)", "sets": snatch_reps, "target": _fmt_kg(w_snatch), "rest": "75 s", "note": "Explosivas · Potencia de cadera"},
            ],
            "coach_tip": "Sin fatigar el tren inferior antes de las carreras del viernes y sábado. Cena ligero el miércoles para mejorar el sueño del jueves.",
        },
        {
            "modality": "running",
            "title": f"Viernes (19:00) · Carrera 2 · {'Umbral 3×1.000m (Z3/Z4)' if run_fri_quality else 'Rodaje Z2 + 4 Strides'} ({run_d2} km)",
            "subtitle": f"{'Bloques de umbral controlado (155–163 ppm)' if run_fri_quality else f'Base Z2 ({z2_str}) + técnica de cadencia'}",
            "duration_min": round(run_d2 * (5.9 if run_fri_quality else 6.2)),
            "target_summary": f"{run_d2} km · {'3×1.000m @ 5:15/km' if run_fri_quality else f'Z2 ({z2_str})'}",
            "run_blocks": (
                [
                    {"phase": "Calentamiento Z1/Z2", "detail": "1.2 km suave @ 6:15/km + movilidad dinámica"},
                    {"phase": "3 × 1.000m Umbral", "detail": "3 × 1.0 km @ 5:12–5:20/km (FC 158–163 ppm) con 90s trote Z1 entre bloques"},
                    {"phase": "Enfriamiento", "detail": "0.8 km trote muy suave Z1"},
                ]
                if run_fri_quality
                else [
                    {"phase": "Calentamiento", "detail": "5 min trote muy suave Z1"},
                    {"phase": "Bloque Principal", "detail": f"{run_d2} km continuos en Zona 2 ({z2_str}, ~6:00–6:25/km)"},
                    {"phase": "4 Strides (opcional)", "detail": "Si te sientes fresco, 4 progresivos de 15 s al final con 45 s caminando"},
                ]
            ),
            "coach_tip": "Tus piernas llevan >100h sin gimnasio de pierna desde el lunes. Mantén cadencia ≥ 168 spm.",
        },
        {
            "modality": "running",
            "title": f"Sábado (09:00) · Carrera 3 · Tirada Larga Z2 ({run_d3} km)",
            "subtitle": f"Fondo aeróbico continuo · {z2_str}",
            "duration_min": round(run_d3 * 6.3),
            "target_summary": f"{run_d3} km · Z2 estricta ({z2_str}) · Sin sobrepasar TE 3.8",
            "run_blocks": [
                {"phase": "Inicio (2 km)", "detail": "Ritmo conservador (6:15–6:30/km) para entrar en calor"},
                {"phase": "Tirada Continua Z2", "detail": f"Resto hasta completar {run_d3} km sin pasar de {z2_max} ppm (cadencia ≥ 168 spm)"},
                {"phase": "Vuelta a la calma", "detail": "5 min caminando + hidratación y electrolitos"},
            ],
            "coach_tip": "Evita picos de carga como el del 27 dic (9,7 km TE 5.0). Mañana domingo tienes descanso total.",
        },
        {
            "modality": "rest",
            "title": "Domingo · Descanso Total & Reset de Sueño",
            "subtitle": "Supercompensación · Hidratación y sueño > 7.5h",
            "duration_min": 0,
            "target_summary": "0 entreno · Acostarse ≤ 00:25 · ≥ 7.5 h sueño",
            "coach_tip": "No retrases el despertar más de +60 min respecto a entre semana y busca 15 min de luz solar por la mañana para evitar el bajón del lunes.",
        },
    ]

    week_id = f"{iso_year}-W{iso_week:02d}"
    planned_sessions_count = 6

    if week_id == "2026-W53":
        phase_key = "recovery_post_race"
        phase_name = "Recuperación Post-San Silvestre"
        phase_badge = "green"
        phase_reason = (
            "Semana de recuperación tras la XLII San Silvestre Salmantina (9,7 km el domingo 27 dic · TE 5.0). "
            "Dos sesiones suaves de fuerza (mié y jue, ya completadas) y una carrera suave Z2 el sábado antes de retomar el plan completo el lunes 4 de enero."
        )
        planned_sessions_count = 3
        planned_run_km = 5.0
        templates = [
            {
                "modality": "rest",
                "title": "Lunes · Descanso Post-San Silvestre",
                "subtitle": "Recuperación muscular tras los 9,7 km del domingo",
                "duration_min": 0,
                "target_summary": "Descanso · Hidratación y movilidad suave",
                "coach_tip": "Tras un esfuerzo de TE 5.0 (ACWR 2,15), 48h sin impacto son obligatorias para recuperar VFC.",
            },
            {
                "modality": "rest",
                "title": "Martes · Descanso Post-San Silvestre",
                "subtitle": "Descarga articular y recuperación del sueño",
                "duration_min": 0,
                "target_summary": "Descanso · Paseo suave opcional",
                "coach_tip": "Permitir que baje la FC en reposo antes de reactivar con fuerza suave el miércoles.",
            },
            {
                "modality": "strength",
                "title": "Miércoles · Fuerza Suave de Reactivación (Torso)",
                "subtitle": "Sesión ligera de movilidad y tono · RIR 3–4",
                "duration_min": 20,
                "target_summary": "Reactivación suave · 20 min · Cargas ligeras",
                "exercises": [
                    {"name": "Press Militar / Hombro Barra", "sets": "3×5", "target": "45 kg", "rest": "90 s", "note": "Técnica limpia y sin fatiga"},
                    {"name": "Remo con Barra", "sets": "3×10", "target": "45 kg", "rest": "75 s", "note": "Control escapular"},
                    {"name": "Dominadas & Flexiones", "sets": "3×5 / 3×10", "target": "Peso corporal", "rest": "75 s", "note": "Bombeo suave"},
                ],
                "coach_tip": "Sesión ideal para reactivar el tren superior sin acumular fatiga central.",
            },
            {
                "modality": "strength",
                "title": "Jueves · Fuerza Suave de Reactivación (Pierna)",
                "subtitle": "Flujo sanguíneo en piernas tras la carrera · RIR 3–4",
                "duration_min": 20,
                "target_summary": "Reactivación suave · 20 min · Cargas ligeras",
                "exercises": [
                    {"name": "Peso Muerto Rumano (RDL)", "sets": "3×8", "target": "50 kg", "rest": "90 s", "note": "Estiramiento controlado de isquios"},
                    {"name": "Sentadilla Trasera", "sets": "3×6", "target": "50 kg", "rest": "90 s", "note": "Rango cómodo, dolor rotuliano 0/10"},
                    {"name": "Kettlebell Swing", "sets": "1–2×15", "target": "16 kg", "rest": "60 s", "note": "Activación de cadera"},
                ],
                "coach_tip": "Muy buen trabajo de descarga activa para llegar suelto a la carrera suave del sábado.",
            },
            {
                "modality": "rest",
                "title": "Viernes · Descanso (Año Nuevo)",
                "subtitle": "Recuperación completa antes de la carrera suave del sábado",
                "duration_min": 0,
                "target_summary": "Descanso · Prioridad sueño ≥ 7.5 h hoy",
                "coach_tip": "Anoche dormiste 5,5h por Nochevieja: hoy toca acostarse pronto (≤ 00:25) para llegar fresco al rodaje de mañana.",
            },
            {
                "modality": "running",
                "title": "Sábado · Carrera Suave Z2 (4,5 – 5,0 km)",
                "subtitle": f"Rodaje regenerativo muy fácil · {z2_str}",
                "duration_min": 30,
                "target_summary": f"4.5–5.0 km · Z2 estricta ({z2_str}) · Cadencia ≥ 168 spm",
                "run_blocks": [
                    {"phase": "Calentamiento", "detail": "5 min caminata rápida + movilidad de tobillo y cadera"},
                    {"phase": "Rodaje Suave Z2", "detail": f"4.5–5.0 km muy cómodos sin pasar de {z2_max} ppm (ritmo orientativo 6:10–6:30/km)"},
                    {"phase": "Enfriamiento", "detail": "5 min caminando + estiramiento suave de gemelo/sóleo"},
                ],
                "coach_tip": "Sensación de poder hablar sin ahogarte. Objetivo: soltar piernas y cerrar la semana con buena base para el lunes 4.",
            },
            {
                "modality": "rest",
                "title": "Domingo · Descanso Total & Reset de Sueño",
                "subtitle": "Preparación para la semana completa del lunes 4 de enero",
                "duration_min": 0,
                "target_summary": "0 entreno · Acostarse ≤ 00:25 · ≥ 7.5 h sueño",
                "coach_tip": "Mañana lunes el plan se actualiza automáticamente con tu semana completa adaptada a tu recuperación real.",
            },
        ]

    # Mapear actividades ya completadas en Garmin durante esta semana
    acts_this_week_by_day: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for a in processed_activities:
        if week_start.isoformat() <= a["date"] <= week_end.isoformat():
            if a["duration_min"] >= 5.0:  # ignorar registros accidentales de 10s
                acts_this_week_by_day[a["date"]].append(a)

    days_list = []
    completed_days_count = 0
    completed_run_km = 0.0
    completed_str_cnt = 0
    completed_run_cnt = 0

    for idx in range(7):
        d = week_start + timedelta(days=idx)
        d_iso = d.isoformat()
        tpl = templates[idx]
        done_acts = acts_this_week_by_day.get(d_iso, [])
        if done_acts:
            completed_days_count += 1
            for da in done_acts:
                if "run" in da["type"]:
                    completed_run_km += da["distance_km"]
                    completed_run_cnt += 1
                elif da["type"] == "strength_training":
                    completed_str_cnt += 1

        days_list.append(
            {
                "date": d_iso,
                "day_index": idx,
                "day_name": days_es[idx],
                "short_date": f"{d.day} {months_es[d.month - 1]}",
                "is_today": d == latest_date,
                "is_past": d < latest_date,
                "completed_in_garmin": len(done_acts) > 0,
                "completed_activities": [
                    {
                        "name": da["name"],
                        "type": da["type"],
                        "duration_min": da["duration_min"],
                        "distance_km": da["distance_km"],
                        "pace_min_km": da["pace_min_km"],
                        "avg_hr": da["avg_hr"],
                        "load": da["load"],
                        "exercises": da.get("exercises", [])[:6],
                    }
                    for da in done_acts
                ],
                **tpl,
            }
        )

    return {
        "week_id": week_id,
        "week_start": week_start.isoformat(),
        "week_end": week_end.isoformat(),
        "week_label": week_label,
        "phase": {
            "key": phase_key,
            "name": phase_name,
            "badge": phase_badge,
            "strength_pct": round(str_factor * 100),
            "rir": rir_label,
            "reason": phase_reason,
        },
        "summary": {
            "planned_sessions": planned_sessions_count,
            "completed_sessions": completed_days_count,
            "planned_run_km": planned_run_km,
            "completed_run_km": round(completed_run_km, 1),
            "completed_strength": completed_str_cnt,
            "completed_runs": completed_run_cnt,
        },
        "recent_28d": {
            "runs": len(runs_28d),
            "run_km": run_km_28d,
            "strength": len(str_28d),
            "last_run_date": last_run["date"] if last_run else None,
            "last_run_km": last_run["distance_km"] if last_run else None,
            "avg_hrv_7d": avg_hrv_7,
            "avg_rhr_7d": avg_rhr_7,
            "peaks_kg": peaks,
        },
        "days": days_list,
    }


def main():
    sync_from_api(force_full=False)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = build_dashboard_data()
    json_str = json.dumps(data, indent=2, ensure_ascii=False)
    OUT_FILE.write_text(json_str)
    js_file = OUT_DIR / "garmin_data.js"
    js_file.write_text(f"window.GARMIN_DATA = {json_str};\n")
    print(f"[OK] Archivos generados en {OUT_FILE} y {js_file} ({OUT_FILE.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
