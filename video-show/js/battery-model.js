/**
 * Battery Model - Electrochemical Model
 * Implements voltage model, Peukert's law, temperature effects, and aging
 */

class BatteryModel {
    constructor() {
        // Basic parameters
        this.Q_nominal = 4000; // mAh
        this.k_B = 8.617e-5; // eV/K (Boltzmann constant)
        
        // Voltage model parameters (15 parameters)
        this.voltageParams = {
            x1: 2.754204,
            x2: 9.606889,
            x3: -0.00013,
            x4: -41.3436,
            x5: 0.01142,
            x6: 4.78e-6,
            x7: 82.43392,
            x8: 0.000127,
            x9: -0.00016,
            x10: -0.03459,
            x11: -74.611,
            x12: 0.033407,
            x13: 0.000409,
            x14: 25.36363,
            x15: -0.01058
        };
        
        // Aging parameters
        this.k_age = 0.294;
        this.r_age = 1.17;
    }
    
    /**
     * Simplified Shepherd voltage model
     * V(SOC) = V_min + (V_max - V_min) * (SOC/100)^0.8  for SOC > 20%
     * V(SOC) = V_min + (V_nom - V_min) * (SOC/20)^2     for SOC <= 20%
     * Temperature correction: 2mV/°C
     */
    voltage(SOC, T = 25) {
        const s = SOC / 100; // Normalize to 0-1
        
        // Typical Li-ion battery characteristics
        const V_min = 3.0;
        const V_max = 4.2;
        const V_nom = 3.7;
        
        let V;
        if (s > 0.2) {
            // Normal discharge region: approximately linear
            V = V_min + (V_max - V_min) * Math.pow(s, 0.8);
        } else {
            // Low battery region: rapid decline
            V = V_min + (V_nom - V_min) * Math.pow(s / 0.2, 2);
        }
        
        // Temperature correction (small magnitude)
        const dT = T - 25;
        V = V + 0.002 * dT; // 2mV per degree temperature coefficient
        
        return V;
    }
    
    /**
     * Peukert's Law: Rate effect
     * I_actual: Actual current (A)
     * I_nominal: Nominal current (A)
     * k: Peukert exponent
     */
    efficiencyRate(I_actual, I_nominal = 4.0, k = 1.068) {
        return Math.pow(I_nominal / I_actual, k - 1);
    }
    
    /**
     * Temperature effect - Simplified linear model
     */
    efficiencyTemp(T) {
        const T_ref = 25; // Reference temperature
        
        let f_temp;
        if (T < T_ref) {
            // Low temperature: ~0.8% capacity loss per degree
            const alpha = 0.008;
            f_temp = 1.0 - alpha * (T_ref - T);
            f_temp = Math.max(f_temp, 0.5); // Minimum 50%
        } else {
            // High temperature: ~0.5% capacity gain per degree
            const beta = 0.005;
            f_temp = 1.0 + beta * (T - T_ref);
            f_temp = Math.min(f_temp, 1.15); // Maximum 115%
        }
        
        return f_temp;
    }
    
    /**
     * Aging effect
     * N: Cycle count
     */
    efficiencyAge(N) {
        return (this.Q_nominal - this.k_age * Math.pow(N, this.r_age)) / this.Q_nominal;
    }
    
    /**
     * Effective capacity
     */
    effectiveCapacity(I_actual, T, N) {
        const eta = this.efficiencyRate(I_actual) * 
                    this.efficiencyTemp(T) * 
                    this.efficiencyAge(N);
        
        return this.Q_nominal * eta;
    }
    
    /**
     * SOC derivative
     * dSOC/dt = -P_total / (η * V * Q_nominal)
     */
    socDerivative(SOC, P_total, T, N) {
        const V = this.voltage(SOC, T);
        const I_actual = (P_total / 1000) / V; // Convert mW to W, then to A
        const C_eff = this.effectiveCapacity(I_actual, T, N);
        
        // dSOC/dt in %/hour
        const dSOC_dt = -P_total / (V * C_eff) * 100;
        
        return dSOC_dt;
    }
}
