import { BackButton } from '../components/BackButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../types';

interface ReportsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ReportsScreen({ onNavigate }: ReportsScreenProps) {
  const reportItems = [
    'Meditation mins',
    'Calorie average',
    'Sleep duration',
    'Calorie burned',
    'Micros',
    'Water',
  ];

  return (
    <div className="px-6 bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 min-h-full py-6">
      <div className="flex items-center justify-between mb-6">
        <BackButton onClick={() => onNavigate('home')} />
        <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:shadow-md transition-all">
          Metrics reports
        </button>
      </div>

      <AppHeader subtitle="Reports" />

      <div className="mb-4">
        <h3 className="text-sm font-bold text-teal-900 mb-3">Report</h3>
      </div>

      <div className="border-2 border-purple-300 rounded-xl overflow-hidden bg-white/90 backdrop-blur-sm">
        <div className="bg-gradient-to-r from-purple-600 to-violet-600 px-4 py-2 border-b-2 border-purple-300">
          <h4 className="font-semibold text-center text-white">Table</h4>
        </div>
        {reportItems.map((item) => (
          <div key={item} className="flex border-b-2 border-purple-100 last:border-b-0">
            <div className="flex-1 px-4 py-3 border-r-2 border-purple-100 font-semibold text-sm text-teal-900">
              {item}
            </div>
            <div className="flex-1 px-4 py-3 text-sm text-teal-700">
              {/* Report value area */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
