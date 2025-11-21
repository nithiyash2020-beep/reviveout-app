import { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-100 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[375px] h-[750px] bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 rounded-[3rem] shadow-2xl border-8 border-slate-800 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-800 rounded-b-3xl z-10"></div>
        <div className="h-full flex flex-col pt-10 pb-20 overflow-y-auto">
          {children}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-14 h-14 border-4 border-teal-200 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm">
          <div className="w-8 h-8 border-2 border-teal-300 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
