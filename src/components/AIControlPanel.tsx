import { useState, useEffect, useMemo, useCallback } from 'react';
import { Brain, Zap, TrendingUp, AlertCircle, CheckCircle2, Settings, Play, BarChart3, Target, Sparkles, RotateCcw, Clock, Activity } from 'lucide-react';
import { toast } from 'sonner';

interface AIRecommendation {
  id: number;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  type: 'optimization' | 'efficiency' | 'revenue' | 'maintenance';
  metrics: {
    label: string;
    current: string;
    predicted: string;
    improvement: string;
  }[];
  action: string;
  status: 'pending' | 'applied' | 'monitoring';
}

interface MonitoringSystem {
  name: string;
  status: 'running' | 'idle' | 'warning';
  performance: number;
  lastUpdate: Date;
}

interface AIAdjustment {
  id: string;
  message: string;
  timestamp: Date;
  type: 'optimization' | 'alert' | 'update';
}

const recommendations: AIRecommendation[] = [
  {
    id: 1,
    title: 'Dynamic Pricing Optimization',
    description: 'Implement AI-driven dynamic pricing during off-peak hours to maximize revenue from excess capacity.',
    impact: 'high',
    type: 'revenue',
    metrics: [
      { label: 'Current Weekend Revenue', current: '$2,140', predicted: '$2,632', improvement: '+23%' },
      { label: 'Price Range', current: '$0.08-0.16', predicted: '$0.07-0.18', improvement: 'Dynamic' },
      { label: 'Sales Volume', current: '15.0 MWh', predicted: '18.5 MWh', improvement: '+23%' },
    ],
    action: 'Apply Dynamic Pricing',
    status: 'pending'
  },
  {
    id: 2,
    title: 'Load Balancing Enhancement',
    description: 'Redistribute reactor output to match consumption patterns and reduce waste during peak hours.',
    impact: 'high',
    type: 'efficiency',
    metrics: [
      { label: 'Current Efficiency', current: '94.2%', predicted: '96.8%', improvement: '+2.6%' },
      { label: 'Peak Waste', current: '280 kWh', predicted: '120 kWh', improvement: '-57%' },
      { label: 'Annual Savings', current: '$0', predicted: '$48,300', improvement: 'New' },
    ],
    action: 'Enable Load Balancing',
    status: 'pending'
  },
  {
    id: 3,
    title: 'Predictive Demand Forecasting',
    description: 'Use ML models to predict demand patterns and adjust production 4 hours in advance.',
    impact: 'medium',
    type: 'optimization',
    metrics: [
      { label: 'Forecast Accuracy', current: '87%', predicted: '95%', improvement: '+8%' },
      { label: 'Buffer Efficiency', current: '78%', predicted: '92%', improvement: '+14%' },
      { label: 'Waste Reduction', current: '0%', predicted: '18%', improvement: '+18%' },
    ],
    action: 'Activate Forecasting',
    status: 'pending'
  },
  {
    id: 4,
    title: 'Automated Maintenance Scheduling',
    description: 'AI-optimized maintenance windows that minimize downtime and maximize availability.',
    impact: 'medium',
    type: 'maintenance',
    metrics: [
      { label: 'Downtime', current: '24 hrs/month', predicted: '8 hrs/month', improvement: '-67%' },
      { label: 'Unplanned Outages', current: '2/year', predicted: '0.3/year', improvement: '-85%' },
      { label: 'Cost Savings', current: '$0', predicted: '$124K/year', improvement: 'New' },
    ],
    action: 'Enable Auto-Scheduling',
    status: 'pending'
  }
];

