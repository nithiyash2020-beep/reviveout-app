import { BackButton } from '../components/BackButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../types';

interface ToolsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ToolsScreen({ onNavigate }: ToolsScreenProps) {
  const tools = [
    { title: 'Bmi\ncalculator', col: 1 },
    { title: 'Bmr\nbasic\nmetabolic\nrate', col: 2 },
    { title: 'Body fat\npercentage', col: 1 },
    { title: 'Waist to hip\nratio', col: 2 },
    { title: 'Ideal body\nweight', col: 1 },
    { title: 'Lean\nbodymass', col: 2 },
  ];

  return (
    <div className="px-6 bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 min-h-full py-6">
      <div className="mb-6">
        <BackButton onClick={() => onNavigate('home')} />
      </div>

      <AppHeader subtitle="Tools" />

      <div className="grid grid-cols-2 gap-4">
        {tools.map((tool, index) => (
          <button
            key={index}
            className="bg-white/90 backdrop-blur-sm border-2 border-teal-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-md transition-all text-center"
          >
            <p className="text-sm font-semibold text-teal-900 whitespace-pre-line">{tool.title}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
