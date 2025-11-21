import { BackButton } from '../components/BackButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../types';

interface MoveMeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function MoveMeScreen({ onNavigate }: MoveMeScreenProps) {
  return (
    <div className="px-6 bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 min-h-full py-6">
      <div className="mb-6">
        <BackButton onClick={() => onNavigate('home')} />
      </div>

      <AppHeader subtitle="Move Me" />

      <div className="space-y-4">
        <div className="bg-white/90 backdrop-blur-sm border-2 border-teal-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-md transition-all">
          <button className="w-full py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg font-semibold shadow-sm">
            7.00 am
          </button>
        </div>

        <div className="bg-white/90 backdrop-blur-sm border-2 border-teal-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-md transition-all">
          <button className="w-full py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg font-semibold shadow-sm">
            6.00 pm
          </button>
        </div>

        <div className="text-center text-sm text-teal-800 space-y-2 font-medium">
          <p>Every 60 mins notification for movement</p>
          <p>Or enter your schedule notification changes as of it</p>
        </div>
      </div>
    </div>
  );
}
