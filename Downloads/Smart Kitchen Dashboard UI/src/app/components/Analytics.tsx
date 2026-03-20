import { TrendingUp, TrendingDown, Zap, Clock, Flame, DollarSign } from 'lucide-react';

export function Analytics() {
  const weekData = [
    { day: 'Mon', usage: 45 },
    { day: 'Tue', usage: 52 },
    { day: 'Wed', usage: 38 },
    { day: 'Thu', usage: 65 },
    { day: 'Fri', usage: 55 },
    { day: 'Sat', usage: 70 },
    { day: 'Sun', usage: 60 },
  ];

  const popularDishes = [
    { name: 'Dal & Rice', count: 28, trend: 'up' },
    { name: 'Roti/Chapati', count: 35, trend: 'up' },
    { name: 'Sabzi', count: 22, trend: 'down' },
    { name: 'Tea/Coffee', count: 42, trend: 'up' },
  ];

  const maxUsage = Math.max(...weekData.map(d => d.usage));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Kitchen Analytics</h1>
        <p className="text-gray-600">Insights about your cooking patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Zap className="text-blue-600" size={20} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingDown size={14} />
              12%
            </span>
          </div>
          <p className="text-2xl mb-1">2.4 kg</p>
          <p className="text-xs text-gray-600">Gas Used This Week</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Flame className="text-orange-600" size={20} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp size={14} />
              8%
            </span>
          </div>
          <p className="text-2xl mb-1">18 hrs</p>
          <p className="text-xs text-gray-600">Total Cooking Time</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Clock className="text-green-600" size={20} />
            </div>
            <span className="text-xs text-gray-600">Avg</span>
          </div>
          <p className="text-2xl mb-1">2.5 hrs</p>
          <p className="text-xs text-gray-600">Daily Average</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <DollarSign className="text-purple-600" size={20} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingDown size={14} />
              ₹45
            </span>
          </div>
          <p className="text-2xl mb-1">₹385</p>
          <p className="text-xs text-gray-600">Estimated Monthly Cost</p>
        </div>
      </div>

      {/* Weekly Usage Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl mb-1">Weekly Usage</h3>
            <p className="text-sm text-gray-600">Cooking time in minutes</p>
          </div>
          <select className="px-4 py-2 bg-gray-100 rounded-lg text-sm">
            <option>This Week</option>
            <option>Last Week</option>
            <option>Last Month</option>
          </select>
        </div>

        <div className="flex items-end justify-between gap-3 h-64">
          {weekData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative flex-1 w-full flex items-end">
                <div className="w-full bg-gradient-to-t from-orange-500 to-orange-300 rounded-t-lg hover:from-orange-600 hover:to-orange-400 transition-all relative group cursor-pointer"
                  style={{ height: `${(data.usage / maxUsage) * 100}%` }}>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.usage} min
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600">{data.day}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Dishes */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="text-xl mb-4">Most Cooked This Month</h3>
          <div className="space-y-4">
            {popularDishes.map((dish, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">{idx + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium">{dish.name}</p>
                    <p className="text-xs text-gray-600">{dish.count} times</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {dish.trend === 'up' ? (
                    <TrendingUp className="text-green-500" size={16} />
                  ) : (
                    <TrendingDown className="text-red-500" size={16} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Efficiency Score */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-lg text-white">
          <h3 className="text-xl mb-4">Efficiency Score</h3>
          <div className="text-center py-6">
            <div className="relative inline-block">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="white"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - 0.85)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl">85%</span>
              </div>
            </div>
            <p className="text-lg mt-4 mb-2">Excellent!</p>
            <p className="text-sm opacity-90">You're cooking efficiently and saving energy</p>
          </div>
          
          <div className="space-y-2 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm">Gas Optimization</span>
              <span className="text-sm">92%</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm">Time Management</span>
              <span className="text-sm">81%</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm">Safety Score</span>
              <span className="text-sm">95%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
