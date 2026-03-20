import { useState, useEffect } from 'react';
import { 
  Flame, Zap, Wind, Volume2, AlertTriangle, 
  Sparkles, Clock, TrendingDown, CheckCircle2, Bell
} from 'lucide-react';

interface DashboardProps {
  isActive: boolean;
  setIsActive: (active: boolean) => void;
}

export function Dashboard({ isActive, setIsActive }: DashboardProps) {
  const [time, setTime] = useState(new Date());
  const [temp, setTemp] = useState(28);
  const [gasLevel, setGasLevel] = useState(68);
  const [activeRecipe, setActiveRecipe] = useState<string | null>(null);
  const [cookingTime, setCookingTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      if (isActive) {
        setCookingTime(prev => prev + 1);
        setTemp(prev => Math.min(85, prev + Math.random() * 2));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive]);

  const recipes = [
    { name: 'Dal Tadka', time: '25 min', temp: '80°C' },
    { name: 'Paneer Butter Masala', time: '35 min', temp: '75°C' },
    { name: 'Biryani', time: '45 min', temp: '90°C' },
    { name: 'Roti/Chapati', time: '15 min', temp: '95°C' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-3xl mb-1">Good {time.getHours() < 12 ? 'Morning' : time.getHours() < 17 ? 'Afternoon' : 'Evening'}</h1>
            <p className="text-gray-600">Your kitchen is {isActive ? 'active' : 'ready'}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow relative">
              <Bell size={20} className="text-gray-700" />
              {isActive && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-500">{time.toLocaleString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Active Cooking Card */}
      {isActive && activeRecipe ? (
        <div className="mb-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Flame className="animate-pulse" size={28} />
              </div>
              <div>
                <p className="text-sm opacity-90">Currently Cooking</p>
                <h2 className="text-2xl">{activeRecipe}</h2>
              </div>
            </div>
            <button
              onClick={() => {
                setIsActive(false);
                setActiveRecipe(null);
                setCookingTime(0);
                setTemp(28);
              }}
              className="px-6 py-2 bg-white text-orange-600 rounded-full hover:bg-orange-50 transition-all"
            >
              Stop
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <Clock size={20} className="mb-1" />
              <p className="text-2xl">{Math.floor(cookingTime / 60)}:{(cookingTime % 60).toString().padStart(2, '0')}</p>
              <p className="text-xs opacity-75">Elapsed Time</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <Flame size={20} className="mb-1" />
              <p className="text-2xl">{Math.round(temp)}°C</p>
              <p className="text-xs opacity-75">Temperature</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <Zap size={20} className="mb-1" />
              <p className="text-2xl">Medium</p>
              <p className="text-xs opacity-75">Flame Level</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 bg-white rounded-2xl p-6 shadow-md border-2 border-dashed border-gray-300">
          <div className="text-center py-4">
            <Sparkles className="mx-auto mb-3 text-gray-400" size={40} />
            <h3 className="text-xl mb-2">Ready to cook?</h3>
            <p className="text-gray-600 mb-4">Select a recipe below or start manual cooking</p>
            <button
              onClick={() => {
                setIsActive(true);
                setActiveRecipe('Manual Cooking');
              }}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full hover:shadow-lg transition-all"
            >
              Start Cooking
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Wind size={20} className="text-blue-600" />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <CheckCircle2 size={14} />
              Active
            </span>
          </div>
          <p className="text-2xl mb-1">Good</p>
          <p className="text-xs text-gray-600">Chimney Status</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <Zap size={20} className="text-green-600" />
            </div>
            <span className="text-xs text-gray-600">{gasLevel}%</span>
          </div>
          <p className="text-2xl mb-1">{Math.round(gasLevel)}%</p>
          <p className="text-xs text-gray-600">Gas Level</p>
          <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 transition-all" style={{ width: `${gasLevel}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Flame size={20} className="text-orange-600" />
            </div>
            <span className="text-xs text-gray-600">{Math.round(temp)}°C</span>
          </div>
          <p className="text-2xl mb-1">{isActive ? 'On' : 'Off'}</p>
          <p className="text-xs text-gray-600">Burner Status</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Volume2 size={20} className="text-purple-600" />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <CheckCircle2 size={14} />
              Normal
            </span>
          </div>
          <p className="text-2xl mb-1">35 dB</p>
          <p className="text-xs text-gray-600">Noise Level</p>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="mb-6 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <Sparkles size={24} />
          </div>
          <h3 className="text-xl">AI Kitchen Assistant</h3>
        </div>
        <div className="space-y-3">
          {isActive ? (
            <>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="mb-2">💡 Optimal cooking detected! Maintain current flame level.</p>
                <p className="text-xs opacity-75">Based on temperature and cooking time</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="mb-2">⏰ Turn off in 8 minutes for perfect {activeRecipe?.toLowerCase()}</p>
                <p className="text-xs opacity-75">AI prediction based on your cooking patterns</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="mb-2">🌟 It's {time.getHours() < 14 ? 'lunch' : 'dinner'} time! Popular: Dal Tadka + Rice</p>
                <p className="text-xs opacity-75">Based on your family's preferences</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="mb-2">📊 Your gas cylinder will last ~12 days</p>
                <p className="text-xs opacity-75">Schedule refill for next week</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Recipe Quick Start */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl">Quick Start Recipes</h3>
          <button className="text-sm text-orange-600 hover:text-orange-700">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recipes.map((recipe, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsActive(true);
                setActiveRecipe(recipe.name);
              }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-200 transition-all text-left group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Flame className="text-orange-600" size={24} />
              </div>
              <h4 className="mb-1">{recipe.name}</h4>
              <div className="flex items-center gap-3 text-xs text-gray-600">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {recipe.time}
                </span>
                <span className="flex items-center gap-1">
                  <Flame size={12} />
                  {recipe.temp}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Safety Status */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl mb-4">Safety Monitoring</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={20} />
              <span>Gas Leak Detection</span>
            </div>
            <span className="text-sm text-green-600">Safe</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={20} />
              <span>Temperature Monitor</span>
            </div>
            <span className="text-sm text-green-600">Normal</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={20} />
              <span>Flame Sensor</span>
            </div>
            <span className="text-sm text-green-600">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={20} />
              <span>Air Quality</span>
            </div>
            <span className="text-sm text-green-600">Good</span>
          </div>
        </div>
      </div>
    </div>
  );
}