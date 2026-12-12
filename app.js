/**
 * PlantVitals UI Controller
 * Manages multi-screen navigation, user inputs, unit conversion, and results rendering.
 */

const STORAGE_KEY = "plantvitals_checkins_v1";

const state = {
  screen: "home",
  plantId: "tulsi",
  unit: "C", // "C" or "F"
  readings: {
    water: 52,
    sunlight: 6,
    humidity: 55,
    temperature: 25 // Always stored internally in °C
  },
  lastResult: null
};

const els = {};

function cacheElements() {
  els.screens = {
    home: document.getElementById("screen-home"),
    input: document.getElementById("screen-input"),
    analyzing: document.getElementById("screen-analyzing"),
    results: document.getElementById("screen-results"),
    about: document.getElementById("screen-about")
  };

  els.navHome = document.getElementById("navHome");
  els.navAnalyzer = document.getElementById("navAnalyzer");
  els.navAbout = document.getElementById("navAbout");
  els.brandHomeBtn = document.getElementById("brandHomeBtn");
  els.startAnalyzingBtn = document.getElementById("startAnalyzingBtn");
  els.aboutStartBtn = document.getElementById("aboutStartBtn");

  els.unitC = document.getElementById("unitC");
  els.unitF = document.getElementById("unitF");

  els.plantSelect = document.getElementById("plantSelect");
  els.plantScientific = document.getElementById("plantScientific");
  els.plantCategory = document.getElementById("plantCategory");
  els.plantNotes = document.getElementById("plantNotes");
  els.customTargetsPanel = document.getElementById("customTargetsPanel");

  els.custWaterMin = document.getElementById("custWaterMin");
  els.custWaterMax = document.getElementById("custWaterMax");
  els.custSunMin = document.getElementById("custSunMin");
  els.custSunMax = document.getElementById("custSunMax");
  els.custHumMin = document.getElementById("custHumMin");
  els.custHumMax = document.getElementById("custHumMax");
  els.custTempMin = document.getElementById("custTempMin");
  els.custTempMax = document.getElementById("custTempMax");

  els.waterInput = document.getElementById("waterInput");
  els.sunlightInput = document.getElementById("sunlightInput");
  els.humidityInput = document.getElementById("humidityInput");
  els.temperatureInput = document.getElementById("temperatureInput");

  els.waterValueDisplay = document.getElementById("waterValueDisplay");
  els.sunlightValueDisplay = document.getElementById("sunlightValueDisplay");
  els.humidityValueDisplay = document.getElementById("humidityValueDisplay");
  els.temperatureValueDisplay = document.getElementById("temperatureValueDisplay");

  els.waterDescriptor = document.getElementById("waterDescriptor");
  els.sunlightDescriptor = document.getElementById("sunlightDescriptor");
  els.humidityDescriptor = document.getElementById("humidityDescriptor");
  els.temperatureDescriptor = document.getElementById("temperatureDescriptor");

  els.tempMinLabel = document.getElementById("tempMinLabel");
  els.tempMaxLabel = document.getElementById("tempMaxLabel");

  els.analyzePlantBtn = document.getElementById("analyzePlantBtn");
  els.analyzingPlantName = document.getElementById("analyzingPlantName");
  els.loadingBarFill = document.getElementById("loadingBarFill");

  els.resultPlantName = document.getElementById("resultPlantName");
  els.resultPlantSci = document.getElementById("resultPlantSci");
  els.scoreRingFill = document.getElementById("scoreRingFill");
  els.overallScoreValue = document.getElementById("overallScoreValue");
  els.overallStatusBadge = document.getElementById("overallStatusBadge");
  els.overallMessage = document.getElementById("overallMessage");
  els.problemSummaryLine = document.getElementById("problemSummaryLine");
  els.compoundRisksContainer = document.getElementById("compoundRisksContainer");
  els.parameterRows = document.getElementById("parameterRows");
  els.recommendationsList = document.getElementById("recommendationsList");

  els.adjustConditionsBtn = document.getElementById("adjustConditionsBtn");
  els.analyzeAnotherBtn = document.getElementById("analyzeAnotherBtn");
  els.saveCheckinBtn = document.getElementById("saveCheckinBtn");
  els.clearHistoryBtn = document.getElementById("clearHistoryBtn");
  els.historyList = document.getElementById("historyList");
}

function cToF(c) {
  return Math.round((c * 9) / 5 + 32);
}

function formatTemp(cValue) {
  return state.unit === "F" ? `${cToF(cValue)}°F` : `${cValue}°C`;
}

