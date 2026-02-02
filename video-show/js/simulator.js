/**
 * Battery Simulator
 * Main simulation engine that integrates battery model, power model, and game theory
 */

class BatterySimulator {
    constructor() {
        this.battery = new BatteryModel();
        this.power = new PowerModel();
        this.game = new GameTheoryModel();
        
        // Predefined scenarios
        this.scenarios = {
            idle: {
                brightness: 0,
                cpu_load: 10,
                network_mode: 'WiFi',
                network_scenario: 'idle',
                refresh_rate: 60,
                gps_enabled: false,
                n_apps: 3
            },
            instagram: {
                brightness: 50,
                cpu_load: 30,
                network_mode: 'WiFi',
                network_scenario: 'instagram',
                refresh_rate: 60,
                gps_enabled: false,
                n_apps: 5
            },
            video: {
                brightness: 60,
                cpu_load: 50,
                network_mode: 'WiFi',
                network_scenario: 'video',
                refresh_rate: 60,
                gps_enabled: false,
                n_apps: 3
            },
            gaming: {
                brightness: 100,
                cpu_load: 100,
                network_mode: '4G',
                network_scenario: 'gaming',
                refresh_rate: 120,
                gps_enabled: false,
                n_apps: 5
            },
            navigation: {
                brightness: 80,
                cpu_load: 40,
                network_mode: '4G',
                network_scenario: 'navigation',
                refresh_rate: 60,
                gps_enabled: true,
                n_apps: 3
            },
            video_call: {
                brightness: 70,
                cpu_load: 65,
                network_mode: 'WiFi',
                network_scenario: 'video_call',
                refresh_rate: 60,
                gps_enabled: false,
                n_apps: 2
            }
        };
    }
    
    /**
     * Predict battery life (static model)
     * Simple calculation without game theory dynamics
     */
    predictBatteryLife(scenario_params, temp = 25, cycles = 0) {
        const power_result = this.power.totalPower({
            ...scenario_params,
            temp: temp
        });
        
        const P_total = power_result.total;
        
        // Average voltage
        const V_avg = 3.7;
        
        // Average current
        const I_avg = (P_total / 1000) / V_avg;
        
        // Effective capacity
        const C_eff = this.battery.effectiveCapacity(I_avg, temp, cycles);
        
        // Battery life in hours
        const battery_life = C_eff / (I_avg * 1000); // Convert mA to A
        
        return battery_life;
    }
    
    /**
     * Simulate scenario - Supports game theory dynamic adjustment
     */
    simulateScenario(scenario_params, options = {}) {
        const {
            duration_hours = 20,
            dt = 0.1,
            initial_SOC = 100,
            temp = 25,
            cycles = 0,
            use_game_theory = false,
            user_type = 'normal'
        } = options;
        
        const time = [];
        const soc = [];
        const power_total = [];
        const power_breakdown = [];
        const voltage_series = [];
        const utility_series = [];
        const os_strategy_series = [];
        const user_strategy_series = [];
        
        let current_SOC = initial_SOC;
        let current_time = 0;
        
        while (current_time < duration_hours && current_SOC > 0) {
            // Validate SOC
            if (isNaN(current_SOC) || current_SOC < 0) {
                console.error('Invalid SOC detected:', current_SOC, 'at time:', current_time);
                current_SOC = Math.max(0, current_SOC);
                break;
            }
            
            let current_params = { ...scenario_params };
            let nash_resources = null;
            let os_strategy = null;
            let user_strategy = null;
            
            // If game theory enabled, dynamically adjust strategy based on current SOC
            if (use_game_theory) {
                // Calculate Nash equilibrium resource allocation
                const n_apps = scenario_params.n_apps || 5;
                const nash_result = this.game.nashEquilibriumResources(n_apps);
                nash_resources = nash_result.resources;
                
                // OS strategy based on current SOC
                os_strategy = {
                    brightLimit: 100,
                    freqLimit: 100,
                    refreshRateLimit: 120
                };
                
                // If battery low, OS limits resources
                if (current_SOC < 20) {
                    os_strategy.brightLimit = 50;
                    os_strategy.freqLimit = 50;
                    os_strategy.refreshRateLimit = 60;
                } else if (current_SOC < 50) {
                    os_strategy.brightLimit = 70;
                    os_strategy.freqLimit = 70;
                    os_strategy.refreshRateLimit = 90;
                }
                
                // User optimal response
                const response = this.game.userBestResponse(
                    os_strategy,
                    current_SOC,
                    user_type,
                    scenario_params
                );
                user_strategy = response.strategy;
                
                // Update current parameters
                current_params.brightness = Math.min(
                    user_strategy.brightness,
                    scenario_params.brightness || 50
                );
                current_params.cpu_load = Math.min(
                    user_strategy.cpu_load,
                    scenario_params.cpu_load || 30
                );
                current_params.refresh_rate = Math.min(
                    user_strategy.refresh_rate,
                    scenario_params.refresh_rate || 60
                );
            }
            
            // Calculate total power (using Nash equilibrium resource allocation)
            const power_result = this.power.totalPower({
                ...current_params,
                temp: temp,
                nash_resources: nash_resources
            });
            
            const P_total = power_result.total;
            const P_components = power_result.breakdown;
            
            // Calculate SOC change
            const dSOC_dt = this.battery.socDerivative(current_SOC, P_total, temp, cycles);
            current_SOC += dSOC_dt * dt;
            current_SOC = Math.max(0, current_SOC);
            
            // Calculate voltage
            const V = this.battery.voltage(current_SOC, temp);
            
            // Calculate utility
            const utility_result = this.game.utility(
                current_params.brightness,
                current_params.cpu_load,
                current_params.network_mode,
                current_params.refresh_rate,
                current_params.gps_enabled,
                current_SOC,
                user_type
            );
            
            // Store data
            time.push(current_time);
            soc.push(current_SOC);
            power_total.push(P_total);
            power_breakdown.push(P_components);
            voltage_series.push(V);
            utility_series.push(utility_result);
            
            if (use_game_theory) {
                os_strategy_series.push(os_strategy);
                user_strategy_series.push(user_strategy);
            }
            
            current_time += dt;
        }
        
        return {
            time,
            soc,
            power_total,
            power_breakdown,
            voltage_series,
            utility_series,
            os_strategy_series,
            user_strategy_series,
            final_time: current_time,
            final_soc: current_SOC
        };
    }
    
    /**
     * Get scenario by name
     */
    getScenario(name) {
        return this.scenarios[name] || this.scenarios.video;
    }
}
