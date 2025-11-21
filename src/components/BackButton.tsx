import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
}

export function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-12 h-12 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center"
    >
      <ArrowLeft className="w-6 h-6 text-slate-700" />
    </button>
  );
}
