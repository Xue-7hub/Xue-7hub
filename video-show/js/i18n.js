/**
 * Internationalization (i18n) Module
 * Supports English and Chinese language switching
 */

const translations = {
    en: {
        // Header
        title: "Smartphone Battery Life Model - Interactive Demo",
        staticMode: "Static Mode",
        dynamicMode: "Dynamic Mode",
        fixedParams: "(Fixed Parameters)",
        gameTheoryAdjust: "(Game Theory Adjustment)",
        
        // Left Panel
        scenarioSelect: "Scenario Selection",
        scenarioIdle: "Idle",
        scenarioInstagram: "Social Media (Instagram)",
        scenarioVideo: "Video Playback",
        scenarioGaming: "Gaming",
        scenarioNavigation: "Navigation",
        scenarioVideoCall: "Video Call",
        scenarioCustom: "Custom",
        
        userType: "User Type",
        userHeavy: "Heavy User",
        userNormal: "Normal User",
        userLight: "Light User",
        perfWeight: "Performance Weight:",
        anxietyWeight: "Anxiety Weight:",
        
        basicParams: "Basic Parameters",
        brightness: "Screen Brightness:",
        cpuLoad: "CPU Load:",
        refreshRate: "Refresh Rate:",
        nApps: "Background Apps:",
        
        advancedParams: "Advanced Parameters",
        networkMode: "Network Mode",
        enableGPS: "Enable GPS",
        signalStrength: "Signal Strength:",
        
        envParams: "Environment Parameters",
        temperature: "Temperature:",
        
        customScenario: "Custom Scenario",
        scenarioName: "Scenario Name",
        saveScenario: "Save Scenario",
        
        // Center Panel
        batterySOC: "Battery State of Charge (SOC)",
        currentSOC: "Current SOC:",
        elapsedTime: "Elapsed Time:",
        estimatedLife: "Estimated Life:",
        
        powerBreakdown: "Power Breakdown",
        totalPower: "Total Power:",
        
        userUtility: "User Utility Function",
        satisfaction: "Satisfaction:",
        anxiety: "Anxiety Cost:",
        utility: "Total Utility:",
        
        // Right Panel
        gameTheoryDynamics: "Game Theory Dynamics",
        statusEnabled: "Enabled",
        statusDisabled: "Disabled",
        
        osStrategy: "OS Strategy",
        brightLimit: "Brightness Limit:",
        cpuLimit: "CPU Limit:",
        refreshLimit: "Refresh Rate Limit:",
        
        userResponse: "User Response",
        actualBrightness: "Actual Brightness:",
        actualCPU: "Actual CPU:",
        actualRefresh: "Actual Refresh Rate:",
        
        nashEquilibrium: "Nash Equilibrium",
        numApps: "Number of Apps:",
        totalResources: "Total Resources:",
        
        comparison: "Comparison Analysis",
        staticLifetime: "Static Mode:",
        dynamicLifetime: "Dynamic Mode:",
        difference: "Difference:",
        
        // Footer
        play: "Play",
        pause: "Pause",
        reset: "Reset",
        speed: "Speed:",
        
        // Chart labels
        timeHours: "Time (hours)",
        socPercent: "SOC (%)",
        powerMW: "Power (mW)",
        screen: "Screen",
        cpu: "CPU",
        network: "Network",
        gps: "GPS",
        background: "Background",
        idle: "Idle",
        satisfactionLabel: "Satisfaction",
        anxietyLabel: "Anxiety Cost",
        utilityLabel: "Total Utility",
        satisfactionAnxiety: "Satisfaction/Anxiety",
        totalUtilityLabel: "Total Utility"
    },
    zh: {
        // Header
        title: "智能手机电池续航模型 - 交互式演示",
        staticMode: "静态模式",
        dynamicMode: "动态模式",
        fixedParams: "(固定参数)",
        gameTheoryAdjust: "(博弈论调整)",
        
        // Left Panel
        scenarioSelect: "场景选择",
        scenarioIdle: "待机 (Idle)",
        scenarioInstagram: "社交媒体 (Instagram)",
        scenarioVideo: "视频播放 (Video)",
        scenarioGaming: "游戏 (Gaming)",
        scenarioNavigation: "导航 (Navigation)",
        scenarioVideoCall: "视频通话 (Video Call)",
        scenarioCustom: "自定义 (Custom)",
        
        userType: "用户类型",
        userHeavy: "重度用户 (Heavy)",
        userNormal: "普通用户 (Normal)",
        userLight: "轻度用户 (Light)",
        perfWeight: "性能权重:",
        anxietyWeight: "焦虑权重:",
        
        basicParams: "基础参数",
        brightness: "屏幕亮度:",
        cpuLoad: "CPU负载:",
        refreshRate: "刷新率:",
        nApps: "后台应用数:",
        
        advancedParams: "高级参数",
        networkMode: "网络模式",
        enableGPS: "启用GPS",
        signalStrength: "信号强度:",
        
        envParams: "环境参数",
        temperature: "温度:",
        
        customScenario: "自定义场景",
        scenarioName: "场景名称",
        saveScenario: "保存场景",
        
        // Center Panel
        batterySOC: "电池电量 (SOC)",
        currentSOC: "当前电量:",
        elapsedTime: "已用时间:",
        estimatedLife: "预计续航:",
        
        powerBreakdown: "功耗分解",
        totalPower: "总功耗:",
        
        userUtility: "用户效用函数",
        satisfaction: "满意度:",
        anxiety: "焦虑成本:",
        utility: "总效用:",
        
        // Right Panel
        gameTheoryDynamics: "博弈论动态",
        statusEnabled: "已启用",
        statusDisabled: "未启用",
        
        osStrategy: "OS策略",
        brightLimit: "亮度限制:",
        cpuLimit: "CPU限制:",
        refreshLimit: "刷新率限制:",
        
        userResponse: "用户响应",
        actualBrightness: "实际亮度:",
        actualCPU: "实际CPU:",
        actualRefresh: "实际刷新率:",
        
        nashEquilibrium: "Nash均衡",
        numApps: "应用数:",
        totalResources: "总资源:",
        
        comparison: "对比分析",
        staticLifetime: "静态模式:",
        dynamicLifetime: "动态模式:",
        difference: "差异:",
        
        // Footer
        play: "▶ 播放",
        pause: "⏸ 暂停",
        reset: "🔄 重置",
        speed: "速度:",
        
        // Chart labels
        timeHours: "时间 (小时)",
        socPercent: "SOC (%)",
        powerMW: "功耗 (mW)",
        screen: "屏幕",
        cpu: "CPU",
        network: "网络",
        gps: "GPS",
        background: "后台",
        idle: "待机",
        satisfactionLabel: "满意度",
        anxietyLabel: "焦虑成本",
        utilityLabel: "总效用",
        satisfactionAnxiety: "满意度/焦虑",
        totalUtilityLabel: "总效用"
    }
};

