/**
 * Game Theory Model
 * Implements utility function, user best response, Nash equilibrium, and Stackelberg equilibrium
 */

class GameTheoryModel {
    constructor() {
        // Satisfaction weights
        this.weights = {
            brightness: 0.19,
            cpu: 0.24,
            network: 0.29,
            refresh: 0.22,
            gps: 0.16
        };
        
        // User type parameters
        this.userTypes = {
            heavy: { w_perf: 0.75, w_anxiety: 0.25, gamma: 0.03 },
            normal: { w_perf: 0.50, w_anxiety: 0.50, gamma: 0.05 },
            light: { w_perf: 0.25, w_anxiety: 0.75, gamma: 0.08 }
        };
    }
    
    /**
     * Brightness satisfaction
     */
    satisfactionBrightness(B, alpha = 0.03) {
        return 1 - Math.exp(-alpha * B);
    }
    
    /**
     * CPU satisfaction
     */
    satisfactionCPU(L) {
        return L / 100;
    }
    
    /**
     * Refresh rate satisfaction
     */
    satisfactionRefresh(f, beta = 0.02) {
        if (f < 60) {
            return 0;
        }
        return 1 - Math.exp(-beta * (f - 60));
    }
    
    /**
     * Network satisfaction
     */
    satisfactionNetwork(mode) {
        const network_sat = { 'WiFi': 0.6, '4G': 0.8, '5G': 1.0 };
        return network_sat[mode];
    }
    
    /**
     * GPS satisfaction
     */
    satisfactionGPS(enabled) {
        return enabled ? 0.2 : 0;
    }
    
    /**
     * Total satisfaction
     */
    totalSatisfaction(brightness, cpu_load, network_mode, refresh_rate, gps_enabled) {
        const S_b = this.satisfactionBrightness(brightness);
        const S_c = this.satisfactionCPU(cpu_load);
        const S_n = this.satisfactionNetwork(network_mode);
        const S_r = this.satisfactionRefresh(refresh_rate);
        const S_g = this.satisfactionGPS(gps_enabled);
        
        const S_total = (
            this.weights.brightness * S_b +
            this.weights.cpu * S_c +
            this.weights.network * S_n +
            this.weights.refresh * S_r +
            this.weights.gps * S_g
        );
        
        return S_total;
    }
    
    /**
     * Battery anxiety cost
     */
    anxietyCost(SOC, gamma) {
        return Math.exp(-gamma * SOC);
    }
    
    /**
     * User utility function
     */
    utility(brightness, cpu_load, network_mode, refresh_rate, gps_enabled, SOC, user_type = 'normal') {
        const params = this.userTypes[user_type];
        
        const S_total = this.totalSatisfaction(brightness, cpu_load, network_mode, refresh_rate, gps_enabled);
        const C_anxiety = this.anxietyCost(SOC, params.gamma);
        
        const U = params.w_perf * S_total - params.w_anxiety * C_anxiety;
        
        return {
            utility: U,
            satisfaction: S_total,
            anxiety: C_anxiety
        };
    }
    
    /**
     * User best response
     * Given OS strategy, user chooses optimal strategy to maximize utility
     */
    userBestResponse(os_strategy, SOC, user_type = 'normal', scenario_params = {}) {
        const params = this.userTypes[user_type];
        
        // Base needs (user's ideal usage level, prioritize scenario parameters)
        const base_brightness = scenario_params.brightness || 50;
        const base_cpu = scenario_params.cpu_load || 30;
        const base_refresh = scenario_params.refresh_rate || 60;
        
        let brightness, cpu_load, refresh_rate;
        
        // Adjust based on SOC (battery anxiety effect)
        if (SOC < 20) {
            // Low battery: significantly reduce usage
            brightness = Math.min(base_brightness * 0.5, os_strategy.brightLimit);
            cpu_load = Math.min(base_cpu * 0.5, os_strategy.freqLimit);
            refresh_rate = Math.min(60, os_strategy.refreshRateLimit);
        } else if (SOC < 50) {
            // Medium battery: moderately reduce
            brightness = Math.min(base_brightness * 0.8, os_strategy.brightLimit);
            cpu_load = Math.min(base_cpu * 0.8, os_strategy.freqLimit);
            refresh_rate = Math.min(60, os_strategy.refreshRateLimit);
        } else {
            // High battery: normal usage, but subject to OS limits
            brightness = Math.min(base_brightness, os_strategy.brightLimit);
            cpu_load = Math.min(base_cpu, os_strategy.freqLimit);
            refresh_rate = Math.min(scenario_params.refresh_rate || base_refresh, os_strategy.refreshRateLimit);
        }
        
        const user_strategy = {
            brightness: brightness,
            cpu_load: cpu_load,
            refresh_rate: refresh_rate
        };
        
        // Calculate utility
        const utility_val = this.utility(
            brightness,
            cpu_load,
            scenario_params.network_mode || 'WiFi',
            refresh_rate,
            scenario_params.gps_enabled || false,
            SOC,
            user_type
        );
        
        return {
            strategy: user_strategy,
            utility: utility_val
        };
    }
    
