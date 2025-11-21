import { useState } from 'react';
import { Menu, Search, User, Home, Wrench, TrendingUp, FileText, Stethoscope, MessageCircle, Phone, Sparkles, Utensils, Dumbbell, Activity, LogOut, Droplets, Zap } from 'lucide-react';
import { Screen } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { user, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  const getUserName = () => {
    if (user?.user_metadata?.name) {
      return user.user_metadata.name;
    }
    return user?.email?.split('@')[0] || 'User';
  };

  return (
    <div className="px-5 bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50 min-h-full py-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <img
            src="/WhatsApp Image 2025-10-10 at 10.34.02 AM.jpeg"
            alt="Revive Out Logo"
            className="w-12 h-12 object-contain rounded-lg"
          />
          <div className="flex flex-col">
            <h1 className="text-base font-semibold text-teal-800 leading-none">Revive Out</h1>
            <p className="text-xs text-teal-600">Health & Wellness</p>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 hover:shadow-lg transition-all flex items-center justify-center backdrop-blur-sm"
          >
            <User className="w-5 h-5 text-white" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-blue-200 p-4 z-50">
              <div className="mb-3 pb-3 border-b border-blue-100">
                <p className="text-sm font-semibold text-teal-900 mb-1">Welcome!</p>
                <p className="text-xs text-teal-700 font-medium truncate">{getUserName()}</p>
                <p className="text-xs text-teal-600 truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold text-sm hover:shadow-md transition-all"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
        <input
          type="text"
          placeholder="Search"
          className="w-full h-10 pl-10 pr-4 bg-white/80 backdrop-blur-sm border border-teal-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors text-sm"
        />
      </div>

      <div className="mb-8">
        <div className="grid grid-cols-4 gap-4">
          <button onClick={() => onNavigate('coach')} className="flex flex-col items-center gap-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center justify-center shadow-md">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-teal-800 text-center leading-tight font-medium">Coach up</span>
          </button>
          <button onClick={() => onNavigate('doctor')} className="flex flex-col items-center gap-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center justify-center shadow-md">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-teal-800 text-center leading-tight font-medium">Doctor</span>
          </button>
          <button onClick={() => onNavigate('chat')} className="flex flex-col items-center gap-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center justify-center shadow-md">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-teal-800 text-center leading-tight font-medium">Chat</span>
          </button>
          <button className="flex flex-col items-center gap-2 group">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center justify-center shadow-md">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-teal-800 text-center leading-tight font-medium">Expert</span>
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        <button
          onClick={() => onNavigate('meditation')}
          className="relative w-full h-16 rounded-2xl text-lg font-semibold overflow-hidden shadow-sm hover:shadow-md transition-all group"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/80 to-violet-600/80 group-hover:from-violet-600/90 group-hover:to-violet-700/90 transition-all"></div>
          <div className="relative flex items-center justify-center gap-3 text-white z-10">
            <Sparkles className="w-5 h-5" />
            Meditation
          </div>
        </button>
        <button
          onClick={() => onNavigate('meal-plan')}
          className="relative w-full h-16 rounded-2xl text-lg font-semibold overflow-hidden shadow-sm hover:shadow-md transition-all group"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/80 to-orange-600/80 group-hover:from-orange-600/90 group-hover:to-orange-700/90 transition-all"></div>
          <div className="relative flex items-center justify-center gap-3 text-white z-10">
            <Utensils className="w-5 h-5" />
            Meal plan
          </div>
        </button>
        <button
          onClick={() => onNavigate('exercise')}
          className="relative w-full h-16 rounded-2xl text-lg font-semibold overflow-hidden shadow-sm hover:shadow-md transition-all group"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500/80 to-sky-600/80 group-hover:from-sky-600/90 group-hover:to-sky-700/90 transition-all"></div>
          <div className="relative flex items-center justify-center gap-3 text-white z-10">
            <Dumbbell className="w-5 h-5" />
            Exercise
          </div>
        </button>
        <button
          onClick={() => onNavigate('health-sync')}
          className="relative w-full h-16 rounded-2xl text-lg font-semibold overflow-hidden shadow-sm hover:shadow-md transition-all group"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/80 to-emerald-600/80 group-hover:from-emerald-600/90 group-hover:to-emerald-700/90 transition-all"></div>
          <div className="relative flex items-center justify-center gap-3 text-white z-10">
            <Activity className="w-5 h-5" />
            Health sync
          </div>
        </button>
        <button
          onClick={() => onNavigate('water-tracker')}
          className="relative w-full h-16 rounded-2xl text-lg font-semibold overflow-hidden shadow-sm hover:shadow-md transition-all group"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/80 to-cyan-500/80 group-hover:from-blue-600/90 group-hover:to-cyan-600/90 transition-all"></div>
          <div className="relative flex items-center justify-center gap-3 text-white z-10">
            <Droplets className="w-5 h-5" />
            Water Tracker
          </div>
        </button>
      </div>

      <div className="mt-auto pt-6 border-t border-teal-100/50">
        <div className="grid grid-cols-4 gap-1">
          <button className="flex flex-col items-center gap-1.5 py-2 rounded-lg group">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-sm">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-teal-900 font-medium">Home</span>
          </button>
          <button onClick={() => onNavigate('tools')} className="flex flex-col items-center gap-1.5 py-2 rounded-lg hover:bg-white/40 transition-colors group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl group-hover:shadow-md transition-all flex items-center justify-center shadow-sm">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-teal-900 font-medium">Tools</span>
          </button>
          <button onClick={() => onNavigate('move-me')} className="flex flex-col items-center gap-1.5 py-2 rounded-lg hover:bg-white/40 transition-colors group">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl group-hover:shadow-md transition-all flex items-center justify-center shadow-sm">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-teal-900 font-medium">Move</span>
          </button>
          <button onClick={() => onNavigate('reports')} className="flex flex-col items-center gap-1.5 py-2 rounded-lg hover:bg-white/40 transition-colors group">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl group-hover:shadow-md transition-all flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-teal-900 font-medium">Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
}
