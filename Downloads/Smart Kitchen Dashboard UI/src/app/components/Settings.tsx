import { Bell, Shield, Wifi, Moon, Globe, Volume2, Smartphone, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoShutoff, setAutoShutoff] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-gray-600">Customize your kitchen assistant</p>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Bell className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl">Notifications</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-gray-600">Get alerts on your phone</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-14 h-8 rounded-full transition-all ${
                notifications ? 'bg-orange-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                notifications ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Sound Alerts</p>
              <p className="text-sm text-gray-600">Audible warnings for critical events</p>
            </div>
            <button
              onClick={() => setSoundAlerts(!soundAlerts)}
              className={`w-14 h-8 rounded-full transition-all ${
                soundAlerts ? 'bg-orange-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                soundAlerts ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Gas Leak Alerts</p>
              <p className="text-sm text-gray-600">Instant notification on detection</p>
            </div>
            <button className="w-14 h-8 rounded-full bg-orange-500">
              <div className="w-6 h-6 bg-white rounded-full translate-x-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Safety Settings */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-red-100 rounded-lg">
            <Shield className="text-red-600" size={24} />
          </div>
          <h3 className="text-xl">Safety Settings</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Auto Shut-off</p>
              <p className="text-sm text-gray-600">Turn off gas after 30 min of inactivity</p>
            </div>
            <button
              onClick={() => setAutoShutoff(!autoShutoff)}
              className={`w-14 h-8 rounded-full transition-all ${
                autoShutoff ? 'bg-orange-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                autoShutoff ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Temperature Threshold</p>
              <p className="text-sm text-gray-600">Alert when exceeds</p>
            </div>
            <select className="px-4 py-2 bg-gray-100 rounded-lg text-sm">
              <option>80°C</option>
              <option>85°C</option>
              <option>90°C</option>
              <option>95°C</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Emergency Contact</p>
              <p className="text-sm text-gray-600">Called on critical alerts</p>
            </div>
            <button className="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg text-sm hover:bg-orange-200 transition-all">
              Set Contact
            </button>
          </div>
        </div>
      </div>

      {/* Device Settings */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-green-100 rounded-lg">
            <Wifi className="text-green-600" size={24} />
          </div>
          <h3 className="text-xl">Device & Connectivity</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Wi-Fi Connection</p>
              <p className="text-sm text-green-600">Connected to "Home Network"</p>
            </div>
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-all">
              Change
            </button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Sensor Status</p>
              <p className="text-sm text-gray-600">5 sensors active</p>
            </div>
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-all">
              View All
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Firmware Version</p>
              <p className="text-sm text-gray-600">v2.4.1 - Up to date</p>
            </div>
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-all">
              Check
            </button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Globe className="text-purple-600" size={24} />
          </div>
          <h3 className="text-xl">Preferences</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Language</p>
              <p className="text-sm text-gray-600">Display language</p>
            </div>
            <select className="px-4 py-2 bg-gray-100 rounded-lg text-sm">
              <option>English</option>
              <option>हिंदी (Hindi)</option>
              <option>தமிழ் (Tamil)</option>
              <option>తెలుగు (Telugu)</option>
              <option>मराठी (Marathi)</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">Temperature Unit</p>
              <p className="text-sm text-gray-600">Display preference</p>
            </div>
            <select className="px-4 py-2 bg-gray-100 rounded-lg text-sm">
              <option>Celsius (°C)</option>
              <option>Fahrenheit (°F)</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
            <button
              disabled
              className="w-14 h-8 rounded-full bg-gray-200 cursor-not-allowed"
            >
              <div className="w-6 h-6 bg-white rounded-full translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Support */}
      <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 shadow-lg text-white">
        <h3 className="text-xl mb-4">Need Help?</h3>
        <p className="text-sm opacity-90 mb-6">Our support team is here to assist you</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-all text-left">
            <Phone className="mb-2" size={20} />
            <p className="text-sm font-medium">Call Support</p>
            <p className="text-xs opacity-75">1800-XXX-XXXX</p>
          </button>
          
          <button className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-all text-left">
            <Mail className="mb-2" size={20} />
            <p className="text-sm font-medium">Email Us</p>
            <p className="text-xs opacity-75">support@kitchen.ai</p>
          </button>
          
          <button className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-all text-left">
            <Smartphone className="mb-2" size={20} />
            <p className="text-sm font-medium">WhatsApp</p>
            <p className="text-xs opacity-75">Chat with us</p>
          </button>
        </div>
      </div>
    </div>
  );
}