function getActivePlant() {
  const base = PLANT_PROFILES.find((p) => p.id === state.plantId) || PLANT_PROFILES[0];
  if (base.id !== "custom") return base;

  const wMin = Number(els.custWaterMin.value) || 40;
  const wMax = Math.max(wMin + 5, Number(els.custWaterMax.value) || 65);
  const sMin = Number(els.custSunMin.value) || 5;
  const sMax = Math.max(sMin + 0.5, Number(els.custSunMax.value) || 8);
  const hMin = Number(els.custHumMin.value) || 45;
  const hMax = Math.max(hMin + 5, Number(els.custHumMax.value) || 70);
  const tMin = Number(els.custTempMin.value) || 18;
  const tMax = Math.max(tMin + 2, Number(els.custTempMax.value) || 26);

  return {
    ...base,
    ranges: {
      water: { min: Math.max(0, wMin - 15), optMin: wMin, optMax: wMax, max: Math.min(100, wMax + 15) },
      sunlight: { min: Math.max(0, sMin - 2), optMin: sMin, optMax: sMax, max: Math.min(14, sMax + 2) },
      humidity: { min: Math.max(10, hMin - 15), optMin: hMin, optMax: hMax, max: Math.min(100, hMax + 15) },
      temperature: { min: Math.max(0, tMin - 5), optMin: tMin, optMax: tMax, max: Math.min(42, tMax + 5) }
    }
  };
}

function showScreen(name) {
  state.screen = name;
  document.body.className = `mode-${name}`;
  Object.entries(els.screens).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });

  els.navHome.classList.toggle("active", name === "home");
  els.navAnalyzer.classList.toggle("active", name === "input" || name === "analyzing" || name === "results");
  els.navAbout.classList.toggle("active", name === "about");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function populatePlantSelect() {
  els.plantSelect.innerHTML = "";
  PLANT_PROFILES.forEach((plant) => {
    const opt = document.createElement("option");
    opt.value = plant.id;
    opt.textContent = plant.name;
    els.plantSelect.appendChild(opt);
  });
  els.plantSelect.value = state.plantId;
  updatePlantMetaUI();
}

function updatePlantMetaUI() {
  const plant = getActivePlant();
  els.plantScientific.textContent = plant.scientific;
  els.plantCategory.textContent = plant.category;
  els.plantNotes.textContent = `${plant.wateringNote} ${plant.lightNote}`;
  els.customTargetsPanel.classList.toggle("hidden", plant.id !== "custom");
}

function getWaterDescriptor(v) {
  if (v < 15) return "Bone Dry";
  if (v < 35) return "Dry";
  if (v <= 65) return "Moist";
  if (v <= 82) return "Wet";
  return "Saturated";
}

function getSunDescriptor(v) {
  if (v < 2) return "Deep Shade";
  if (v < 4) return "Low Indirect";
  if (v < 6) return "Medium Indirect";
  if (v <= 9) return "Bright Light";
  return "Full Direct Sun";
}

function getHumidityDescriptor(v) {
  if (v < 30) return "Dry Indoor";
  if (v < 50) return "Moderate";
  if (v <= 75) return "Humid";
  return "Tropical";
}

function getTempDescriptor(c) {
  if (c < 12) return "Chilly";
  if (c < 18) return "Cool";
  if (c <= 27) return "Mild & Cozy";
  if (c <= 33) return "Warm";
  return "Hot";
}

function updateSliderDisplays() {
  const { water, sunlight, humidity, temperature } = state.readings;

  els.waterInput.value = water;
  els.sunlightInput.value = sunlight;
  els.humidityInput.value = humidity;
  els.temperatureInput.value = temperature;

  els.waterValueDisplay.textContent = `${water}%`;
  els.sunlightValueDisplay.textContent = `${sunlight} hrs`;
  els.humidityValueDisplay.textContent = `${humidity}%`;
  els.temperatureValueDisplay.textContent = formatTemp(temperature);

  els.waterDescriptor.textContent = getWaterDescriptor(water);
  els.sunlightDescriptor.textContent = getSunDescriptor(sunlight);
  els.humidityDescriptor.textContent = getHumidityDescriptor(humidity);
  els.temperatureDescriptor.textContent = getTempDescriptor(temperature);

  document.querySelectorAll(".temp-unit-label").forEach((el) => {
    el.textContent = `°${state.unit}`;
  });
  els.tempMinLabel.textContent = formatTemp(0);
  els.tempMaxLabel.textContent = formatTemp(42);
}

function applyScenario(scenario) {
  const plant = getActivePlant();
  const r = plant.ranges;

  if (scenario === "optimal") {
    state.readings.water = Math.round((r.water.optMin + r.water.optMax) / 2);
    state.readings.sunlight = Number(((r.sunlight.optMin + r.sunlight.optMax) / 2).toFixed(1));
    state.readings.humidity = Math.round((r.humidity.optMin + r.humidity.optMax) / 2);
    state.readings.temperature = Math.round((r.temperature.optMin + r.temperature.optMax) / 2);
  } else if (scenario === "overwatered") {
    state.readings.water = 88;
    state.readings.sunlight = 2;
    state.readings.humidity = 78;
    state.readings.temperature = 16;
  } else if (scenario === "dry-heat") {
    state.readings.water = 12;
    state.readings.sunlight = 11.5;
    state.readings.humidity = 20;
    state.readings.temperature = 35;
  }

  updateSliderDisplays();
}