export function AIControlPanel() {
  const [activeTab, setActiveTab] = useState<'recommendations' | 'monitoring'>('recommendations');
  const [recommendationStates, setRecommendationStates] = useState<Record<number, 'pending' | 'applied' | 'monitoring'>>(
    Object.fromEntries(recommendations.map(r => [r.id, r.status]))
  );
  const [showDetails, setShowDetails] = useState<number | null>(null);
  const [undoStack, setUndoStack] = useState<Array<{ id: number; previousStatus: 'pending' | 'applied' | 'monitoring' }>>([]);
  const [monitoringSystems, setMonitoringSystems] = useState<MonitoringSystem[]>([
    { name: 'Load Balancing AI', status: 'running', performance: 96, lastUpdate: new Date() },
    { name: 'Demand Forecasting', status: 'running', performance: 94, lastUpdate: new Date() },
    { name: 'Anomaly Detection', status: 'running', performance: 99, lastUpdate: new Date() },
    { name: 'Predictive Maintenance', status: 'running', performance: 97, lastUpdate: new Date() },
  ]);
  const [adjustments, setAdjustments] = useState<AIAdjustment[]>([
    { id: '1', message: 'Reactor 2 output increased by 4%', timestamp: new Date(Date.now() - 120000), type: 'optimization' },
    { id: '2', message: 'Price adjusted to $0.09/kWh for slot 20:00-24:00', timestamp: new Date(Date.now() - 900000), type: 'optimization' },
    { id: '3', message: 'Load balanced across 2 reactors', timestamp: new Date(Date.now() - 2700000), type: 'optimization' },
  ]);
  const [improvementMetrics, setImprovementMetrics] = useState({
    efficiency: 2.8,
    savings: 12.4,
    wasteReduction: 34,
    revenue: 18,
  });

  // Real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Update monitoring systems performance
      setMonitoringSystems((prev: MonitoringSystem[]) => prev.map((system: MonitoringSystem) => ({
        ...system,
        performance: Math.min(100, Math.max(85, system.performance + (Math.random() - 0.5) * 2)),
        lastUpdate: new Date(),
      })));

      // Add new adjustments occasionally
      if (Math.random() > 0.7) {
        const newAdjustments: AIAdjustment[] = [
          { id: `${Date.now()}`, message: 'Reactor output optimized based on demand forecast', timestamp: new Date(), type: 'optimization' },
          { id: `${Date.now()}`, message: 'Price dynamically adjusted for peak hours', timestamp: new Date(), type: 'optimization' },
          { id: `${Date.now()}`, message: 'Maintenance window rescheduled to minimize impact', timestamp: new Date(), type: 'update' },
        ];
        const randomAdjustment = newAdjustments[Math.floor(Math.random() * newAdjustments.length)];
        setAdjustments((prev: AIAdjustment[]) => [randomAdjustment, ...prev.slice(0, 9)]);
      }

      // Update improvement metrics slightly
      setImprovementMetrics((prev: { efficiency: number; savings: number; wasteReduction: number; revenue: number }) => ({
        efficiency: Math.max(2.5, prev.efficiency + (Math.random() - 0.5) * 0.1),
        savings: Math.max(10, prev.savings + (Math.random() - 0.5) * 0.5),
        wasteReduction: Math.max(30, prev.wasteReduction + (Math.random() - 0.5) * 1),
        revenue: Math.max(15, prev.revenue + (Math.random() - 0.5) * 0.5),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleApplyRecommendation = useCallback((rec: AIRecommendation) => {
    const previousStatus = recommendationStates[rec.id];
    
    // Add to undo stack
    setUndoStack((prev: Array<{ id: number; previousStatus: 'pending' | 'applied' | 'monitoring' }>) => [...prev, { id: rec.id, previousStatus }]);
    
    toast.success(`Applying: ${rec.title}`, {
      description: 'AI system is implementing changes...',
      duration: 2000,
    });
    
    setRecommendationStates((prev: Record<number, 'pending' | 'applied' | 'monitoring'>) => ({ ...prev, [rec.id]: 'monitoring' }));
    
    // Add adjustment log
    setAdjustments((prev: AIAdjustment[]) => [{
      id: `${Date.now()}`,
      message: `${rec.title} activated and monitoring`,
      timestamp: new Date(),
      type: 'update',
    }, ...prev.slice(0, 9)]);
    
    setTimeout(() => {
      setRecommendationStates((prev: Record<number, 'pending' | 'applied' | 'monitoring'>) => ({ ...prev, [rec.id]: 'applied' }));
      toast.success(`${rec.title} successfully applied!`, {
        description: 'System is now monitoring performance improvements.',
        duration: 3000,
      });
    }, 2000);
  }, [recommendationStates]);

  const handleUndo = useCallback((id: number) => {
    const undoItem = undoStack.find((item: { id: number; previousStatus: 'pending' | 'applied' | 'monitoring' }) => item.id === id);
    if (undoItem) {
      setRecommendationStates((prev: Record<number, 'pending' | 'applied' | 'monitoring'>) => ({ ...prev, [id]: undoItem.previousStatus }));
      setUndoStack((prev: Array<{ id: number; previousStatus: 'pending' | 'applied' | 'monitoring' }>) => prev.filter((item: { id: number; previousStatus: 'pending' | 'applied' | 'monitoring' }) => item.id !== id));
      toast.info('Recommendation reverted', {
        description: 'The change has been rolled back.',
      });
    }
  }, [undoStack]);

  const formatTimeAgo = useCallback((date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds} sec ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  }, []);

  const getImpactColor = useCallback((impact: string) => {
    switch (impact) {
      case 'high': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  }, []);

  const getTypeIcon = useCallback((type: string) => {
    switch (type) {
      case 'revenue': return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
      case 'efficiency': return <Target className="w-5 h-5" aria-hidden="true" />;
      case 'optimization': return <Sparkles className="w-5 h-5" aria-hidden="true" />;
      case 'maintenance': return <Settings className="w-5 h-5" aria-hidden="true" />;
      default: return <Brain className="w-5 h-5" aria-hidden="true" />;
    }
  }, []);

  const getStatusBadge = useCallback((status: string) => {
    switch (status) {
      case 'applied':
        return (
          <div className="flex items-center gap-1 text-green-400 bg-green-500/20 px-2 py-1 rounded text-xs" role="status" aria-label="Applied">
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
            Applied
          </div>
        );
      case 'monitoring':
        return (
          <div className="flex items-center gap-1 text-blue-400 bg-blue-500/20 px-2 py-1 rounded text-xs" role="status" aria-label="Monitoring">
            <BarChart3 className="w-3 h-3 animate-pulse" aria-hidden="true" />
            Monitoring
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1 text-yellow-400 bg-yellow-500/20 px-2 py-1 rounded text-xs" role="status" aria-label="Pending">
            <AlertCircle className="w-3 h-3" aria-hidden="true" />
            Pending
          </div>
        );
    }
  }, []);

  const appliedRecommendations = useMemo(() => {
    return Object.entries(recommendationStates).filter(([_, status]) => status === 'applied').length;
  }, [recommendationStates]);

  return (
    <div className="bg-gradient-to-br from-purple-950/40 to-blue-950/40 backdrop-blur-sm border border-purple-500/20 rounded-lg shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-purple-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/20 p-2 rounded-lg animate-pulse">
              <Brain className="w-6 h-6 text-purple-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-white text-xl font-semibold">AI Control Center</h3>
              <p className="text-purple-300 text-sm">Machine Learning-Powered System Optimization</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {appliedRecommendations > 0 && (
              <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1.5 rounded-lg border border-green-500/30">
                <CheckCircle2 className="w-4 h-4 text-green-400" aria-hidden="true" />
                <span className="text-green-400 text-sm font-medium">{appliedRecommendations} Active</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" aria-hidden="true" />
              <span className="text-purple-400 text-sm font-medium">Neural Network Active</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-black/40 p-1 rounded-lg" role="tablist">
          <button
            onClick={() => setActiveTab('recommendations')}
            role="tab"
            aria-selected={activeTab === 'recommendations'}
            aria-controls="recommendations-panel"
            className={`flex-1 px-4 py-2 rounded-md transition-all flex items-center justify-center gap-2 font-medium ${
              activeTab === 'recommendations'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-purple-300 hover:bg-purple-500/20 focus:outline-none focus:ring-2 focus:ring-purple-500'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            AI Recommendations
          </button>
          <button
            onClick={() => setActiveTab('monitoring')}
            role="tab"
            aria-selected={activeTab === 'monitoring'}
            aria-controls="monitoring-panel"
            className={`flex-1 px-4 py-2 rounded-md transition-all flex items-center justify-center gap-2 font-medium ${
              activeTab === 'monitoring'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-purple-300 hover:bg-purple-500/20 focus:outline-none focus:ring-2 focus:ring-purple-500'
            }`}
          >
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
            Active Monitoring
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'recommendations' ? (
          <div className="space-y-4" id="recommendations-panel" role="tabpanel" aria-labelledby="recommendations-tab">
            {recommendations.map((rec) => {
              const status = recommendationStates[rec.id];
              const isExpanded = showDetails === rec.id;
              const canUndo = undoStack.some(item => item.id === rec.id);

              return (
                <div
                  key={rec.id}
                  className="bg-black/30 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400 transition-transform hover:scale-110">
                          {getTypeIcon(rec.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h4 className="text-white font-semibold">{rec.title}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded border font-medium ${getImpactColor(rec.impact)}`}>
                              {rec.impact.toUpperCase()} IMPACT
                            </span>
                            {getStatusBadge(status)}
                          </div>
                          <p className="text-blue-300 text-sm mb-3 leading-relaxed">{rec.description}</p>
                          
                          {/* Quick Metrics Preview */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                            {rec.metrics.slice(0, 3).map((metric, idx) => (
                              <div key={idx} className="bg-black/30 rounded p-2.5 border border-purple-500/10 hover:border-purple-500/30 transition-all">
                                <p className="text-blue-400 text-xs mb-1 font-medium">{metric.label}</p>
                                <div className="flex items-baseline gap-2">
                                  <span className="text-white text-sm font-semibold">{metric.predicted}</span>
                                  <span className="text-green-400 text-xs font-medium">{metric.improvement}</span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 flex-wrap">
                            {status === 'pending' && (
                              <button
                                onClick={() => {
                                  if (window.confirm(`Apply ${rec.title}? This will optimize system performance.`)) {
                                    handleApplyRecommendation(rec);
                                  }
                                }}
                                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg text-sm transition-all flex items-center gap-2 font-medium shadow-lg hover:shadow-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                aria-label={`Apply ${rec.title}`}
                              >
                                <Play className="w-4 h-4" aria-hidden="true" />
                                {rec.action}
                              </button>
                            )}
                            {status === 'monitoring' && (
                              <button
                                disabled
                                className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm flex items-center gap-2 cursor-not-allowed"
                                aria-label="Applying changes"
                              >
                                <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                                Applying Changes...
                              </button>
                            )}
                            {status === 'applied' && (
                              <div className="flex items-center gap-2">
                                <button
                                  disabled
                                  className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm flex items-center gap-2 cursor-default"
                                  aria-label="Active and monitoring"
                                >
                                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                  Active & Monitoring
                                </button>
                                {canUndo && (
                                  <button
                                    onClick={() => handleUndo(rec.id)}
                                    className="px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg text-sm flex items-center gap-2 transition-all border border-orange-500/30 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                    aria-label={`Undo ${rec.title}`}
                                  >
                                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                                    Undo
                                  </button>
                                )}
                              </div>
                            )}
                            <button
                              onClick={() => setShowDetails(isExpanded ? null : rec.id)}
                              className="px-4 py-2 bg-black/40 border border-purple-500/20 text-purple-300 rounded-lg text-sm hover:bg-purple-500/20 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
                              aria-expanded={isExpanded}
                              aria-controls={`details-${rec.id}`}
                            >
                              {isExpanded ? 'Hide' : 'View'} Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div 
                        id={`details-${rec.id}`}
                        className="mt-4 pt-4 border-t border-purple-500/20 animate-in fade-in slide-in-from-top-2 duration-300"
                      >
                        <h5 className="text-white text-sm mb-3 font-semibold">Detailed Metrics & Predictions</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {rec.metrics.map((metric, idx) => (
                            <div key={idx} className="bg-black/40 rounded-lg p-3 border border-purple-500/10 hover:border-purple-500/30 transition-all">
                              <p className="text-blue-400 text-xs mb-2 font-medium">{metric.label}</p>
                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-400 text-xs">Current:</span>
                                  <span className="text-white text-sm font-medium">{metric.current}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-400 text-xs">Predicted:</span>
                                  <span className="text-purple-300 text-sm font-semibold">{metric.predicted}</span>
                                </div>
                                <div className="flex justify-between items-center pt-1.5 border-t border-purple-500/20">
                                  <span className="text-gray-400 text-xs">Impact:</span>
                                  <span className="text-green-400 text-sm font-bold">{metric.improvement}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4" id="monitoring-panel" role="tabpanel" aria-labelledby="monitoring-tab">
            {/* Active Systems Monitoring */}
            <div className="bg-black/30 rounded-lg p-4 border border-green-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-400" aria-hidden="true" />
                <h4 className="text-white font-semibold">Active AI Systems</h4>
                <div className="ml-auto flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400 animate-pulse" aria-hidden="true" />
                  <span className="text-green-400 text-xs">Live Updates</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {monitoringSystems.map((system: MonitoringSystem, idx: number) => (
                  <div 
                    key={idx} 
                    className="bg-black/30 rounded-lg p-3 border border-purple-500/10 hover:border-purple-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-300 text-sm font-medium">{system.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        system.status === 'running' 
                          ? 'text-green-400 bg-green-500/20' 
                          : system.status === 'warning'
                          ? 'text-yellow-400 bg-yellow-500/20'
                          : 'text-gray-400 bg-gray-500/20'
                      }`}>
                        {system.status === 'running' ? 'Running' : system.status === 'warning' ? 'Warning' : 'Idle'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-black/40 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${
                            system.performance >= 95 
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                              : system.performance >= 90
                              ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                              : 'bg-gradient-to-r from-yellow-500 to-orange-500'
                          }`}
                          style={{ width: `${system.performance}%` }}
                        />
                      </div>
                      <span className="text-white text-xs font-semibold min-w-[3rem] text-right">
                        {system.performance.toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs mt-1.5">
                      Updated {formatTimeAgo(system.lastUpdate)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Improvements */}
            <div className="bg-black/30 rounded-lg p-4 border border-blue-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-blue-400" aria-hidden="true" />
                <h4 className="text-white font-semibold">AI-Driven Improvements (Last 30 Days)</h4>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-black/20 rounded-lg border border-blue-500/10 hover:border-blue-500/30 transition-all">
                  <p className="text-green-400 text-3xl mb-1 font-bold">+{improvementMetrics.efficiency.toFixed(1)}%</p>
                  <p className="text-blue-300 text-xs font-medium">Efficiency Gain</p>
                </div>
                <div className="text-center p-3 bg-black/20 rounded-lg border border-blue-500/10 hover:border-blue-500/30 transition-all">
                  <p className="text-green-400 text-3xl mb-1 font-bold">${improvementMetrics.savings.toFixed(1)}K</p>
                  <p className="text-blue-300 text-xs font-medium">Cost Savings</p>
                </div>
                <div className="text-center p-3 bg-black/20 rounded-lg border border-blue-500/10 hover:border-blue-500/30 transition-all">
                  <p className="text-green-400 text-3xl mb-1 font-bold">-{improvementMetrics.wasteReduction.toFixed(0)}%</p>
                  <p className="text-blue-300 text-xs font-medium">Waste Reduction</p>
                </div>
                <div className="text-center p-3 bg-black/20 rounded-lg border border-blue-500/10 hover:border-blue-500/30 transition-all">
                  <p className="text-green-400 text-3xl mb-1 font-bold">+{improvementMetrics.revenue.toFixed(0)}%</p>
                  <p className="text-blue-300 text-xs font-medium">Revenue Increase</p>
                </div>
              </div>
            </div>

            {/* Real-time Adjustments */}
            <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" aria-hidden="true" />
                <h4 className="text-white font-semibold">Recent AI Adjustments</h4>
                <div className="ml-auto">
                  <Clock className="w-4 h-4 text-purple-400 animate-pulse" aria-hidden="true" />
                </div>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {adjustments.map((adjustment: AIAdjustment) => (
                  <div 
                    key={adjustment.id}
                    className="flex items-center justify-between p-3 bg-black/30 rounded-lg border border-purple-500/10 hover:border-purple-500/30 transition-all animate-in fade-in slide-in-from-right-4"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <div className={`w-2 h-2 rounded-full ${
                        adjustment.type === 'optimization' 
                          ? 'bg-green-400 animate-pulse' 
                          : adjustment.type === 'alert'
                          ? 'bg-red-400'
                          : 'bg-blue-400'
                      }`} aria-hidden="true" />
                      <span className="text-blue-300 text-sm">{adjustment.message}</span>
                    </div>
                    <span className="text-gray-400 text-xs whitespace-nowrap ml-2">
                      {formatTimeAgo(adjustment.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