class I18n {
    constructor() {
        this.currentLang = 'en'; // Default to English for MCM judges
        this.translations = translations;
    }
    
    setLanguage(lang) {
        if (!this.translations[lang]) {
            console.error(`Language ${lang} not supported`);
            return;
        }
        this.currentLang = lang;
        this.updateUI();
    }
    
    t(key) {
        return this.translations[this.currentLang][key] || key;
    }
    
    updateUI() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (element.tagName === 'INPUT' && element.type === 'checkbox') {
                // For checkbox labels, update the parent label
                const label = element.closest('label');
                if (label) {
                    // Keep the checkbox, update text
                    const textNode = Array.from(label.childNodes).find(node => node.nodeType === 3);
                    if (textNode) {
                        textNode.textContent = translation;
                    }
                }
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else if (element.hasAttribute('placeholder')) {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });
        
        // Update chart labels
        if (window.app && window.app.visualizer) {
            this.updateChartLabels();
        }
    }
    
    updateChartLabels() {
        const viz = window.app.visualizer;
        
        // Update SOC chart
        viz.charts.soc.options.scales.x.title.text = this.t('timeHours');
        viz.charts.soc.options.scales.y.title.text = this.t('socPercent');
        viz.charts.soc.update('none');
        
        // Update power chart
        viz.charts.power.data.labels = [
            this.t('screen'),
            this.t('cpu'),
            this.t('network'),
            this.t('gps'),
            this.t('background'),
            this.t('idle')
        ];
        viz.charts.power.options.scales.y.title.text = this.t('powerMW');
        viz.charts.power.update('none');
        
        // Update utility chart
        viz.charts.utility.data.datasets[0].label = this.t('satisfactionLabel');
        viz.charts.utility.data.datasets[1].label = this.t('anxietyLabel');
        viz.charts.utility.data.datasets[2].label = this.t('utilityLabel');
        viz.charts.utility.options.scales.x.title.text = this.t('timeHours');
        viz.charts.utility.options.scales.y.title.text = this.t('satisfactionAnxiety');
        viz.charts.utility.options.scales.y1.title.text = this.t('totalUtilityLabel');
        viz.charts.utility.update('none');
    }
}

// Global i18n instance
const i18n = new I18n();
