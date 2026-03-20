import { Lightbulb, ChevronRight } from 'lucide-react';

interface Suggestion {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
}

interface AISuggestionsProps {
  suggestions: Suggestion[];
}

export function AISuggestions({ suggestions }: AISuggestionsProps) {
  const priorityConfig = {
    high: {
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      iconColor: 'text-orange-600',
    },
    medium: {
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      iconColor: 'text-blue-600',
    },
    low: {
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-300',
      iconColor: 'text-gray-600',
    },
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 shadow-sm border border-purple-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Lightbulb className="text-white" size={20} />
        </div>
        <h3 className="text-xl">AI Assistant Suggestions</h3>
      </div>

      {suggestions.length === 0 ? (
        <div className="text-center py-6 text-gray-600">
          <p>No suggestions at the moment</p>
          <p className="text-sm mt-1">Everything is running optimally!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {suggestions.map((suggestion) => {
            const config = priorityConfig[suggestion.priority];
            
            return (
              <div
                key={suggestion.id}
                className={`${config.bgColor} ${config.borderColor} border-l-4 p-4 rounded-lg flex items-center justify-between gap-3 hover:shadow-md transition-shadow cursor-pointer`}
              >
                <div className="flex items-start gap-3 flex-1">
                  <Lightbulb className={`${config.iconColor} flex-shrink-0 mt-0.5`} size={20} />
                  <p className="text-gray-800">{suggestion.text}</p>
                </div>
                <ChevronRight className="text-gray-400 flex-shrink-0" size={20} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
