/**
 * Visualizer - Chart.js based visualization
 * Manages all charts: SOC, Power, Utility
 */

class Visualizer {
    constructor() {
        this.charts = {};
        this.initCharts();
    }
    
    initCharts() {
        // SOC Chart
        const socCtx = document.getElementById('socChart').getContext('2d');
        this.charts.soc = new Chart(socCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'SOC (%)',
                    data: [],
                    borderColor: '#64ffda',
                    backgroundColor: 'rgba(100, 255, 218, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Time (hours)',
                            color: '#8892b0'
                        },
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'SOC (%)',
                            color: '#8892b0'
                        },
                        min: 0,
                        max: 100,
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    }
                }
            }
        });
        
        // Power Chart
        const powerCtx = document.getElementById('powerChart').getContext('2d');
        this.charts.power = new Chart(powerCtx, {
            type: 'bar',
            data: {
                labels: ['Screen', 'CPU', '网络', 'GPS', 'Background', 'Idle'],
                datasets: [{
                    label: 'Power (mW)',
                    data: [0, 0, 0, 0, 0, 0],
                    backgroundColor: [
                        '#64ffda',
                        '#5ccfe6',
                        '#7fdbca',
                        '#f07178',
                        '#ccd6f6',
                        '#8892b0'
                    ],
                    borderColor: '#233554',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Power (mW)',
                            color: '#8892b0'
                        },
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    }
                }
            }
        });
        
        // Utility Chart
        const utilityCtx = document.getElementById('utilityChart').getContext('2d');
        this.charts.utility = new Chart(utilityCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Satisfaction',
                        data: [],
                        borderColor: '#64ffda',
                        backgroundColor: 'rgba(100, 255, 218, 0.1)',
                        borderWidth: 2,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Anxiety Cost',
                        data: [],
                        borderColor: '#f07178',
                        backgroundColor: 'rgba(240, 113, 120, 0.1)',
                        borderWidth: 2,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Total Utility',
                        data: [],
                        borderColor: '#5ccfe6',
                        backgroundColor: 'rgba(92, 207, 230, 0.1)',
                        borderWidth: 2,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        labels: { color: '#8892b0' }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Time (hours)',
                            color: '#8892b0'
                        },
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Satisfaction/焦虑',
                            color: '#8892b0'
                        },
                        ticks: { color: '#8892b0' },
                        grid: { color: '#233554' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Total Utility',
                            color: '#8892b0'
                        },
                        ticks: { color: '#8892b0' },
                        grid: { display: false }
                    }
                }
            }
        });
    }
    
    updateSOCChart(time, soc) {
        this.charts.soc.data.labels = time.map(t => t.toFixed(1));
        this.charts.soc.data.datasets[0].data = soc;
        this.charts.soc.update('none'); // No animation for performance
    }
    
    updatePowerChart(breakdown) {
        this.charts.power.data.datasets[0].data = [
            breakdown.screen,
            breakdown.cpu,
            breakdown.network,
            breakdown.gps,
            breakdown.background,
            breakdown.idle
        ];
        this.charts.power.update('none');
    }
    
    updateUtilityChart(time, utility_series) {
        this.charts.utility.data.labels = time.map(t => t.toFixed(1));
        this.charts.utility.data.datasets[0].data = utility_series.map(u => u.satisfaction);
        this.charts.utility.data.datasets[1].data = utility_series.map(u => u.anxiety);
        this.charts.utility.data.datasets[2].data = utility_series.map(u => u.utility);
        this.charts.utility.update('none');
    }
    
    clearCharts() {
        this.charts.soc.data.labels = [];
        this.charts.soc.data.datasets[0].data = [];
        this.charts.soc.update();
        
        this.charts.power.data.datasets[0].data = [0, 0, 0, 0, 0, 0];
        this.charts.power.update();
        
        this.charts.utility.data.labels = [];
        this.charts.utility.data.datasets.forEach(dataset => {
            dataset.data = [];
        });
        this.charts.utility.update();
    }
}
