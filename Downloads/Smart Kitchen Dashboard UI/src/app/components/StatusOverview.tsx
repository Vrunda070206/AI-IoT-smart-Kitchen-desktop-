import { Shield, ShieldAlert, AlertTriangle } from 'lucide-react';

interface StatusOverviewProps {
  status: 'safe' | 'warning' | 'danger';
  temperature: number;
  gasLevel: number;
  flameStatus: 'on' | 'off';
}

export function StatusOverview({ status, temperature, gasLevel, flameStatus }: StatusOverviewProps) {
  const statusConfig = {
    safe: {
      icon: Shield,
      text: 'Kitchen is Safe',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200',
    },
    warning: {
      icon: AlertTriangle,
      text: 'Warning - Check Kitchen',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-200',
    },
    danger: {
      icon: ShieldAlert,
      text: 'Danger - Immediate Action Required',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200',
    },
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className={`${config.bgColor} ${config.borderColor} border-2 rounded-xl p-6`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <StatusIcon className={`${config.iconColor}`} size={40} strokeWidth={2} />
          <div>
            <h2 className={`text-2xl ${config.textColor}`}>{config.text}</h2>
            <p className="text-sm text-gray-600 mt-1">Overall Kitchen Status</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 text-sm mb-1">Temperature</p>
          <p className="text-2xl">{temperature}°C</p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${temperature > 80 ? 'bg-red-500' : temperature > 50 ? 'bg-orange-500' : 'bg-green-500'}`}
              style={{ width: `${Math.min((temperature / 100) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 text-sm mb-1">Gas Level</p>
          <p className="text-2xl">{gasLevel}%</p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${gasLevel < 20 ? 'bg-red-500' : gasLevel < 40 ? 'bg-orange-500' : 'bg-green-500'}`}
              style={{ width: `${gasLevel}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 text-sm mb-1">Flame Status</p>
          <p className="text-2xl capitalize">{flameStatus}</p>
          <div className="mt-2 flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${flameStatus === 'on' ? 'bg-orange-500 animate-pulse' : 'bg-gray-400'}`} />
            <span className="text-sm text-gray-600">{flameStatus === 'on' ? 'Burner Active' : 'Burner Inactive'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
