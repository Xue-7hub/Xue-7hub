/**
 * Main Application
 * Initializes and coordinates all components
 */

class BatteryDemoApp {
    constructor() {
        this.simulator = new BatterySimulator();
        this.visualizer = new Visualizer();
        this.uiController = new UIController(this.simulator, this.visualizer);
        
        this.animationState = {
            isPlaying: false,
            isPaused: false,
            currentIndex: 0,
            simulationData: null,
            staticSimulationData: null,
            dynamicSimulationData: null,
            animationFrameId: null,
            lastUpdateTime: 0
        };
        
        this.initAnimationControls();
    }
    
    initAnimationControls() {
        document.getElementById('playBtn').addEventListener('click', () => {
            this.play();
        });
        
        document.getElementById('pauseBtn').addEventListener('click', () => {
            this.pause();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.reset();
        });
    }
    
    async play() {
        if (this.animationState.isPlaying) {
            return;
        }
        
        // Disable play button, enable pause button
        document.getElementById('playBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        
        // If starting fresh, run simulations
        if (!this.animationState.simulationData || this.animationState.currentIndex === 0) {
            await this.runSimulations();
        }
        
        this.animationState.isPlaying = true;
        this.animationState.isPaused = false;
        this.animationState.lastUpdateTime = Date.now();
        
        this.animate();
    }
    
    pause() {
        this.animationState.isPlaying = false;
        this.animationState.isPaused = true;
        
        if (this.animationState.animationFrameId) {
            cancelAnimationFrame(this.animationState.animationFrameId);
        }
        
        // Enable play button, disable pause button
        document.getElementById('playBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
    }
    
    reset() {
        this.pause();
        
        this.animationState.currentIndex = 0;
        this.animationState.simulationData = null;
        this.animationState.staticSimulationData = null;
        this.animationState.dynamicSimulationData = null;
        
        this.visualizer.clearCharts();
        
        // Reset displays
        document.getElementById('currentSOC').textContent = '100%';
        document.getElementById('elapsedTime').textContent = '0.0h';
        document.getElementById('estimatedLife').textContent = '--';
        document.getElementById('totalPower').textContent = '0 mW';
        document.getElementById('satisfaction').textContent = '0.00';
        document.getElementById('anxiety').textContent = '0.00';
        document.getElementById('utility').textContent = '0.00';
        document.getElementById('progressFill').style.width = '0%';
        
        // Enable play button
        document.getElementById('playBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
    }
    
    async runSimulations() {
        const params = this.uiController.getCurrentParams();
        const options = this.uiController.getSimulationOptions();
        
        console.log('Running simulations with params:', params);
        console.log('Options:', options);
        
        // Run static simulation (no game theory)
        console.log('Running static simulation...');
        this.animationState.staticSimulationData = this.simulator.simulateScenario(params, {
            ...options,
            use_game_theory: false,
            dt: 0.1
        });
        
        // Run dynamic simulation (with game theory if enabled)
        if (options.use_game_theory) {
            console.log('Running dynamic simulation...');
            this.animationState.dynamicSimulationData = this.simulator.simulateScenario(params, {
                ...options,
                use_game_theory: true,
                dt: 0.1
            });
            
            // Use dynamic simulation for animation
            this.animationState.simulationData = this.animationState.dynamicSimulationData;
            
            // Update comparison
            this.uiController.updateComparison(
                this.animationState.staticSimulationData.final_time,
                this.animationState.dynamicSimulationData.final_time
            );
        } else {
            // Use static simulation for animation
            this.animationState.simulationData = this.animationState.staticSimulationData;
            
            // Update comparison (both same)
            this.uiController.updateComparison(
                this.animationState.staticSimulationData.final_time,
                this.animationState.staticSimulationData.final_time
            );
        }
        
        console.log('Simulations complete. Data points:', this.animationState.simulationData.time.length);
    }
    
    animate() {
        if (!this.animationState.isPlaying) {
            return;
        }
        
        const now = Date.now();
        const deltaTime = now - this.animationState.lastUpdateTime;
        
        // Speed control: higher speed = more frames skipped
        const speed = parseFloat(document.getElementById('speedSelect').value);
        const frameSkip = Math.max(1, Math.floor(speed / 2));
        
        // Update every ~50ms for smooth animation
        if (deltaTime >= 50) {
            this.animationState.lastUpdateTime = now;
            
            const data = this.animationState.simulationData;
            const currentIndex = this.animationState.currentIndex;
            
            if (currentIndex >= data.time.length - 1) {
                // Animation complete
                this.pause();
                return;
            }
            
            // Update charts with data up to current index
            const timeSlice = data.time.slice(0, currentIndex + 1);
            const socSlice = data.soc.slice(0, currentIndex + 1);
            const utilitySlice = data.utility_series.slice(0, currentIndex + 1);
            
            this.visualizer.updateSOCChart(timeSlice, socSlice);
            this.visualizer.updatePowerChart(data.power_breakdown[currentIndex]);
            this.visualizer.updateUtilityChart(timeSlice, utilitySlice);
            
            // Update UI displays
            this.uiController.updateDisplay(data, currentIndex);
            
            // Advance index
            this.animationState.currentIndex += frameSkip;
        }
        
        // Continue animation
        this.animationState.animationFrameId = requestAnimationFrame(() => this.animate());
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing Battery Demo App...');
    
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.error('Chart.js not loaded!');
        alert('Error: Chart.js not loaded. Please check your network connection.');
        return;
    }
    
    // Initialize app
    window.app = new BatteryDemoApp();
    console.log('Battery Demo App initialized successfully!');
    
    // Set initial user type info
    window.app.uiController.updateUserTypeInfo('normal');
});
