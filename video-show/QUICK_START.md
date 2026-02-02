# 🚀 Quick Start Guide

## For MCM Judges / Reviewers

This is an interactive demonstration of our smartphone battery life model for MCM 2026 Problem A.

**Live Demo**: [Will be available after deployment]

### What You Can Do

1. **Select Scenarios**: Choose from 6 predefined usage patterns (Idle, Social Media, Video, Gaming, Navigation, Video Call)
2. **Adjust Parameters**: Modify brightness, CPU load, refresh rate, network mode, etc.
3. **Enable Game Theory**: Toggle to see dynamic OS-User interaction via Stackelberg game
4. **Watch Simulation**: Real-time visualization of battery depletion, power breakdown, and utility functions
5. **Compare Modes**: See the difference between static and dynamic (game theory) approaches

### Key Features

- **Battery Model**: Simplified Shepherd voltage model + Peukert's law
- **Power Model**: Component-wise decomposition (screen, CPU, network, GPS, apps)
- **Game Theory**: Stackelberg game (OS vs User) + Nash equilibrium (background apps)
- **Visualization**: Interactive charts powered by Chart.js

### Quick Test

1. Open the demo URL
2. Select "Video Playback" scenario
3. Click "Play" button
4. Watch the battery drain in real-time
5. Toggle "Game Theory" to see dynamic adjustment

---

## For Deployment (Team Members)

### Option 1: GitHub Pages (Recommended)

**Time**: 15 minutes | **Cost**: FREE | **Difficulty**: Easy

1. Follow `DEPLOYMENT_GUIDE.md` (English) or `部署指南.md` (Chinese)
2. Upload all files to GitHub repository
3. Enable GitHub Pages in Settings
4. Get URL: `https://YOUR-USERNAME.github.io/REPO-NAME/`

### Option 2: Local Testing

**Time**: 1 minute | **Cost**: FREE | **Difficulty**: Very Easy

```bash
# Navigate to video-show folder
cd video-show

# Start local server (Python 3)
python -m http.server 8000

# Open browser
# Visit: http://localhost:8000
```

### Option 3: Netlify (Alternative)

**Time**: 5 minutes | **Cost**: FREE | **Difficulty**: Very Easy

1. Go to https://www.netlify.com
2. Sign up with GitHub
3. Drag and drop `video-show` folder
4. Get URL: `https://RANDOM-NAME.netlify.app`

---

## File Structure

```
video-show/
├── index.html              # Main page (English)
├── index_zh.html           # Chinese version
├── README.md               # English documentation
├── README_ZH.md            # Chinese documentation
├── DEPLOYMENT_GUIDE.md     # Deployment instructions (EN)
├── 部署指南.md              # Deployment instructions (ZH)
├── CHECKLIST.md            # Pre-deployment checklist
├── QUICK_START.md          # This file
├── css/
│   └── style.css          # Styling (tech cold theme)
└── js/
    ├── battery-model.js   # Battery electrochemical model
    ├── power-model.js     # Power consumption model
    ├── game-theory.js     # Game theory algorithms (FIXED)
    ├── simulator.js       # Simulation engine (FIXED)
    ├── visualizer.js      # Chart.js visualization
    ├── ui-controller.js   # UI event handlers
    ├── i18n.js            # Internationalization
    └── main.js            # Application entry point
```

**Total Size**: ~168 KB (very small, fast to upload)

---

## What's Been Fixed

✅ **Nash Equilibrium Bug**: Resource allocation now properly normalized
✅ **SOC Validation**: Added checks to prevent negative SOC
✅ **English Interface**: Full English translation for MCM judges
✅ **Chart Labels**: All visualizations in English
✅ **Error Messages**: User-friendly English error messages

---

## For MCM Paper

### How to Reference

```latex
\section{Interactive Demonstration}

We have developed an interactive web-based demonstration of our model, 
accessible at \url{https://YOUR-USERNAME.github.io/REPO-NAME/}. 
The demonstration allows users to:

\begin{itemize}
    \item Select different usage scenarios
    \item Adjust parameters in real-time
    \item Compare static vs. dynamic (game theory) modes
    \item Visualize battery depletion and power breakdown
\end{itemize}

The source code is available at \url{https://github.com/YOUR-USERNAME/REPO-NAME} 
for verification and reproducibility.
```

### Screenshot Suggestions

Include these screenshots in your paper:
1. Main interface showing all three panels
2. SOC depletion chart for different scenarios
3. Power breakdown comparison
4. Game theory dynamics panel
5. Utility function evolution

---

## Need Help?

- **Deployment Issues**: See `DEPLOYMENT_GUIDE.md` or `部署指南.md`
- **Technical Issues**: Check browser console (F12) for errors
- **Feature Questions**: See `README.md` for detailed documentation

---

**Ready to Deploy?** Follow the checklist in `CHECKLIST.md`!
