/**
 * UI Controller
 * Handles all user interactions and parameter updates
 */

class UIController {
    constructor(simulator, visualizer) {
        this.simulator = simulator;
        this.visualizer = visualizer;
        this.currentParams = {};
        this.customScenarios = {};
        
        this.initEventListeners();
        this.loadScenario('video'); // Default scenario
    }
    
    initEventListeners() {
        // Scenario selection
        document.getElementById('scenarioSelect').addEventListener('change', (e) => {
            this.loadScenario(e.target.value);
        });
        
        // User type selection
        document.getElementById('userTypeSelect').addEventListener('change', (e) => {
            this.updateUserTypeInfo(e.target.value);
        });
        
        // Sliders
        this.initSlider('brightnessSlider', 'brightnessValue', '%');
        this.initSlider('cpuLoadSlider', 'cpuLoadValue', '%');
        this.initSlider('refreshRateSlider', 'refreshRateValue', ' Hz');
        this.initSlider('nAppsSlider', 'nAppsValue', '');
        this.initSlider('signalStrengthSlider', 'signalStrengthValue', '%');
        this.initSlider('tempSlider', 'tempValue', '°C');
        
        // Network mode
        document.getElementById('networkModeSelect').addEventListener('change', (e) => {
            this.currentParams.network_mode = e.target.value;
        });
        
        // GPS toggle
        document.getElementById('gpsToggle').addEventListener('change', (e) => {
            this.currentParams.gps_enabled = e.target.checked;
        });
        
        // Game theory toggle
        document.getElementById('gameTheoryToggle').addEventListener('change', (e) => {
            this.updateGameTheoryMode(e.target.checked);
        });
        
        // Custom scenario
        document.getElementById('saveCustomScenario').addEventListener('click', () => {
            this.saveCustomScenario();
        });
        
        // Collapsible sections
        document.querySelectorAll('.collapsible-header').forEach(header => {
            header.addEventListener('click', () => {
                header.parentElement.classList.toggle('collapsed');
            });
        });
        
        // Power detail toggle
        document.getElementById('togglePowerDetail').addEventListener('click', () => {
            // Toggle between bar chart and detailed breakdown
            // Implementation can be extended
        });
    }
    