    /**
     * Nash equilibrium - Background app resource allocation
     * Each app i's utility function: U_i(r_i, r_{-i}) = log(r_i) - k_app * r_i
     * Optimal response: r_i*(r_{-i}) = argmax U_i(r_i, r_{-i})
     * Returns: equilibrium resource allocation [r_1, r_2, ..., r_N]
     */
    nashEquilibriumResources(N_apps, total_resources = 10.0, max_iter = 100, tol = 1e-4) {
        // Initialize: average allocation
        let resources = Array(N_apps).fill(total_resources / N_apps);
        
        let converged = false;
        for (let iteration = 0; iteration < max_iter; iteration++) {
            const old_resources = [...resources];
            
            // Each app calculates optimal response
            for (let i = 0; i < N_apps; i++) {
                // Sum of other apps' resources
                const others_sum = resources.reduce((sum, r, idx) => idx !== i ? sum + r : sum, 0);
                
                // Optimal response (simplified: assume logarithmic utility)
                // For U_i = log(r_i) - k * r_i, optimal r_i = 1/k
                // But we need to consider resource constraints
                const k_app = 0.1; // Cost coefficient
                resources[i] = Math.min(1.0 / k_app, total_resources - others_sum);
                resources[i] = Math.max(0.1, resources[i]); // Minimum resource
            }
            
            // Normalize to ensure total resources constraint
            const sum = resources.reduce((a, b) => a + b, 0);
            if (sum > 0) {
                resources = resources.map(r => r * total_resources / sum);
            }
            
            // Apply per-app limits after normalization
            resources = resources.map(r => Math.max(0.1, Math.min(r, 2.0)));
            
            // Check convergence
            const diff = resources.reduce((sum, r, i) => sum + Math.abs(r - old_resources[i]), 0);
            if (diff < tol) {
                converged = true;
                break;
            }
        }
        
        return { resources, converged };
    }
    
    /**
     * Stackelberg equilibrium
     * Stage 1: OS as leader sets strategy
     * Stage 2: User as follower chooses optimal response
     * Returns: (os_strategy, user_strategy, outcomes)
     */
    stackelbergEquilibrium(initial_SOC, user_type = 'normal', os_objectives = ['battery_life', 'user_satisfaction']) {
        // OS strategy space
        const os_strategies = [];
        for (const bright_limit of [50, 70, 90, 100]) {
            for (const freq_limit of [50, 70, 90, 100]) {
                for (const refresh_limit of [60, 90, 120]) {
                    os_strategies.push({
                        brightLimit: bright_limit,
                        freqLimit: freq_limit,
                        refreshRateLimit: refresh_limit
                    });
                }
            }
        }
        
        // Evaluate each OS strategy
        let best_os_strategy = null;
        let best_outcome = -Infinity;
        let best_user_strategy = null;
        
        for (const os_strat of os_strategies) {
            // User optimal response
            const response = this.userBestResponse(os_strat, initial_SOC, user_type);
            const user_strat = response.strategy;
            const user_utility = response.utility.utility;
            
            // OS objective function (simplified: balance battery life and user satisfaction)
            // This needs simulation to calculate battery life
            // Simplified: use user utility as proxy
            const os_objective = user_utility * 0.5 + (os_strat.brightLimit / 100) * 0.5;
            
            if (os_objective > best_outcome) {
                best_outcome = os_objective;
                best_os_strategy = os_strat;
                best_user_strategy = user_strat;
            }
        }
        
        return {
            os_strategy: best_os_strategy,
            user_strategy: best_user_strategy,
            outcome: best_outcome
        };
    }
}
