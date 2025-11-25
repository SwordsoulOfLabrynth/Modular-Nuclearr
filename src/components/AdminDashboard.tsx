import { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Activity, TrendingUp, Droplet, Zap, DollarSign, Brain, Download, Filter, Calendar, AlertTriangle, CheckCircle2, Info, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { AIControlPanel } from './AIControlPanel';

// Generate more realistic daily data (24 hours)
const generateDailyData = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  return hours.map(hour => ({
    time: `${hour.toString().padStart(2, '0')}:00`,
    production: 850 + Math.random() * 100,
    consumption: 300 + Math.sin(hour / 3.8) * 250 + Math.random() * 50,
  }));
};

// Generate weekly data
const weeklyElectricityData = [
  { day: 'Mon', production: 21600, consumption: 14200, sold: 7400 },
  { day: 'Tue', production: 21800, consumption: 15600, sold: 6200 },
  { day: 'Wed', production: 21200, consumption: 16800, sold: 4400 },
  { day: 'Thu', production: 22000, consumption: 15200, sold: 6800 },
  { day: 'Fri', production: 21900, consumption: 17400, sold: 4500 },
  { day: 'Sat', production: 20800, consumption: 13800, sold: 7000 },
  { day: 'Sun', production: 20600, consumption: 12600, sold: 8000 },
];

const generateDailyHeatData = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  return hours.map(hour => ({
    time: `${hour.toString().padStart(2, '0')}:00`,
    production: 330 + Math.random() * 40,
    consumption: 150 + Math.sin(hour / 3.8) * 100 + Math.random() * 30,
  }));
};

const weeklyHeatData = [
  { day: 'Mon', production: 8200, consumption: 5800 },
  { day: 'Tue', production: 8400, consumption: 6200 },
  { day: 'Wed', production: 8100, consumption: 6800 },
  { day: 'Thu', production: 8600, consumption: 6400 },
  { day: 'Fri', production: 8300, consumption: 6900 },
  { day: 'Sat', production: 7900, consumption: 5200 },
  { day: 'Sun', production: 7800, consumption: 4800 },
];

// System alerts
const systemAlerts = [
  { id: 1, type: 'success', message: 'Reactor 2 efficiency increased to 96.1%', time: '5 min ago' },
  { id: 2, type: 'info', message: 'Scheduled maintenance reminder: Reactor 2 in 14 days', time: '1 hour ago' },
  { id: 3, type: 'warning', message: 'Peak demand approaching capacity limit', time: '2 hours ago' },
];

// Recent transactions
const recentTransactions = [
  { id: 'TXN-1247', buyer: 'TechCorp Industries', amount: 1200, price: 0.09, total: 108, time: '10:45 AM' },
  { id: 'TXN-1246', buyer: 'Manufacturing Ltd', amount: 800, price: 0.08, total: 64, time: '09:20 AM' },
  { id: 'TXN-1245', buyer: 'Green Energy Co', amount: 1500, price: 0.12, total: 180, time: '08:15 AM' },
  { id: 'TXN-1244', buyer: 'Industrial Corp', amount: 950, price: 0.10, total: 95, time: '07:30 AM' },
];

