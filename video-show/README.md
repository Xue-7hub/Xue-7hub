# Smartphone Battery Life Model - Interactive Demo

**MCM 2026 Problem A - Interactive Visualization**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://your-username.github.io/battery-demo/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## 🎯 Overview

This is an interactive web-based demonstration of smartphone battery life modeling, featuring:

- **Electrochemical Battery Model**: Simplified Shepherd voltage model with Peukert's law
- **Power Decomposition**: Screen, CPU, network, GPS, background apps, and idle power
- **Game Theory Dynamics**: Stackelberg game (OS vs User) and Nash equilibrium (background apps)
- **Real-time Visualization**: Interactive charts powered by Chart.js
- **6 Predefined Scenarios**: Idle, Social Media, Video, Gaming, Navigation, Video Call

## 🚀 Quick Start

### Online Demo

Visit the live demo: **[https://your-username.github.io/battery-demo/](https://your-username.github.io/battery-demo/)**

### Local Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/battery-demo.git
cd battery-demo
```

2. Start a local server:
```bash
# Python 3
python -m http.server 8000

# Or use any other local server
```

3. Open your browser and navigate to `http://localhost:8000`

## 📊 Features

### Core Models

#### 1. Battery Electrochemical Model
- **Voltage Model**: Simplified Shepherd model
  - Normal region (SOC > 20%): `V = V_min + (V_max - V_min) × SOC^0.8`
  - Low battery region (SOC ≤ 20%): `V = V_min + (V_nom - V_min) × (SOC/20)^2`
- **Peukert's Law**: Rate effect with k = 1.068
- **Temperature Effect**: ±2mV/°C correction
- **Aging Effect**: Cycle count impact
- **SOC Dynamics**: `dSOC/dt = -P/(η·V·Q)`

#### 2. Power Consumption Model
- **Screen**: `P = exp(-3.41) × B^0.92 + 0.01 × F + 0.18` (W)
- **CPU**: Dynamic power + static leakage
- **Network**: Discrete table for WiFi/4G/5G across 6 scenarios
- **GPS**: RF (80 mW) + baseband (50 mW)
- **Background Apps**: Nash equilibrium resource allocation
- **Idle**: 71 mW baseline

#### 3. Game Theory Model
- **User Utility**: `U = w_perf × S - w_anxiety × C`
- **Satisfaction Function**: Weighted sum of brightness, CPU, network, refresh rate, GPS
- **Battery Anxiety**: `C = exp(-γ × SOC)`
- **User Types**: Heavy (w_perf=0.75), Normal (0.50), Light (0.25)
- **Stackelberg Game**: OS as leader, user as follower
- **Nash Equilibrium**: Background apps resource competition

### Interactive Controls

- **Scenario Selection**: 6 predefined + custom scenarios
- **User Type**: Heavy, Normal, Light users
- **Basic Parameters**: Brightness, CPU load, refresh rate, background apps
- **Advanced Parameters**: Network mode, GPS, signal strength
- **Environment**: Temperature (15-35°C)
- **Animation**: Play, pause, reset, speed control (1x-100x)
- **Game Theory Toggle**: Compare static vs dynamic modes

### Visualizations

1. **SOC Chart**: Battery depletion over time
2. **Power Breakdown**: Component-wise power consumption
3. **Utility Function**: Satisfaction, anxiety, and total utility
4. **Game Theory Panel**: OS strategy, user response, Nash equilibrium
5. **Comparison**: Static vs dynamic mode battery life

## 🎮 Usage

### Basic Workflow

1. **Select a Scenario**: Choose from dropdown (e.g., "Video Playback")
2. **Choose User Type**: Heavy, Normal, or Light user
3. **Enable Game Theory** (Optional): Toggle switch in header
4. **Adjust Parameters**: Use sliders to customize settings
5. **Run Simulation**: Click "Play" button
6. **Observe Results**: Watch real-time charts and metrics

### Advanced Features

#### Custom Scenarios
1. Adjust all parameters to desired values
2. Enter a scenario name
3. Click "Save Scenario"
4. Scenario appears in dropdown menu

#### Speed Control
- **1x**: Real-time (1 second = 0.1 hours)
- **10x**: Recommended for quick preview
- **100x**: Fast-forward to see final results

#### Game Theory Comparison
- Enable game theory toggle
- Run simulation
- View "Comparison Analysis" panel for static vs dynamic results

## 📁 Project Structure

```
battery-demo/
├── index.html              # Main page (English)
├── index_zh.html           # Chinese version
├── css/
│   └── style.css          # Tech cold theme styling
├── js/
│   ├── battery-model.js   # Electrochemical model
│   ├── power-model.js     # Power decomposition
│   ├── game-theory.js     # Game theory algorithms
│   ├── simulator.js       # Simulation engine
│   ├── visualizer.js      # Chart.js visualization
│   ├── ui-controller.js   # UI event handlers
│   ├── i18n.js            # Internationalization
│   └── main.js            # Application entry point
└── README.md              # This file
```

## 🔬 Model Parameters

### Battery Specifications
- **Nominal Capacity**: 4000 mAh
- **Voltage Range**: 3.0-4.2 V
- **Peukert Exponent**: 1.068
- **Aging Coefficients**: k_age = 0.294, r_age = 1.17

### Power Consumption (Typical Values)
- **Idle**: 71 mW
- **Screen (60% brightness, 60Hz)**: ~500 mW
- **CPU (50% load)**: ~800 mW
- **WiFi (video)**: 145 mW
- **4G (video)**: 384 mW
- **5G (video)**: 700 mW
- **GPS**: 130 mW
- **Background App**: 150 mW each

### User Type Parameters

| Type   | Performance Weight | Anxiety Weight | γ    |
|--------|-------------------|----------------|------|
| Heavy  | 0.75              | 0.25           | 0.03 |
| Normal | 0.50              | 0.50           | 0.05 |
| Light  | 0.25              | 0.75           | 0.08 |

## 🧪 Validation

The model has been validated against:
- ✅ Voltage range: 3.0-4.2V maintained
- ✅ Power consumption: All positive values
- ✅ SOC dynamics: Monotonically decreasing
- ✅ Nash equilibrium: Convergence verified
- ✅ Game theory: Dynamic adjustment effective

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

## 📝 Citation

If you use this model in your research, please cite:

```bibtex
@misc{battery_demo_2026,
  title={Smartphone Battery Life Model - Interactive Demo},
  author={Your Name},
  year={2026},
  howpublished={\url{https://github.com/your-username/battery-demo}},
  note={MCM 2026 Problem A}
}
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Chart.js**: Data visualization library
- **MCM 2026**: Problem A inspiration
- **Research Papers**: Battery modeling and game theory references

## 📧 Contact

For questions or feedback:
- **GitHub Issues**: [Create an issue](https://github.com/your-username/battery-demo/issues)
- **Email**: your.email@example.com

---

**Note**: This is an academic project for MCM 2026 Problem A. The model is simplified for educational purposes and may not reflect all real-world complexities.
