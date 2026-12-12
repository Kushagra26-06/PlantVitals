/**
 * PlantVitals Care Analysis Engine
 * Evaluates water, sunlight, humidity, and temperature readings against a plant profile.
 */

const METRIC_META = {
  water: {
    label: "Water / Soil Moisture",
    unit: "%",
    scaleMin: 0,
    scaleMax: 100
  },
  sunlight: {
    label: "Sunlight Exposure",
    unit: "hrs/day",
    scaleMin: 0,
    scaleMax: 14
  },
  humidity: {
    label: "Relative Humidity",
    unit: "%",
    scaleMin: 10,
    scaleMax: 100
  },
  temperature: {
    label: "Temperature",
    unit: "°C",
    scaleMin: 0,
    scaleMax: 42
  }
};

function evaluateSingleMetric(key, value, range, plantName) {
  const { min, optMin, optMax, max } = range;

  if (value >= optMin && value <= optMax) {
    return {
      key,
      value,
      range,
      score: 100,
      status: "optimal",
      statusLabel: "Optimal",
      summary: getOptimalSummary(key, value),
      advice: "Conditions are right in the sweet spot. Keep up your current care routine."
    };
  }

  let status, statusLabel, score;

  if (value < optMin) {
    if (value >= min) {
      // Between tolerable min and optimal min
      const span = Math.max(optMin - min, 1);
      const ratio = (optMin - value) / span;
      score = Math.round(90 - ratio * 30); // 60 to 90
      status = "warning-low";
      statusLabel = "Slightly Low";
    } else {
      // Below tolerable min
      const span = Math.max(min - METRIC_META[key].scaleMin, 1);
      const ratio = Math.min((min - value) / span, 1);
      score = Math.max(0, Math.round(55 - ratio * 55)); // 0 to 55
      status = "critical-low";
      statusLabel = "Too Low";
    }
  } else {
    if (value <= max) {
      // Between optimal max and tolerable max
      const span = Math.max(max - optMax, 1);
      const ratio = (value - optMax) / span;
      score = Math.round(90 - ratio * 30); // 60 to 90
      status = "warning-high";
      statusLabel = "Slightly High";
    } else {
      // Above tolerable max
      const span = Math.max(METRIC_META[key].scaleMax - max, 1);
      const ratio = Math.min((value - max) / span, 1);
      score = Math.max(0, Math.round(55 - ratio * 55)); // 0 to 55
      status = "critical-high";
      statusLabel = "Too High";
    }
  }

  const { summary, advice } = getOutOfRangeFeedback(key, status, value, range, plantName);

  return {
    key,
    value,
    range,
    score,
    status,
    statusLabel,
    summary,
    advice
  };
}

function getOptimalSummary(key, value) {
  switch (key) {
    case "water":
      return `Soil moisture (${value}%) is well balanced for healthy root uptake.`;
    case "sunlight":
      return `${value} hrs/day provides ideal energy for photosynthesis without stress.`;
    case "humidity":
      return `${value}% humidity supports healthy transpiration and foliage.`;
    case "temperature":
      return `Ambient temperature is comfortable for steady growth.`;
    default:
      return "Within optimal range.";
  }
}

function getOutOfRangeFeedback(key, status, value, range, plantName) {
  const isLow = status.endsWith("low");
  const isCritical = status.startsWith("critical");

  if (key === "water") {
    if (isLow) {
      return {
        summary: isCritical
          ? `Soil is critically dry (${value}%) for ${plantName}.`
          : `Soil moisture (${value}%) is slightly below the ideal ${range.optMin}–${range.optMax}% range.`,
        advice: isCritical
          ? "Water thoroughly until excess drains from the bottom, or bottom-water for 20 minutes if the soil has pulled away from the pot."
          : "Plan to water soon. Check the top 1–2 inches of soil and give a moderate soak."
      };
    }
    return {
      summary: isCritical
        ? `Soil is overly saturated (${value}%), risking root rot.`
        : `Soil moisture (${value}%) is a bit higher than ${plantName} prefers.`,
      advice: isCritical
        ? "Pause watering immediately. Empty any standing saucer water, verify drainage holes are clear, and increase airflow around the pot."
        : "Hold off on the next watering until the top layer dries closer to the optimal range."
    };
  }

  if (key === "sunlight") {
    if (isLow) {
      return {
        summary: isCritical
          ? `Light (${value} hrs/day) is too dim for ${plantName}; growth may stall or become leggy.`
          : `Light (${value} hrs/day) is slightly below the ideal ${range.optMin}–${range.optMax} hrs/day.`,
        advice: isCritical
          ? "Move closer to a bright window (east or south-facing) or supplement with a full-spectrum LED grow light."
          : "Shift the plant a bit closer to a natural light source or wipe dust off leaves to maximize light absorption."
      };
    }
    return {
      summary: isCritical
        ? `Excessive light (${value} hrs/day) may scorch or bleach leaves.`
        : `Light (${value} hrs/day) is slightly intense for ${plantName}.`,
      advice: isCritical
        ? "Pull the plant back from direct window glare or filter intense afternoon rays with a sheer curtain."
        : "Watch for crispy leaf edges or faded patches; a slightly shadier spot will prevent stress."
    };
  }

  if (key === "humidity") {
    if (isLow) {
      return {
        summary: isCritical
          ? `Air is very dry (${value}%) for ${plantName}; expect brown leaf tips.`
          : `Humidity (${value}%) is slightly below the ${range.optMin}–${range.optMax}% sweet spot.`,
        advice: isCritical
          ? "Run a small humidifier nearby, group plants together, or move away from heating/AC vents."
          : "Consider placing a pebble tray with water nearby or keeping the plant away from dry drafts."
      };
    }
    return {
      summary: isCritical
        ? `Very high humidity (${value}%) can encourage fungal spots and mold.`
        : `Humidity (${value}%) is slightly above optimal.`,
      advice: isCritical
        ? "Improve air circulation with a gentle fan and avoid misting the foliage."
        : "Ensure good airflow around the leaves so moisture doesn't linger on foliage."
    };
  }

  if (key === "temperature") {
    if (isLow) {
      return {
        summary: isCritical
          ? `Temperature is too cold for ${plantName}, risking cold shock and stunted roots.`
          : `Temperature is slightly cool compared to the ${range.optMin}–${range.optMax}°C ideal.`,
        advice: isCritical
          ? "Move away from cold windowpanes, drafts, or exterior doors immediately."
          : "Keep away from chilly nighttime drafts; growth will naturally slow down in cooler air."
      };
    }
    return {
      summary: isCritical
        ? `Heat stress risk: temperature exceeds ${plantName}'s comfortable limit.`
        : `Temperature is slightly warm for ${plantName}.`,
      advice: isCritical
        ? "Relocate to a cooler, shaded area away from radiators, ovens, or hot afternoon sun."
        : "Monitor soil moisture more closely, as warmer air increases water evaporation."
    };
  }

  return { summary: "", advice: "" };
}

