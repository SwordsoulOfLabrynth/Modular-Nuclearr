import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Zap, ShoppingCart, TrendingDown, Clock, CheckCircle, X, Search, Filter, Download, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import type { User } from '../App';

// Available electricity by time of day
const availableElectricityData = [
  { time: '00:00-04:00', available: 2100, price: 0.08, demand: 'Low' },
  { time: '04:00-08:00', available: 1800, price: 0.09, demand: 'Low' },
  { time: '08:00-12:00', available: 980, price: 0.12, demand: 'High' },
  { time: '12:00-16:00', available: 720, price: 0.14, demand: 'High' },
  { time: '16:00-20:00', available: 450, price: 0.16, demand: 'Peak' },
  { time: '20:00-24:00', available: 1240, price: 0.11, demand: 'Medium' },
];

// Price trends
const priceTrends = [
  { day: 'Mon', avgPrice: 0.11, volume: 1450 },
  { day: 'Tue', avgPrice: 0.10, volume: 1620 },
  { day: 'Wed', avgPrice: 0.13, volume: 1380 },
  { day: 'Thu', avgPrice: 0.09, volume: 1890 },
  { day: 'Fri', avgPrice: 0.12, volume: 1520 },
  { day: 'Sat', avgPrice: 0.08, volume: 2100 },
  { day: 'Sun', avgPrice: 0.08, volume: 2240 },
];

interface PurchaseHistoryItem {
  id: string;
  date: string;
  time: string;
  units: number;
  price: number;
  total: number;
  status: 'completed' | 'pending' | 'scheduled';
  timeSlot: string;
}

const mockPurchaseHistory: PurchaseHistoryItem[] = [
  { id: 'ORD-1247', date: '2025-11-24', time: '14:30', units: 500, price: 0.12, total: 60, status: 'completed', timeSlot: '08:00-12:00' },
  { id: 'ORD-1246', date: '2025-11-24', time: '09:15', units: 1000, price: 0.10, total: 100, status: 'pending', timeSlot: '20:00-24:00' },
  { id: 'ORD-1245', date: '2025-11-23', time: '22:45', units: 800, price: 0.08, total: 64, status: 'completed', timeSlot: '00:00-04:00' },
  { id: 'ORD-1244', date: '2025-11-23', time: '16:20', units: 600, price: 0.14, total: 84, status: 'completed', timeSlot: '12:00-16:00' },
  { id: 'ORD-1243', date: '2025-11-22', time: '11:10', units: 1200, price: 0.09, total: 108, status: 'completed', timeSlot: '04:00-08:00' },
  { id: 'ORD-1242', date: '2025-11-22', time: '08:30', units: 750, price: 0.11, total: 82.5, status: 'completed', timeSlot: '20:00-24:00' },
];

interface UserDashboardProps {
  user: User;
}

