interface AppHeaderProps {
  subtitle?: string;
}

export function AppHeader({ subtitle }: AppHeaderProps) {
  return (
    <div className="text-center mb-6">
      <div className="flex items-center justify-center gap-3 mb-2">
        <img
          src="/WhatsApp Image 2025-10-10 at 10.34.02 AM.jpeg"
          alt="Revive Out Logo"
          className="w-10 h-10 object-contain"
        />
        <h2 className="text-lg font-normal text-teal-800">
          Revive Out
        </h2>
      </div>
      {subtitle && (
        <h3 className="text-lg font-bold text-teal-900">{subtitle}</h3>
      )}
    </div>
  );
}
