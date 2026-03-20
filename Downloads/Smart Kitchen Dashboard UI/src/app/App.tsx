import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CookingMode } from './components/CookingMode';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { ChefHat, BarChart3, Settings as SettingsIcon, Home } from 'lucide-react';

type View = 'dashboard' | 'cooking' | 'analytics' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isKitchenActive, setIsKitchenActive] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      {/* Main Content */}
      <div className="pb-20">
        {currentView === 'dashboard' && <Dashboard isActive={isKitchenActive} setIsActive={setIsKitchenActive} />}
        {currentView === 'cooking' && <CookingMode />}
        {currentView === 'analytics' && <Analytics />}
        {currentView === 'settings' && <Settings />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-2 py-3">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentView === 'dashboard'
                  ? 'bg-orange-100 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Home size={24} />
              <span className="text-xs">Home</span>
            </button>

            <button
              onClick={() => setCurrentView('cooking')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentView === 'cooking'
                  ? 'bg-orange-100 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <ChefHat size={24} />
              <span className="text-xs">Cooking</span>
            </button>

            <button
              onClick={() => setCurrentView('analytics')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentView === 'analytics'
                  ? 'bg-orange-100 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 size={24} />
              <span className="text-xs">Analytics</span>
            </button>

            <button
              onClick={() => setCurrentView('settings')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                currentView === 'settings'
                  ? 'bg-orange-100 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <SettingsIcon size={24} />
              <span className="text-xs">Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
