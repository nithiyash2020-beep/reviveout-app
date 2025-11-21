import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { useState } from 'react';
import { BackButton } from '../components/BackButton';
import { Screen } from '../types';

interface MeditationPlayerScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function MeditationPlayerScreen({ onNavigate }: MeditationPlayerScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="px-6">
      <div className="mb-6">
        <BackButton onClick={() => onNavigate('meditation')} />
      </div>

      <h2 className="text-lg font-semibold text-slate-800 mb-4">Revive out</h2>

      <div className="border-2 border-slate-300 rounded-2xl p-8 text-center">
        <p className="text-sm text-slate-600 mb-8">Music or<br />instructions</p>

        <div className="flex items-center justify-center gap-6">
          <button className="p-3 hover:bg-slate-50 rounded-full transition-colors">
            <SkipBack className="w-8 h-8 text-slate-700" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-4 bg-emerald-500 hover:bg-emerald-600 rounded-full transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-10 h-10 text-white" fill="white" />
            ) : (
              <Play className="w-10 h-10 text-white" fill="white" />
            )}
          </button>

          <button className="p-3 hover:bg-slate-50 rounded-full transition-colors">
            <SkipForward className="w-8 h-8 text-slate-700" />
          </button>
        </div>
      </div>
    </div>
  );
}