export function AdminDashboard() {
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly'>('daily');
  const [selectedMetric, setSelectedMetric] = useState<'electricity' | 'heat'>('electricity');
  const [isExporting, setIsExporting] = useState(false);
  const [metrics, setMetrics] = useState({
    efficiency: 94.2,
    excess: 7.2,
    revenue: 8420,
    status: 'Optimal' as 'Optimal' | 'Warning' | 'Critical',
  });
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        efficiency: Math.min(100, Math.max(90, prev.efficiency + (Math.random() - 0.5) * 0.3)),
        excess: Math.max(0, prev.excess + (Math.random() - 0.5) * 0.2),
        revenue: Math.max(5000, prev.revenue + (Math.random() - 0.5) * 50),
        status: prev.status,
      }));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const dailyElectricityData = useMemo(() => generateDailyData(), []);
  const dailyHeatData = useMemo(() => generateDailyHeatData(), []);

  const electricityData = timeRange === 'daily' ? dailyElectricityData : weeklyElectricityData;
  const heatData = timeRange === 'daily' ? dailyHeatData : weeklyHeatData;

  // Calculate totals
  const totalInflow = electricityData.reduce((sum, item) => sum + item.production, 0);
  const totalOutflow = electricityData.reduce((sum, item) => sum + item.consumption, 0);
  const totalExcess = totalInflow - totalOutflow;
  const efficiency = ((totalOutflow / totalInflow) * 100).toFixed(1);

  const handleExport = (type: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      toast.success(`${type} data exported successfully`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-white text-2xl font-bold">System Monitoring & Control</h2>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-blue-300 text-sm">Real-time SMR performance analytics</p>
            <div className="flex items-center gap-1 text-blue-400 text-xs">
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>Live</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            className="px-4 py-2 bg-black/40 border border-blue-500/20 rounded-lg text-blue-300 hover:bg-blue-500/20 transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter data"
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button 
            className="px-4 py-2 bg-black/40 border border-blue-500/20 rounded-lg text-blue-300 hover:bg-blue-500/20 transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Select date range"
          >
            <Calendar className="w-4 h-4" />
            Date Range
          </button>
          <button 
            onClick={() => handleExport('Full Report')}
            disabled={isExporting}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg text-white transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-lg"
            aria-label="Export report"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Exporting...' : 'Export'}
          </button>
        </div>
      </div>

      {/* System Alerts */}
      <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4">
        <h3 className="text-white mb-3 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-400" />
          System Alerts
        </h3>
        <div className="space-y-2">
          {systemAlerts.map(alert => (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-3 rounded-lg ${
                alert.type === 'success' ? 'bg-green-950/40 border border-green-500/20' :
                alert.type === 'warning' ? 'bg-yellow-950/40 border border-yellow-500/20' :
                'bg-blue-950/40 border border-blue-500/20'
              }`}
            >
              {alert.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />}
              {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />}
              {alert.type === 'info' && <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />}
              <div className="flex-1">
                <p className={`text-sm ${
                  alert.type === 'success' ? 'text-green-300' :
                  alert.type === 'warning' ? 'text-yellow-300' :
                  'text-blue-300'
                }`}>{alert.message}</p>
                <p className="text-xs text-blue-400 mt-1">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-950/40 to-emerald-950/40 backdrop-blur-sm border border-green-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-green-300 text-sm">Reactor Status</p>
            <Activity className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-white text-3xl mb-1">Optimal</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <p className="text-green-400 text-xs">All systems operational</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-950/40 to-indigo-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-300 text-sm">System Efficiency</p>
            <TrendingUp className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-white text-3xl mb-1 font-semibold">{metrics.efficiency.toFixed(1)}%</p>
          <p className="text-emerald-400 text-xs">↑ 2.1% from last week</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-950/40 to-orange-950/40 backdrop-blur-sm border border-yellow-500/20 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-yellow-300 text-sm">Available Excess</p>
            <Zap className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-white text-3xl mb-1 font-semibold">{metrics.excess.toFixed(1)} MWh</p>
          <p className="text-yellow-400 text-xs">Ready for marketplace</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-950/40 to-teal-950/40 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <div className="flex items-center justify-between mb-3">
            <p className="text-emerald-300 text-sm">Revenue Today</p>
            <DollarSign className="w-6 h-6 text-emerald-400" />
          </div>
          <p className="text-white text-3xl mb-1 font-semibold">${metrics.revenue.toLocaleString()}</p>
          <p className="text-emerald-400 text-xs">↑ $1,240 vs yesterday</p>
        </div>
      </div>

      {/* Time Range Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 bg-black/40 p-1 rounded-lg">
          <button
            onClick={() => setTimeRange('daily')}
            className={`px-4 py-2 rounded-md transition-all ${
              timeRange === 'daily'
                ? 'bg-blue-600 text-white'
                : 'text-blue-300 hover:bg-blue-500/20'
            }`}
          >
            Daily View (24h)
          </button>
          <button
            onClick={() => setTimeRange('weekly')}
            className={`px-4 py-2 rounded-md transition-all ${
              timeRange === 'weekly'
                ? 'bg-blue-600 text-white'
                : 'text-blue-300 hover:bg-blue-500/20'
            }`}
          >
            Weekly View
          </button>
        </div>
        <div className="flex gap-2 bg-black/40 p-1 rounded-lg">
          <button
            onClick={() => setSelectedMetric('electricity')}
            className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
              selectedMetric === 'electricity'
                ? 'bg-blue-600 text-white'
                : 'text-blue-300 hover:bg-blue-500/20'
            }`}
          >
            <Zap className="w-4 h-4" />
            Electricity
          </button>
          <button
            onClick={() => setSelectedMetric('heat')}
            className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
              selectedMetric === 'heat'
                ? 'bg-red-600 text-white'
                : 'text-blue-300 hover:bg-blue-500/20'
            }`}
          >
            <Droplet className="w-4 h-4" />
            Heat
          </button>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {selectedMetric === 'electricity' ? (
              <>
                <Zap className="w-5 h-5 text-yellow-400" />
                <h3 className="text-white">Electricity Production & Consumption (MWh)</h3>
              </>
            ) : (
              <>
                <Droplet className="w-5 h-5 text-red-400" />
                <h3 className="text-white">Heat Production & Consumption (GJ)</h3>
              </>
            )}
          </div>
          <button
            onClick={() => handleExport(selectedMetric === 'electricity' ? 'Electricity Data' : 'Heat Data')}
            className="px-3 py-1 bg-black/40 border border-blue-500/20 rounded text-blue-300 text-sm hover:bg-blue-500/20 transition-all"
          >
            Export Chart
          </button>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={selectedMetric === 'electricity' ? electricityData : heatData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e40af" opacity={0.3} />
            <XAxis 
              dataKey={timeRange === 'daily' ? 'time' : 'day'} 
              stroke="#93c5fd"
              tick={{ fontSize: 12 }}
            />
            <YAxis stroke="#93c5fd" tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e3a8a', 
                border: '1px solid #3b82f6',
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value: number) => [value.toFixed(1), '']}
            />
            <Legend />
            <Bar 
              dataKey="production" 
              fill={selectedMetric === 'electricity' ? '#3b82f6' : '#ef4444'} 
              name="Production" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="consumption" 
              fill={selectedMetric === 'electricity' ? '#8b5cf6' : '#f97316'} 
              name="Consumption" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-blue-500/20">
          <div>
            <p className="text-blue-400 text-xs mb-1">Total Production</p>
            <p className="text-white text-xl">{(totalInflow / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-blue-400 text-xs mb-1">Total Consumption</p>
            <p className="text-white text-xl">{(totalOutflow / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-blue-400 text-xs mb-1">Excess Capacity</p>
            <p className="text-white text-xl">{(totalExcess / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-blue-400 text-xs mb-1">Utilization Rate</p>
            <p className="text-white text-xl">{efficiency}%</p>
          </div>
        </div>
      </div>

      {/* Electricity Sales Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <h3 className="text-white">Electricity Sales (MWh)</h3>
            </div>
            <button
              onClick={() => handleExport('Sales Data')}
              className="px-3 py-1 bg-black/40 border border-blue-500/20 rounded text-blue-300 text-sm hover:bg-blue-500/20 transition-all"
            >
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyElectricityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e40af" opacity={0.3} />
              <XAxis dataKey="day" stroke="#93c5fd" />
              <YAxis stroke="#93c5fd" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e3a8a', 
                  border: '1px solid #3b82f6',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="sold" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
                name="Units Sold"
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-black/30 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-blue-300 text-sm">Weekly Total</span>
              <span className="text-white">44.3 MWh sold</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-blue-300 text-sm">Total Revenue</span>
              <span className="text-emerald-400">$4,873</span>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
          <h3 className="text-white mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {recentTransactions.map((txn) => (
              <div
                key={txn.id}
                className="bg-black/30 rounded-lg p-4 border border-blue-500/10 hover:border-blue-500/30 transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-white">{txn.buyer}</p>
                    <p className="text-blue-400 text-xs">{txn.id}</p>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                    Completed
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-blue-300">{txn.amount} kWh @ ${txn.price}/kWh</span>
                  <span className="text-emerald-400">${txn.total}</span>
                </div>
                <p className="text-blue-400 text-xs mt-2">{txn.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Report & Control */}
      <AIControlPanel />
    </div>
  );
}