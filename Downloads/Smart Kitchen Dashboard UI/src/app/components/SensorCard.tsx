import { LucideIcon } from 'lucide-react';

interface SensorCardProps {
  name: string;
  status: 'normal' | 'warning' | 'alert';
  value: string;
  icon: LucideIcon;
  unit?: string;
}

export function SensorCard({ name, status, value, icon: Icon, unit }: SensorCardProps) {
  const statusConfig = {
    normal: {
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      dotColor: 'bg-green-500',
      textColor: 'text-green-700',
    },
    warning: {
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      dotColor: 'bg-orange-500',
      textColor: 'text-orange-700',
    },
    alert: {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      dotColor: 'bg-red-500',
      textColor: 'text-red-700',
    },
  };

  const config = statusConfig[status];

  return (
    <div className={`${config.bgColor} ${config.borderColor} border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 bg-white rounded-lg`}>
          <Icon className="text-gray-700" size={24} />
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${config.dotColor} animate-pulse`} />
          <span className={`text-xs capitalize ${config.textColor}`}>{status}</span>
        </div>
      </div>
      
      <h4 className="text-gray-700 mb-2">{name}</h4>
      
      <div className="flex items-baseline gap-1">
        <span className="text-3xl">{value}</span>
        {unit && <span className="text-gray-600 text-sm">{unit}</span>}
      </div>
    </div>
  );
}
