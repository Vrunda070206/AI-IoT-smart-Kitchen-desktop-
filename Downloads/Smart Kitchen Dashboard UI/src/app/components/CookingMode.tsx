import { useState } from 'react';
import { Flame, Timer, ThermometerSun, Volume2, Play, Pause, RotateCcw } from 'lucide-react';

export function CookingMode() {
  const [flameLevel, setFlameLevel] = useState(50);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(10);
  const [selectedDish, setSelectedDish] = useState('');

  const indianDishes = [
    { name: 'Dal (Lentils)', time: 20, temp: 80 },
    { name: 'Rice', time: 15, temp: 85 },
    { name: 'Sabzi (Vegetables)', time: 15, temp: 75 },
    { name: 'Roti/Chapati', time: 10, temp: 95 },
    { name: 'Paneer Curry', time: 25, temp: 78 },
    { name: 'Biryani', time: 45, temp: 90 },
    { name: 'Sambar', time: 30, temp: 82 },
    { name: 'Khichdi', time: 25, temp: 80 },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Cooking Mode</h1>
        <p className="text-gray-600">Smart controls for your kitchen</p>
      </div>

      {/* Dish Selection */}
      <div className="mb-6 bg-white rounded-2xl p-6 shadow-md">
        <h3 className="text-xl mb-4">What are you cooking?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {indianDishes.map((dish, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedDish(dish.name);
                setTimerMinutes(dish.time);
              }}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedDish === dish.name
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-200 bg-white'
              }`}
            >
              <p className="text-sm mb-1">{dish.name}</p>
              <p className="text-xs text-gray-500">{dish.time} min</p>
            </button>
          ))}
        </div>
      </div>

      {/* Flame Control */}
      <div className="mb-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Flame size={28} />
          <div>
            <h3 className="text-xl">Flame Control</h3>
            <p className="text-sm opacity-90">Adjust heat intensity</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={flameLevel}
            onChange={(e) => setFlameLevel(Number(e.target.value))}
            className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
          />
          <div className="text-center mt-3">
            <p className="text-3xl">{flameLevel}%</p>
            <p className="text-sm opacity-75">
              {flameLevel < 33 ? 'Low Heat' : flameLevel < 66 ? 'Medium Heat' : 'High Heat'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <button
            onClick={() => setFlameLevel(25)}
            className="py-3 bg-white/20 rounded-lg hover:bg-white/30 transition-all backdrop-blur-sm"
          >
            Low
          </button>
          <button
            onClick={() => setFlameLevel(50)}
            className="py-3 bg-white/20 rounded-lg hover:bg-white/30 transition-all backdrop-blur-sm"
          >
            Medium
          </button>
          <button
            onClick={() => setFlameLevel(75)}
            className="py-3 bg-white/20 rounded-lg hover:bg-white/30 transition-all backdrop-blur-sm"
          >
            High
          </button>
        </div>
      </div>

      {/* Timer */}
      <div className="mb-6 bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Timer className="text-blue-600" size={24} />
          </div>
          <div>
            <h3 className="text-xl">Cooking Timer</h3>
            <p className="text-sm text-gray-600">Set automatic shut-off</p>
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-4 mb-4">
            <button
              onClick={() => setTimerMinutes(Math.max(1, timerMinutes - 5))}
              className="w-12 h-12 bg-gray-100 rounded-full hover:bg-gray-200 transition-all text-xl"
            >
              -
            </button>
            <div>
              <p className="text-5xl mb-1">{timerMinutes}</p>
              <p className="text-sm text-gray-600">minutes</p>
            </div>
            <button
              onClick={() => setTimerMinutes(timerMinutes + 5)}
              className="w-12 h-12 bg-gray-100 rounded-full hover:bg-gray-200 transition-all text-xl"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setIsTimerActive(!isTimerActive)}
            className={`flex-1 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
              isTimerActive
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
            }`}
          >
            {isTimerActive ? <Pause size={20} /> : <Play size={20} />}
            {isTimerActive ? 'Pause Timer' : 'Start Timer'}
          </button>
          <button
            onClick={() => {
              setIsTimerActive(false);
              setTimerMinutes(10);
            }}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all flex items-center gap-2"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Temperature & Sound Monitoring */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <ThermometerSun className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg">Temperature</h3>
              <p className="text-sm text-gray-600">Real-time monitoring</p>
            </div>
          </div>
          <div className="text-center py-4">
            <p className="text-4xl mb-2">
              {Math.round(20 + (flameLevel / 100) * 75)}°C
            </p>
            <p className="text-sm text-gray-600">
              {flameLevel < 50 ? 'Normal' : flameLevel < 75 ? 'Warm' : 'Hot'}
            </p>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all"
              style={{ width: `${(20 + (flameLevel / 100) * 75)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Volume2 className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg">Sound Level</h3>
              <p className="text-sm text-gray-600">Appliance monitoring</p>
            </div>
          </div>
          <div className="text-center py-4">
            <p className="text-4xl mb-2">38 dB</p>
            <p className="text-sm text-gray-600">Quiet</p>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <div className="flex-1 h-2 bg-green-500 rounded-full" />
            <div className="flex-1 h-2 bg-green-500 rounded-full" />
            <div className="flex-1 h-2 bg-gray-200 rounded-full" />
            <div className="flex-1 h-2 bg-gray-200 rounded-full" />
            <div className="flex-1 h-2 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