function runAnalysisFlow() {
  const plant = getActivePlant();
  if (els.analyzingPlantName) {
    els.analyzingPlantName.textContent = plant.name;
  }
  els.loadingBarFill.style.width = "0%";
  showScreen("analyzing");

  requestAnimationFrame(() => {
    setTimeout(() => {
      els.loadingBarFill.style.width = "100%";
    }, 40);
  });

  setTimeout(() => {
    const result = analyzePlantCare(plant, state.readings);
    state.lastResult = { plant, readings: { ...state.readings }, result };
    renderResults(plant, result);
    showScreen("results");
  }, 1150);
}

function renderResults(plant, result) {
  els.resultPlantName.textContent = plant.name;
  els.resultPlantSci.textContent = plant.scientific;

  // Score Ring
  const circumference = 2 * Math.PI * 50; // 314.16
  const offset = circumference - (result.overallScore / 100) * circumference;
  els.scoreRingFill.style.strokeDashoffset = offset.toFixed(1);

  const ringColors = {
    optimal: "var(--status-opt)",
    healthy: "var(--status-healthy)",
    warning: "var(--status-warn)",
    stressed: "var(--status-stressed)",
    critical: "var(--status-crit)"
  };
  els.scoreRingFill.style.stroke = ringColors[result.overallStatus] || "var(--status-warn)";

  els.overallScoreValue.textContent = result.overallScore;
  els.overallStatusBadge.textContent = result.overallLabel;
  els.overallStatusBadge.className = `status-badge ${result.overallStatus}`;
  els.overallMessage.textContent = result.overallMessage;

  // Problem Identification summary
  const issues = Object.values(result.metrics).filter((m) => m.status !== "optimal");
  if (issues.length === 0) {
    els.problemSummaryLine.textContent = "No unsuitable conditions detected — all four parameters are within ideal bounds.";
  } else {
    const names = issues.map((m) => `${METRIC_META[m.key].label} (${m.statusLabel})`).join(", ");
    els.problemSummaryLine.textContent = `Unsuitable conditions: ${names}.`;
  }

  // Compound Risks
  if (result.compoundRisks.length > 0) {
    els.compoundRisksContainer.classList.remove("hidden");
    els.compoundRisksContainer.innerHTML = result.compoundRisks
      .map(
        (risk) => `
      <div class="risk-alert">
        <strong>⚠️ ${risk.title}</strong>
        <span>${risk.detail}</span>
      </div>`
      )
      .join("");
  } else {
    els.compoundRisksContainer.classList.add("hidden");
    els.compoundRisksContainer.innerHTML = "";
  }

  // Parameter Analysis Rows
  const order = ["water", "sunlight", "temperature", "humidity"];
  const paramIcons = { water: "💧", sunlight: "☀️", temperature: "🌡️", humidity: "💦" };
  els.parameterRows.innerHTML = order
    .map((key) => {
      const m = result.metrics[key];
      const meta = METRIC_META[key];
      const span = meta.scaleMax - meta.scaleMin;
      const optStartPct = ((m.range.optMin - meta.scaleMin) / span) * 100;
      const optWidthPct = ((m.range.optMax - m.range.optMin) / span) * 100;
      const markerPct = Math.max(2, Math.min(98, ((m.value - meta.scaleMin) / span) * 100));

      const displayVal =
        key === "temperature"
          ? formatTemp(m.value)
          : key === "sunlight"
          ? `${m.value} hrs/day`
          : `${m.value}%`;

      const idealText =
        key === "temperature"
          ? `${formatTemp(m.range.optMin)}–${formatTemp(m.range.optMax)}`
          : key === "sunlight"
          ? `${m.range.optMin}–${m.range.optMax} hrs`
          : `${m.range.optMin}–${m.range.optMax}%`;

      const markerClass = m.status.startsWith("critical")
        ? "critical"
        : m.status.startsWith("warning")
        ? "warning"
        : "";

      return `
        <div class="param-row">
          <div class="param-row-top">
            <div>
              <span class="param-title"><span aria-hidden="true">${paramIcons[key]}</span> ${meta.label}</span>
              <span class="param-reading">${displayVal} (Ideal: ${idealText})</span>
            </div>
            <span class="param-status-pill ${m.status}">${m.statusLabel}</span>
          </div>
          <div class="gauge-track">
            <div class="gauge-opt-zone" style="left: ${optStartPct}%; width: ${optWidthPct}%;"></div>
            <div class="gauge-marker ${markerClass}" style="left: ${markerPct}%;"></div>
          </div>
          <p class="param-note">${m.summary}</p>
        </div>
      `;
    })
    .join("");

  // Care Recommendations
  const recItems = [];
  order.forEach((key) => {
    const m = result.metrics[key];
    if (m.status !== "optimal") {
      recItems.push({
        icon: m.status.startsWith("critical") ? "❗" : "⚡",
        text: m.advice
      });
    }
  });

  if (recItems.length === 0) {
    recItems.push(
      { icon: "✅", text: "Maintain your current watering and light routine." },
      { icon: "✅", text: plant.wateringNote },
      { icon: "✅", text: plant.lightNote }
    );
  }

  els.recommendationsList.innerHTML = recItems
    .map(
      (item) => `
      <li class="rec-item">
        <span class="rec-icon" aria-hidden="true">${item.icon}</span>
        <span>${item.text}</span>
      </li>`
    )
    .join("");

  renderHistory();
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCheckin() {
  if (!state.lastResult) return;
  const { plant, readings, result } = state.lastResult;
  const history = loadHistory();
  history.unshift({
    id: Date.now(),
    plantName: plant.name,
    score: result.overallScore,
    status: result.overallLabel,
    water: readings.water,
    sunlight: readings.sunlight,
    humidity: readings.humidity,
    temperature: readings.temperature,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 8)));
  renderHistory();
}