export function UserDashboard({ user }: UserDashboardProps) {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<number | null>(null);
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending' | 'scheduled'>('all');

  const handlePurchase = () => {
    if (selectedTimeSlot !== null && purchaseAmount) {
      try {
        const slot = availableElectricityData[selectedTimeSlot];
        const amount = parseFloat(purchaseAmount);
        
        if (isNaN(amount) || amount <= 0) {
          toast.error('Please enter a valid amount');
          return;
        }
        
        if (amount > slot.available) {
          toast.error(`Amount cannot exceed available ${slot.available} kWh`);
          return;
        }
        
        const total = (amount * slot.price).toFixed(2);
        
        toast.success(`Purchase confirmed! ${amount} kWh for $${total}`, {
          description: `Time slot: ${slot.time}`,
        });
        
        setShowPurchaseModal(false);
        setPurchaseAmount('');
        setSelectedTimeSlot(null);
      } catch (error) {
        console.error('Purchase error:', error);
        toast.error('Purchase failed. Please try again.');
      }
    }
  };

  const selectedSlot = selectedTimeSlot !== null ? availableElectricityData[selectedTimeSlot] : null;
  const estimatedCost = selectedSlot && purchaseAmount 
    ? (parseFloat(purchaseAmount) * selectedSlot.price).toFixed(2) 
    : '0.00';

  const filteredHistory = useMemo(() => {
    return mockPurchaseHistory.filter(item => {
      const matchesSearch = item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.timeSlot.includes(searchQuery);
      const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterStatus]);

  const totalPurchased = mockPurchaseHistory
    .filter(item => item.status === 'completed')
    .reduce((sum, item) => sum + item.units, 0);
  
  const totalSpent = mockPurchaseHistory
    .filter(item => item.status === 'completed')
    .reduce((sum, item) => sum + item.total, 0);

  const avgPrice = (totalSpent / totalPurchased * 1000).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-950/40 to-purple-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
        <h2 className="text-white text-2xl mb-2">Welcome back, {user.name}!</h2>
        <p className="text-blue-300">
          {user.company && `${user.company} • `}Access clean, affordable nuclear energy for your operations
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-300 text-sm">Available Now</p>
            <Zap className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-white text-3xl mb-1">7.2 MWh</p>
          <p className="text-blue-400 text-xs">Multiple time slots</p>
        </div>

        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-300 text-sm">Best Rate Today</p>
            <TrendingDown className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-white text-3xl mb-1">$0.08</p>
          <p className="text-green-400 text-xs">↓ 12% vs last week</p>
        </div>

        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-300 text-sm">Total Purchased</p>
            <ShoppingCart className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-white text-3xl mb-1">{(totalPurchased / 1000).toFixed(1)}k</p>
          <p className="text-blue-400 text-xs">kWh this month</p>
        </div>

        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-blue-300 text-sm">Avg. Price Paid</p>
            <TrendingDown className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-white text-3xl mb-1">${avgPrice}</p>
          <p className="text-emerald-400 text-xs">↓ 8% savings</p>
        </div>
      </div>

      {/* Available Electricity Chart */}
      <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <h3 className="text-white">Available Electricity by Time Slot</h3>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-black/40 border border-blue-500/20 rounded text-blue-300 text-sm hover:bg-blue-500/20 transition-all">
              <Calendar className="w-4 h-4 inline mr-1" />
              Today
            </button>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={availableElectricityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e40af" opacity={0.3} />
            <XAxis 
              dataKey="time" 
              stroke="#93c5fd"
              angle={-15}
              textAnchor="end"
              height={80}
              tick={{ fontSize: 11 }}
            />
            <YAxis stroke="#93c5fd" label={{ value: 'kWh', angle: -90, position: 'insideLeft', fill: '#93c5fd' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e3a8a', 
                border: '1px solid #3b82f6',
                borderRadius: '8px',
                color: '#fff'
              }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-blue-500/20 rounded-lg p-3">
                      <p className="text-white mb-1">{data.time}</p>
                      <p className="text-green-400 text-sm">Available: {data.available} kWh</p>
                      <p className="text-blue-400 text-sm">Price: ${data.price}/kWh</p>
                      <p className="text-yellow-400 text-sm">Demand: {data.demand}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="available" 
              fill="#10b981" 
              name="Available"
              onClick={(data, index) => {
                setSelectedTimeSlot(index);
                setShowPurchaseModal(true);
              }}
              cursor="pointer"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        
        <div className="mt-4 p-4 bg-black/30 rounded-lg">
          <p className="text-blue-300 text-sm text-center">
            💡 Click on any bar to purchase electricity for that time slot
          </p>
        </div>
      </div>

      {/* Price Trends */}
      <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingDown className="w-5 h-5 text-emerald-400" />
          <h3 className="text-white">7-Day Price & Volume Trends</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={priceTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e40af" opacity={0.3} />
            <XAxis dataKey="day" stroke="#93c5fd" />
            <YAxis yAxisId="left" stroke="#93c5fd" />
            <YAxis yAxisId="right" orientation="right" stroke="#93c5fd" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e3a8a', 
                border: '1px solid #3b82f6',
                borderRadius: '8px',
                color: '#fff'
              }} 
            />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="avgPrice" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 4 }}
              name="Avg Price ($/kWh)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="volume" 
              stroke="#8b5cf6" 
              strokeWidth={2}
              dot={{ fill: '#8b5cf6', r: 4 }}
              name="Volume (kWh)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Purchase History */}
      <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h3 className="text-white">Purchase History</h3>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders..."
                className="w-full md:w-64 bg-black/30 border border-blue-500/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder-blue-400/50 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="bg-black/30 border border-blue-500/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-400"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="scheduled">Scheduled</option>
              </select>
              <button className="px-3 py-2 bg-black/40 border border-blue-500/20 rounded-lg text-blue-300 hover:bg-blue-500/20 transition-all">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-blue-500/20">
                <th className="text-left text-blue-300 text-sm py-3 px-4">Order ID</th>
                <th className="text-left text-blue-300 text-sm py-3 px-4">Date & Time</th>
                <th className="text-left text-blue-300 text-sm py-3 px-4">Time Slot</th>
                <th className="text-right text-blue-300 text-sm py-3 px-4">Amount</th>
                <th className="text-right text-blue-300 text-sm py-3 px-4">Price</th>
                <th className="text-right text-blue-300 text-sm py-3 px-4">Total</th>
                <th className="text-center text-blue-300 text-sm py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((purchase) => (
                <tr
                  key={purchase.id}
                  className="border-b border-blue-500/10 hover:bg-blue-500/5 transition-all"
                >
                  <td className="py-3 px-4">
                    <span className="text-blue-400 text-sm font-mono">{purchase.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-white text-sm">{purchase.date}</div>
                    <div className="text-blue-400 text-xs">{purchase.time}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-blue-300 text-sm">{purchase.timeSlot}</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-white text-sm">{purchase.units} kWh</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-blue-300 text-sm">${purchase.price}</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-emerald-400">${purchase.total}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      purchase.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      purchase.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredHistory.length === 0 && (
          <div className="text-center py-12">
            <p className="text-blue-400">No orders found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-br from-emerald-950/40 to-blue-950/40 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-6">
        <h3 className="text-white mb-4">Why Choose SMR Energy Network?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-4 bg-black/30 rounded-lg">
            <div className="bg-emerald-500/20 p-2 rounded-lg flex-shrink-0">
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-white mb-1">Clean Energy</p>
              <p className="text-blue-300 text-sm">100% carbon-free nuclear power for sustainable industrial growth</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-black/30 rounded-lg">
            <div className="bg-blue-500/20 p-2 rounded-lg flex-shrink-0">
              <TrendingDown className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-white mb-1">Competitive Pricing</p>
              <p className="text-blue-300 text-sm">Up to 40% lower rates during off-peak hours compared to grid prices</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-black/30 rounded-lg">
            <div className="bg-purple-500/20 p-2 rounded-lg flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-white mb-1">Reliable Supply</p>
              <p className="text-blue-300 text-sm">99.9% uptime guaranteed with modular reactor redundancy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && selectedSlot && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-blue-500/20 rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-xl">Purchase Electricity</h3>
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="text-blue-400 hover:text-blue-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Selected Time Slot */}
              <div className="bg-blue-950/40 rounded-lg p-4 border border-blue-500/20">
                <p className="text-blue-400 text-sm mb-2">Selected Time Slot</p>
                <p className="text-white text-lg">{selectedSlot.time}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-blue-300 text-sm">Available: {selectedSlot.available} kWh</span>
                  <span className="text-emerald-400">$ {selectedSlot.price}/kWh</span>
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <label className="text-blue-300 text-sm mb-2 block">
                  Purchase Amount (kWh)
                </label>
                <input
                  type="number"
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  max={selectedSlot.available}
                  min="1"
                  className="w-full bg-black/30 border border-blue-500/20 rounded-lg px-4 py-3 text-white placeholder-blue-400/50 focus:outline-none focus:border-blue-400"
                  placeholder="Enter amount"
                  autoFocus
                />
                <p className="text-blue-400 text-xs mt-1">
                  Maximum: {selectedSlot.available} kWh
                </p>
              </div>

              {/* Cost Summary */}
              <div className="bg-black/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-blue-300 text-sm">
                  <span>Amount:</span>
                  <span>{purchaseAmount || 0} kWh</span>
                </div>
                <div className="flex justify-between text-blue-300 text-sm">
                  <span>Rate:</span>
                  <span>${selectedSlot.price}/kWh</span>
                </div>
                <div className="flex justify-between text-blue-300 text-sm">
                  <span>Service Fee:</span>
                  <span>$0.50</span>
                </div>
                <div className="border-t border-blue-500/20 pt-2 flex justify-between text-white">
                  <span>Total Cost:</span>
                  <span className="text-emerald-400 text-lg">
                    ${purchaseAmount ? (parseFloat(estimatedCost) + 0.5).toFixed(2) : '0.50'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 px-4 py-3 bg-black/40 border border-blue-500/20 rounded-lg text-blue-300 hover:bg-blue-500/20 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePurchase}
                  disabled={!purchaseAmount || parseFloat(purchaseAmount) <= 0 || parseFloat(purchaseAmount) > selectedSlot.available}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Confirm Purchase
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
