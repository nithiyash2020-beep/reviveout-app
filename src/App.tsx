import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { PhoneFrame } from './components/PhoneFrame';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CoachScreen } from './screens/CoachScreen';
import { DoctorScreen } from './screens/DoctorScreen';
import { ChatScreen } from './screens/ChatScreen';
import { MeditationScreen } from './screens/MeditationScreen';
import { MeditationPlayerScreen } from './screens/MeditationPlayerScreen';
import { MealPlanScreen } from './screens/MealPlanScreen';
import { ExerciseScreen } from './screens/ExerciseScreen';
import { HealthSyncScreen } from './screens/HealthSyncScreen';
import { WaterTrackerScreen } from './screens/WaterTrackerScreen';
import { MoveMeScreen } from './screens/MoveMeScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { ToolsScreen } from './screens/ToolsScreen';
import { Screen } from './types';

function App() {
  const { user, loading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');

  useEffect(() => {
    if (user && currentScreen === 'login') {
      setCurrentScreen('home');
    } else if (!user && currentScreen !== 'login') {
      setCurrentScreen('login');
    }
  }, [user, currentScreen]);

  if (loading) {
    return (
      <PhoneFrame>
        <div className="flex items-center justify-center min-h-full bg-gradient-to-b from-teal-50 via-cyan-50 to-blue-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-teal-700 font-medium">Loading...</p>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={() => setCurrentScreen('home')} />;
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'coach':
        return <CoachScreen onNavigate={setCurrentScreen} />;
      case 'doctor':
        return <DoctorScreen onNavigate={setCurrentScreen} />;
      case 'chat':
        return <ChatScreen onNavigate={setCurrentScreen} />;
      case 'meditation':
        return <MeditationScreen onNavigate={setCurrentScreen} />;
      case 'meditation-player':
        return <MeditationPlayerScreen onNavigate={setCurrentScreen} />;
      case 'meal-plan':
        return <MealPlanScreen onNavigate={setCurrentScreen} />;
      case 'exercise':
        return <ExerciseScreen onNavigate={setCurrentScreen} />;
      case 'health-sync':
        return <HealthSyncScreen onNavigate={setCurrentScreen} />;
      case 'water-tracker':
        return <WaterTrackerScreen onNavigate={setCurrentScreen} />;
      case 'move-me':
        return <MoveMeScreen onNavigate={setCurrentScreen} />;
      case 'reports':
        return <ReportsScreen onNavigate={setCurrentScreen} />;
      case 'tools':
        return <ToolsScreen onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return <PhoneFrame>{renderScreen()}</PhoneFrame>;
}

export default App;