function renderHistory() {
  const history = loadHistory();
  if (history.length === 0) {
    els.historyList.innerHTML = `<li class="history-empty">No saved check-ins yet. Click "Save This Result" to track your plant over time.</li>`;
    return;
  }

  els.historyList.innerHTML = history
    .map(
      (entry) => `
      <li class="history-item">
        <div>
          <strong>${entry.plantName}</strong>
          <div>${entry.time} · 💧${entry.water}% · ☀️${entry.sunlight}h · 🌡️${formatTemp(entry.temperature)}</div>
        </div>
        <span class="param-status-pill ${entry.score >= 85 ? "optimal" : entry.score >= 60 ? "warning-low" : "critical-low"}">
          ${entry.score}/100
        </span>
      </li>`
    )
    .join("");
}

function bindEvents() {
  els.brandHomeBtn.addEventListener("click", () => showScreen("home"));
  els.navHome.addEventListener("click", () => showScreen("home"));
  els.navAnalyzer.addEventListener("click", () => showScreen("input"));
  els.navAbout.addEventListener("click", () => showScreen("about"));
  els.startAnalyzingBtn.addEventListener("click", () => showScreen("input"));
  els.aboutStartBtn.addEventListener("click", () => showScreen("input"));

  els.unitC.addEventListener("click", () => {
    state.unit = "C";
    els.unitC.classList.add("active");
    els.unitF.classList.remove("active");
    updateSliderDisplays();
    if (state.lastResult && state.screen === "results") {
      renderResults(state.lastResult.plant, state.lastResult.result);
    }
  });

  els.unitF.addEventListener("click", () => {
    state.unit = "F";
    els.unitF.classList.add("active");
    els.unitC.classList.remove("active");
    updateSliderDisplays();
    if (state.lastResult && state.screen === "results") {
      renderResults(state.lastResult.plant, state.lastResult.result);
    }
  });

  els.plantSelect.addEventListener("change", (e) => {
    state.plantId = e.target.value;
    updatePlantMetaUI();
  });

  els.waterInput.addEventListener("input", (e) => {
    state.readings.water = Number(e.target.value);
    updateSliderDisplays();
  });

  els.sunlightInput.addEventListener("input", (e) => {
    state.readings.sunlight = Number(e.target.value);
    updateSliderDisplays();
  });

  els.humidityInput.addEventListener("input", (e) => {
    state.readings.humidity = Number(e.target.value);
    updateSliderDisplays();
  });

  els.temperatureInput.addEventListener("input", (e) => {
    state.readings.temperature = Number(e.target.value);
    updateSliderDisplays();
  });

  document.querySelectorAll("[data-scenario]").forEach((btn) => {
    btn.addEventListener("click", () => applyScenario(btn.dataset.scenario));
  });

  els.analyzePlantBtn.addEventListener("click", runAnalysisFlow);
  els.adjustConditionsBtn.addEventListener("click", () => showScreen("input"));
  els.analyzeAnotherBtn.addEventListener("click", () => showScreen("input"));
  els.saveCheckinBtn.addEventListener("click", saveCheckin);
  els.clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderHistory();
  });
}

function init() {
  cacheElements();
  populatePlantSelect();
  updateSliderDisplays();
  bindEvents();
  renderHistory();
}

document.addEventListener("DOMContentLoaded", init);