function detectCompoundRisks(readings, metrics) {
  const risks = [];

  if (
    (metrics.water.status === "critical-high" || metrics.water.status === "warning-high") &&
    (metrics.sunlight.status === "critical-low" || metrics.sunlight.status === "warning-low")
  ) {
    risks.push({
      severity: "high",
      title: "Root Rot Risk (Wet Soil + Low Light)",
      detail: "Plants use less water in low light. Wet soil without enough light stays soggy too long, starving roots of oxygen."
    });
  }

  if (
    (metrics.temperature.status === "critical-high" || metrics.temperature.status === "warning-high") &&
    (metrics.humidity.status === "critical-low" || metrics.humidity.status === "warning-low") &&
    (metrics.water.status === "critical-low" || metrics.water.status === "warning-low")
  ) {
    risks.push({
      severity: "high",
      title: "Rapid Dehydration Stress (Hot + Dry Air + Dry Soil)",
      detail: "Warm, dry air pulls moisture from leaves faster than dry soil can replace it. Water promptly and move out of direct heat."
    });
  }

  if (
    (metrics.temperature.status === "critical-low") &&
    (metrics.water.status === "critical-high" || metrics.water.status === "warning-high")
  ) {
    risks.push({
      severity: "high",
      title: "Cold-Wet Root Shock",
      detail: "Cold temperatures combined with wet soil can damage roots quickly. Let the soil dry out and warm the plant's spot."
    });
  }

  if (
    (metrics.humidity.status === "critical-high") &&
    (metrics.sunlight.status === "critical-low" || metrics.sunlight.status === "warning-low")
  ) {
    risks.push({
      severity: "medium",
      title: "Fungal / Mildew Risk (High Humidity + Low Light)",
      detail: "Damp air with weak light slows evaporation on leaf surfaces. Add gentle airflow."
    });
  }

  return risks;
}

/**
 * Main analysis entry point.
 * @param {Object} plant - Plant profile object from PLANT_PROFILES
 * @param {Object} readings - { water, sunlight, humidity, temperature } (temperature in °C)
 */
function analyzePlantCare(plant, readings) {
  const metrics = {
    water: evaluateSingleMetric("water", readings.water, plant.ranges.water, plant.name),
    sunlight: evaluateSingleMetric("sunlight", readings.sunlight, plant.ranges.sunlight, plant.name),
    humidity: evaluateSingleMetric("humidity", readings.humidity, plant.ranges.humidity, plant.name),
    temperature: evaluateSingleMetric("temperature", readings.temperature, plant.ranges.temperature, plant.name)
  };

  const scores = Object.values(metrics).map((m) => m.score);
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  const minScore = Math.min(...scores);

  // Overall score blends average with the weakest link so one critical issue isn't hidden
  const overallScore = Math.round(avgScore * 0.7 + minScore * 0.3);

  let overallStatus, overallLabel, overallMessage;
  const criticalCount = Object.values(metrics).filter((m) => m.status.startsWith("critical")).length;
  const optimalCount = Object.values(metrics).filter((m) => m.status === "optimal").length;

  if (overallScore < 40 || criticalCount >= 3) {
    overallStatus = "critical";
    overallLabel = "Critical Risk";
    overallMessage = `Urgent care needed! ${criticalCount || "Multiple"} environmental factor${criticalCount === 1 ? " is" : "s are"} severely outside safe limits for ${plant.name}.`;
  } else if (overallScore < 60 || criticalCount >= 2) {
    overallStatus = "stressed";
    overallLabel = "Stressed";
    overallMessage = `Your ${plant.name} is experiencing stress from multiple out-of-range conditions. Prompt adjustments are recommended.`;
  } else if (overallScore < 75 || criticalCount === 1) {
    overallStatus = "warning";
    overallLabel = "Needs Attention";
    overallMessage = `Fair conditions, though tweaks are needed to bring all vitals into ${plant.name}'s sweet spot.`;
  } else if (overallScore >= 90) {
    overallStatus = "optimal";
    overallLabel = "Thriving";
    overallMessage = `All vitals are in or near the optimal zone! Your ${plant.name} has ideal conditions for healthy growth.`;
  } else {
    overallStatus = "healthy";
    overallLabel = "Healthy";
    overallMessage = `Your ${plant.name} is in good shape! Small refinements could make conditions even better.`;
  }

  const compoundRisks = detectCompoundRisks(readings, metrics);

  return {
    overallScore,
    overallStatus,
    overallLabel,
    overallMessage,
    metrics,
    compoundRisks
  };
}
