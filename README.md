# 🌿 PlantVitals — Smart Plant Care Analysis System

<p align="center">
  <strong>Know what your plant needs — water, sunlight, humidity, or just a little care!</strong>
</p>

<p align="center">
  <img src="assets/plant-inspection-banner.jpg" alt="Inspecting Plant Health with Magnifying Glass" width="480" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Zero_Dependencies-166534?style=for-the-badge" alt="Zero Dependencies" />
</p>

---

## 📖 Overview

**PlantVitals** is a lightweight, zero-dependency web-based plant care analysis system designed to help indoor and garden plant owners evaluate whether their plants are receiving the right balance of **Water (Soil Moisture)**, **Sunlight Exposure**, **Humidity**, and **Temperature**.

It compares user-entered environmental readings against species-specific horticultural targets, computes an indicative **Health Score out of 100**, identifies unsuitable conditions and compound risks, and provides **actionable care recommendations** inside a frosted **glassy-green** botanical interface.

---

## ✨ Key Features

- **🌱 Species-Specific Plant Profiles**
  - Includes curated optimal and tolerable ranges for **Tulsi (Holy Basil)**, **Rose**, **Aloe Vera**, **Money Plant (Golden Pothos)**, **Snake Plant**, **Monstera Deliciosa**, **Peace Lily**, plus a **Custom Plant Profile** where you can define your own target ranges.
- **🎛️ Interactive Environmental Controls**
  - Real-time sliders for **Soil Moisture (%)**, **Sunlight Exposure (hrs/day)**, **Temperature (°C / °F toggle)**, and **Relative Humidity (%)**, with live descriptive labels and quick-test presets (*Ideal Sample*, *Overwatered*, *Dry & Hot*).
- **📊 Weighted Health Score (`0–100`) & 5-Tier Classification**
  - Blends the average and weakest-link metric scores (`70% avg + 30% min`) so a critical issue is never masked by other healthy parameters:
    | Tier | Score / Condition | Meaning |
    | :--- | :--- | :--- |
    | 🟢 **Thriving** | `90–100` (0 critical) | Ideal conditions for healthy growth |
    | 🌿 **Healthy** | `75–89` (0 critical) | Good shape with minor refinements possible |
    | 🟡 **Needs Attention** | `60–74` or `1` critical | Tweaks needed to reach the sweet spot |
    | 🟠 **Stressed** | `40–59` or `2` critical | Multiple out-of-range conditions; prompt action advised |
    | 🔴 **Critical Risk** | `< 40` or `3+` critical | Urgent care required |
- **⚠️ Problem Identification & Compound Risk Detection**
  - Per-parameter range gauges (`Optimal`, `Slightly Low`, `Slightly High`, `Too Low`, `Too High`) plus multi-factor stress alerts:
    - *Root Rot Risk* (Wet Soil + Low Light)
    - *Rapid Dehydration Stress* (Hot + Dry Air + Dry Soil)
    - *Cold-Wet Root Shock* (Critically Low Temp + Wet Soil)
    - *Fungal / Mildew Risk* (Critically High Humidity + Low Light)
- **💡 Actionable Care Recommendations & Check-In Log**
  - Concrete next steps tailored to each out-of-range reading, plus browser `localStorage` check-in history to track your plant over time.

---

## 🛠️ Tech Stack

| Layer | Technology Used |
| :--- | :--- |
| **Structure** | Semantic **HTML5** (`index.html`) |
| **Styling** | Modern **CSS3** (`styles.css`) — Glassmorphism (`backdrop-filter`), CSS Custom Properties, Grid/Flexbox, Responsive Media Queries, SVG/CSS Animations |
| **Logic & Engine** | Vanilla **JavaScript (ES6+)** (`app.js`, `analyzer.js`, `plants-data.js`) |
| **Persistence** | Browser **Web Storage API** (`localStorage`) |
| **Assets** | Photorealistic botanical imagery (`assets/`) & inline SVG icons |

---

## 📂 Project Structure

```text
PlantVitals/
├── index.html            # Multi-screen UI (Home, Analyzer, Analyzing, Results, About)
├── styles.css            # Glassy-green theme, custom sliders, gauges, and responsive layout
├── plants-data.js        # Plant species database with optimal & tolerable ranges
├── analyzer.js           # Care evaluation engine, 5-tier classifier & compound risk detector
├── app.js                # UI controller, unit conversion (°C/°F), presets & localStorage history
├── assets/
│   ├── hero-bg.jpg           # Home screen potted plant lifestyle backdrop
│   ├── botanical-soft-bg.jpg # Sunlit foliage backdrop for Analyzer, Results & About
│   ├── analyzing-bg.jpg      # Deep forest-green backdrop for the Analyzing transition
│   ├── plant-portrait.jpg    # Studio plant portrait for the Results dashboard
│   ├── mid-sprout.jpg        # Soft-focus mid-ground sprout accent
│   └── plant-inspection-banner.jpg # GitHub README banner image
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

Because **PlantVitals** has zero build steps or external dependencies, you can run it in seconds:

### Option 1: Open Directly
1. Clone or download this repository.
2. Double-click `index.html` to open it in any modern browser.

### Option 2: Run with a Local Server (Recommended)
```bash
# Clone the repository
git clone https://github.com/<your-username>/PlantVitals.git
cd PlantVitals

# Start a simple Python HTTP server
python -m http.server 8123
```
Then open **[http://localhost:8123](http://localhost:8123)** in your browser.

---

## 🧭 How to Use

1. **Start**: Click **Start Analyzing →** on the Home screen.
2. **Choose a Plant**: Select a species from the **Plant Type** dropdown (or pick **Custom Plant Profile** to set your own optimal ranges).
3. **Enter Conditions**: Adjust the sliders for **Soil Moisture (%)**, **Temperature (°C / °F)**, **Sunlight Exposure (hrs/day)**, and **Humidity (%)**—or test instantly with *Ideal Sample*, *Overwatered*, or *Dry & Hot*.
4. **Analyze**: Click **Analyze Plant** to view your **Health Score (/100)**, **Parameter Analysis** gauges, **Compound Risk** warnings, and **Care Recommendations**.
5. **Track Progress**: Click **Save This Result** to store your reading in **Saved Check-In History**.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
