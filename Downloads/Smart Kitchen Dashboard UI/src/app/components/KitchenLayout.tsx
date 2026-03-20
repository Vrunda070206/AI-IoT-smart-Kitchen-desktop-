import { Flame, Wind, Gauge, Volume2 } from 'lucide-react';

export function KitchenLayout() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-xl mb-4">Kitchen Sensor Layout</h3>
      
      <div className="bg-gray-50 rounded-lg p-6 min-h-[300px] relative border-2 border-gray-200">
        {/* Kitchen outline */}
        <div className="absolute inset-0 p-6">
          {/* Stove Area */}
          <div className="absolute top-8 left-8 w-28 h-28 bg-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Flame className="text-orange-400 mx-auto mb-1" size={32} />
              <p className="text-white text-xs">Stove</p>
            </div>
          </div>
          
          {/* Gas Sensor - near stove */}
          <div className="absolute top-6 left-40 bg-green-500 text-white px-3 py-2 rounded-lg text-xs flex items-center gap-2 shadow-lg">
            <Gauge size={16} />
            <span>Gas Sensor</span>
          </div>
          
          {/* Chimney Area */}
          <div className="absolute top-8 right-8 w-32 h-20 bg-gray-700 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Wind className="text-blue-300 mx-auto mb-1" size={28} />
              <p className="text-white text-xs">Chimney</p>
            </div>
          </div>
          
          {/* Chimney Sensor */}
          <div className="absolute top-32 right-8 bg-blue-500 text-white px-3 py-2 rounded-lg text-xs flex items-center gap-2 shadow-lg">
            <Wind size={16} />
            <span>Chimney Sensor</span>
          </div>
          
          {/* Temperature Sensor */}
          <div className="absolute top-40 left-8 bg-orange-500 text-white px-3 py-2 rounded-lg text-xs flex items-center gap-2 shadow-lg">
            <Flame size={16} />
            <span>Temp Sensor</span>
          </div>
          
          {/* Gas Cylinder */}
          <div className="absolute bottom-8 left-8 w-20 h-24 bg-red-600 rounded-t-full flex items-center justify-center">
            <p className="text-white text-xs text-center px-2">Gas Cylinder</p>
          </div>
          
          {/* Mixer/Appliance */}
          <div className="absolute bottom-12 right-12 w-24 h-16 bg-gray-600 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Volume2 className="text-purple-300 mx-auto mb-1" size={24} />
              <p className="text-white text-xs">Mixer</p>
            </div>
          </div>
          
          {/* Sound Sensor */}
          <div className="absolute bottom-6 right-12 bg-purple-500 text-white px-3 py-2 rounded-lg text-xs flex items-center gap-2 shadow-lg">
            <Volume2 size={16} />
            <span>Sound Sensor</span>
          </div>
        </div>
        
        <p className="absolute bottom-4 left-4 text-xs text-gray-500">Visual representation of sensor placement</p>
      </div>
    </div>
  );
}
