import { Mail, Phone, ArrowRight, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    if (isSignUp && !name) {
      setError('Please enter your name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { error: authError } = isSignUp
        ? await signUp(email, password, name)
        : await signIn(email, password);

      if (authError) {
        setError(authError.message);
      } else {
        onLogin();
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-black">
      <div className="relative px-6 pt-16 pb-40 overflow-hidden">
        <img
          src="/Pi7_GIF_CMP (2) (1) (1).gif"
          alt="Fitness Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-orange-900/50 to-red-900/60"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <img
              src="/WhatsApp Image 2025-10-10 at 10.34.02 AM.jpeg"
              alt="Revive Out Logo"
              className="w-16 h-16 object-contain drop-shadow-2xl rounded-2xl"
              style={{ background: 'transparent', mixBlendMode: 'screen' }}
            />
            <div>
              <h1 className="text-lg font-normal text-white drop-shadow-lg">
                Revive Out
              </h1>
              <p className="text-orange-400 text-xs font-normal tracking-wide drop-shadow-lg">Get fit. Stay fit.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-black -mt-32 rounded-t-[2.5rem] px-6 pt-10 pb-8">
        <div className="max-w-sm mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
              {isSignUp ? 'Sign Up' : 'Log In'}
            </h2>
            <p className="text-gray-400 text-base">
              {isSignUp ? 'Create your account to get started' : 'Enter your details to continue'}
            </p>
          </div>

          <div className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your name"
                  className="w-full h-14 px-5 bg-gray-900 border-2 border-gray-800 rounded-xl focus:outline-none focus:border-orange-500 transition-all text-white font-semibold placeholder-gray-600"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter your email"
                className="w-full h-14 px-5 bg-gray-900 border-2 border-gray-800 rounded-xl focus:outline-none focus:border-orange-500 transition-all text-white font-semibold placeholder-gray-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter password"
                  className="w-full h-14 px-5 pr-12 bg-gray-900 border-2 border-gray-800 rounded-xl focus:outline-none focus:border-orange-500 transition-all text-white font-semibold placeholder-gray-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-5 p-4 bg-red-900/30 border-2 border-red-600/50 rounded-xl">
              <p className="text-sm text-red-400 text-center font-bold">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full h-16 mt-8 rounded-xl font-black text-white text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 uppercase tracking-wide"
          >
            {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Log In'}
            {!loading && <ArrowRight className="w-6 h-6" />}
          </button>

          {!isSignUp && (
            <div className="mt-6 text-center">
              <button className="text-sm text-gray-500 hover:text-orange-500 font-bold transition-colors">
                Forgot Password?
              </button>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-center text-sm text-gray-500">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                  setEmail('');
                  setPassword('');
                  setName('');
                }}
                className="font-black text-orange-600 hover:text-orange-500 transition-colors uppercase"
              >
                {isSignUp ? 'Log In' : 'Sign Up'}
              </button>
            </p>
          </div>

          {isSignUp && (
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-600 leading-relaxed px-4">
                By signing up, you agree to our{' '}
                <span className="text-orange-500 font-bold">Terms of Service</span> and{' '}
                <span className="text-orange-500 font-bold">Privacy Policy</span>
              </p>
            </div>
          )}

          <div className="mt-12 flex items-center justify-center gap-2 text-gray-600">
            <div className="h-px bg-gray-800 flex-1"></div>
            <span className="text-xs font-bold uppercase tracking-wider">Powered by Revive Out</span>
            <div className="h-px bg-gray-800 flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
