import { AlertCircle, Flame, Wind } from 'lucide-react';

interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info';
  message: string;
  icon: 'gas' | 'fire' | 'chimney';
  timestamp: string;
}

interface AlertsPanelProps {
  alerts: Alert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'gas':
        return AlertCircle;
      case 'fire':
        return Flame;
      case 'chimney':
        return Wind;
      default:
        return AlertCircle;
    }
  };

  const alertConfig = {
    danger: {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      iconColor: 'text-red-600',
      textColor: 'text-red-800',
    },
    warning: {
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      iconColor: 'text-orange-600',
      textColor: 'text-orange-800',
    },
    info: {
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      iconColor: 'text-blue-600',
      textColor: 'text-blue-800',
    },
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="text-gray-700" size={24} />
        <h3 className="text-xl">Real-Time Alerts</h3>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No active alerts</p>
          <p className="text-sm mt-1">Your kitchen is running smoothly</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const config = alertConfig[alert.type];
            const Icon = getIcon(alert.icon);
            
            return (
              <div
                key={alert.id}
                className={`${config.bgColor} ${config.borderColor} border-l-4 p-4 rounded-lg`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`${config.iconColor} flex-shrink-0`} size={24} />
                  <div className="flex-1">
                    <p className={`${config.textColor}`}>{alert.message}</p>
                    <p className="text-xs text-gray-600 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
