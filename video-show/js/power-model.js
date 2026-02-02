/**
 * Power Model - Power Consumption Decomposition
 * Calculates power consumption for screen, CPU, network, GPS, and background apps
 */

class PowerModel {
    constructor() {
        // Network power table (mW)
        // Scenarios: idle, instagram, video, gaming, video_call, navigation
        this.networkPowerTable = {
            'WiFi': [83, 199, 145, 145, 539, 250],
            '4G': [219, 526, 384, 384, 1426, 600],
            '5G': [400, 960, 700, 700, 2600, 1100]
        };
        
        this.networkScenarios = ['idle', 'instagram', 'video', 'gaming', 'video_call', 'navigation'];
        
        // GPS parameters
        this.P_RF = 80; // mW
        this.P_baseband = 50; // mW
        
        // Idle power
        this.P_idle = 71; // mW
        
        // Background apps
        this.k_app = 150; // mW per app
    }
    
    /**
     * Screen power (modified model)
     * B: Brightness (0-100%)
     * F: Refresh rate (Hz)
     * Returns: Power (mW)
     */
    screenPower(B, F) {
        const P_W = Math.exp(-3.41) * Math.pow(B, 0.92) + 0.01 * F + 0.18;
        return P_W * 1000; // Convert to mW
    }
    
    /**
     * CPU power
     * L: Load (0-100%)
     * f_max: Maximum frequency (GHz)
     * T: Temperature (°C)
     * Returns: Power (mW)
     */
    cpuPower(L, f_max = 2.8, T = 25) {
        // Dynamic power
        const C_load = 1000e-12; // F
        const V_dd = 0.7 + 0.0003 * f_max;
        const f_actual = (L / 100) * f_max * 1e9; // Hz
        
        const P_dynamic = 0.5 * C_load * Math.pow(V_dd, 2) * f_actual;
        
        // Static power
        const I_0 = 50e-3; // A
        const T_0 = 30;
        const T_ref = 25;
        const I_leakage = I_0 * Math.exp((T - T_ref) / T_0);
        const P_static = V_dd * I_leakage;
        
        return (P_dynamic + P_static) * 1000 * 4.8; // Convert to mW
    }
    
    /**
     * Network power (discrete model)
     * mode: 'WiFi', '4G', '5G'
     * scenario: 'idle', 'instagram', 'video', 'gaming', 'video_call', 'navigation'
     * signal_strength: 0-100%
     * Returns: Power (mW)
     */
    networkPower(mode, scenario, signal_strength = 100) {
        const scenario_idx = this.networkScenarios.indexOf(scenario);
        const P_base = this.networkPowerTable[mode][scenario_idx];
        
        // Signal strength correction
        const k_signal = 0.62;
        const P = P_base * (1 + k_signal * (1 - signal_strength / 100));
        
        return P;
    }
    
    /**
     * GPS power
     * enabled: true/false
     * mode: 'cold_start', 'warm_start', 'hot_start'
     * signal_strength: 0-100%
     * Returns: Power (mW)
     */
    gpsPower(enabled, mode = 'hot_start', signal_strength = 100) {
        if (!enabled) {
            return 0;
        }
        
        const k_mode = {
            'cold_start': 2.0,
            'warm_start': 1.5,
            'hot_start': 1.0
        };
        const k_signal = 1.0 + 0.62 * (1 - signal_strength / 100);
        
        const P = (this.P_RF + this.P_baseband) * k_mode[mode] * k_signal;
        
        return P;
    }
    
    /**
     * Background apps power
     * N_apps: Number of apps
     * nash_resources: Nash equilibrium resource allocation
     * Returns: Power (mW)
     */
    backgroundPower(N_apps, nash_resources = null) {
        if (nash_resources === null) {
            // Simplified: average resource allocation
            nash_resources = Array(N_apps).fill(1.0);
        }
        
        return nash_resources.reduce((sum, r) => sum + this.k_app * r, 0);
    }
    
    /**
     * Total power
     * Returns: [total_power, breakdown]
     */
    totalPower(params) {
        const {
            brightness,
            cpu_load,
            network_mode,
            network_scenario,
            refresh_rate,
            gps_enabled,
            n_apps,
            signal_strength = 100,
            temp = 25,
            nash_resources = null
        } = params;
        
        const P_screen = this.screenPower(brightness, refresh_rate);
        const P_cpu = this.cpuPower(cpu_load, 2.8, temp);
        const P_net = this.networkPower(network_mode, network_scenario, signal_strength);
        const P_gps = this.gpsPower(gps_enabled);
        const P_bg = this.backgroundPower(n_apps, nash_resources);
        const P_idle = this.P_idle;
        
        const P_total = P_screen + P_cpu + P_net + P_gps + P_bg + P_idle;
        
        return {
            total: P_total,
            breakdown: {
                screen: P_screen,
                cpu: P_cpu,
                network: P_net,
                gps: P_gps,
                background: P_bg,
                idle: P_idle
            }
        };
    }
}