    initSlider(sliderId, valueId, suffix) {
        const slider = document.getElementById(sliderId);
        const valueDisplay = document.getElementById(valueId);
        
        slider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            valueDisplay.textContent = value + suffix;
            
            // Update current params
            const paramName = sliderId.replace('Slider', '').replace(/([A-Z])/g, '_$1').toLowerCase();
            this.currentParams[paramName] = value;
        });
    }
    
    loadScenario(scenarioName) {
        if (scenarioName === 'custom') {
            // Keep current params
            return;
        }
        
        const scenario = this.simulator.getScenario(scenarioName);
        this.currentParams = { ...scenario };
        
        // Update UI
        document.getElementById('brightnessSlider').value = scenario.brightness;
        document.getElementById('brightnessValue').textContent = scenario.brightness + '%';
        
        document.getElementById('cpuLoadSlider').value = scenario.cpu_load;
        document.getElementById('cpuLoadValue').textContent = scenario.cpu_load + '%';
        
        document.getElementById('refreshRateSlider').value = scenario.refresh_rate;
        document.getElementById('refreshRateValue').textContent = scenario.refresh_rate + ' Hz';
        
        document.getElementById('nAppsSlider').value = scenario.n_apps;
        document.getElementById('nAppsValue').textContent = scenario.n_apps;
        
        document.getElementById('networkModeSelect').value = scenario.network_mode;
        document.getElementById('gpsToggle').checked = scenario.gps_enabled;
    }
    
    updateUserTypeInfo(userType) {
        const params = this.simulator.game.userTypes[userType];
        document.getElementById('userPerfWeight').textContent = params.w_perf.toFixed(2);
        document.getElementById('userAnxietyWeight').textContent = params.w_anxiety.toFixed(2);
    }
    
    updateGameTheoryMode(enabled) {
        const modeText = document.getElementById('modeText');
        const statusIndicator = document.getElementById('gameTheoryStatus');
        const statusText = document.getElementById('gameTheoryStatusText');
        
        if (enabled) {
            modeText.textContent = 'Dynamic Mode';
            modeText.nextElementSibling.textContent = '(Game Theory Adjustment)';
            statusIndicator.classList.add('active');
            statusText.textContent = 'Enabled';
        } else {
            modeText.textContent = 'Static Mode';
            modeText.nextElementSibling.textContent = '(Fixed Parameters)';
            statusIndicator.classList.remove('active');
            statusText.textContent = 'Disabled';
        }
    }
    
    saveCustomScenario() {
        const name = document.getElementById('customScenarioName').value.trim();
        if (!name) {
            alert('Please enter a scenario name');
            return;
        }
        
        this.customScenarios[name] = { ...this.currentParams };
        
        // Add to scenario select
        const select = document.getElementById('scenarioSelect');
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
        select.value = name;
        
        alert(`场景 "${name}" 已保存`);
    }
    
    getCurrentParams() {
        return {
            ...this.currentParams,
            brightness: parseFloat(document.getElementById('brightnessSlider').value),
            cpu_load: parseFloat(document.getElementById('cpuLoadSlider').value),
            refresh_rate: parseFloat(document.getElementById('refreshRateSlider').value),
            n_apps: parseInt(document.getElementById('nAppsSlider').value),
            network_mode: document.getElementById('networkModeSelect').value,
            gps_enabled: document.getElementById('gpsToggle').checked,
            signal_strength: parseFloat(document.getElementById('signalStrengthSlider').value),
            temp: parseFloat(document.getElementById('tempSlider').value)
        };
    }
    
    getSimulationOptions() {
        return {
            use_game_theory: document.getElementById('gameTheoryToggle').checked,
            user_type: document.getElementById('userTypeSelect').value,
            temp: parseFloat(document.getElementById('tempSlider').value),
            speed: parseFloat(document.getElementById('speedSelect').value)
        };
    }
    
    updateDisplay(simulationData, currentIndex) {
        // Update SOC
        const currentSOC = simulationData.soc[currentIndex];
        document.getElementById('currentSOC').textContent = currentSOC.toFixed(1) + '%';
        document.getElementById('currentSOC').className = 'value ' + 
            (currentSOC < 20 ? 'text-warning' : currentSOC < 50 ? '' : 'text-success');
        
        // Update time
        const elapsedTime = simulationData.time[currentIndex];
        document.getElementById('elapsedTime').textContent = elapsedTime.toFixed(1) + 'h';
        
        // Update estimated life
        document.getElementById('estimatedLife').textContent = simulationData.final_time.toFixed(1) + 'h';
        
        // Update power
        const currentPower = simulationData.power_total[currentIndex];
        document.getElementById('totalPower').textContent = currentPower.toFixed(0) + ' mW';
        
        // Update utility
        const currentUtility = simulationData.utility_series[currentIndex];
        document.getElementById('satisfaction').textContent = currentUtility.satisfaction.toFixed(3);
        document.getElementById('anxiety').textContent = currentUtility.anxiety.toFixed(3);
        document.getElementById('utility').textContent = currentUtility.utility.toFixed(3);
        
        // Update game theory info
        if (simulationData.os_strategy_series.length > 0) {
            const osStrategy = simulationData.os_strategy_series[currentIndex];
            const userStrategy = simulationData.user_strategy_series[currentIndex];
            
            document.getElementById('osBrightLimit').textContent = osStrategy.brightLimit + '%';
            document.getElementById('osFreqLimit').textContent = osStrategy.freqLimit + '%';
            document.getElementById('osRefreshLimit').textContent = osStrategy.refreshRateLimit + ' Hz';
            
            document.getElementById('userBrightness').textContent = userStrategy.brightness.toFixed(0) + '%';
            document.getElementById('userCPU').textContent = userStrategy.cpu_load.toFixed(0) + '%';
            document.getElementById('userRefreshRate').textContent = userStrategy.refresh_rate.toFixed(0) + ' Hz';
        }
        
        // Update Nash equilibrium
        const nApps = this.getCurrentParams().n_apps;
        document.getElementById('nashApps').textContent = nApps;
        
        // Update progress bar
        const progress = (currentIndex / (simulationData.time.length - 1)) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }
    
    updateComparison(staticLife, dynamicLife) {
        document.getElementById('staticLifetime').textContent = staticLife.toFixed(2) + 'h';
        document.getElementById('dynamicLifetime').textContent = dynamicLife.toFixed(2) + 'h';
        
        const diff = dynamicLife - staticLife;
        const diffPercent = ((diff / staticLife) * 100).toFixed(1);
        document.getElementById('lifetimeDiff').textContent = 
            (diff >= 0 ? '+' : '') + diff.toFixed(2) + 'h (' + diffPercent + '%)';
    }
}
