import { BackButton } from '../components/BackButton';
import { Screen } from '../types';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { ExpertContactModal } from '../components/ExpertContactModal';

interface MeditationScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function MeditationScreen({ onNavigate }: MeditationScreenProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const categories = [
    {
      name: 'Mindfulness Meditation',
      badge: 'Most Popular',
      image: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-purple-600 to-violet-600',
      features: [
        'FREE trial session available',
        'Sessions start from ₹499/month',
        'Reduce stress and anxiety',
        'Improve focus and concentration',
        'Daily guided sessions with experts'
      ],
      subcategories: ['Morning', 'Evening', 'Quick 5min', 'Deep']
    },
    {
      name: 'Sleep & Relaxation',
      badge: null,
      image: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-blue-600 to-cyan-600',
      subcategories: ['Sleep Stories', 'Sounds', 'Music', 'More...'],
      features: [
        'Unlimited access to sleep sounds',
        'Premium content from ₹299/month',
        'Calming bedtime stories',
        'Nature sounds and white noise',
        'Fall asleep faster and sleep better'
      ]
    },
    {
      name: 'Breathing Exercises',
      badge: null,
      image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-teal-600 to-green-600',
      subcategories: ['Box', '4-7-8', 'Alternate', 'More...'],
      features: [
        'Completely FREE forever',
        'Learn proper breathing techniques',
        'Reduce stress instantly',
        'Multiple breathing patterns',
        'Guided audio instructions'
      ]
    }
  ];

  return (
    <div className="px-6 bg-black min-h-full py-6">
      <div className="flex items-center justify-between mb-6">
        <BackButton onClick={() => onNavigate('home')} />
        <button
          onClick={() => setShowContactModal(true)}
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          Talk to an expert
        </button>
      </div>

      <ExpertContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Meditation</h1>
      </div>

      <div className="space-y-6 pb-8">
        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-3xl overflow-hidden shadow-lg"
          >
            <div className="relative h-56 overflow-hidden">
              {category.badge && (
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-purple-600 rounded-full z-10">
                  <span className="text-xs font-semibold text-white">{category.badge}</span>
                </div>
              )}

              {category.subcategories.length > 0 && (
                <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end max-w-[50%] z-10">
                  {category.subcategories.map((sub, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-gray-700/80 backdrop-blur-sm rounded-full text-xs text-white font-medium"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              )}

              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-75`}></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <div className="space-y-1">
                  <div className="text-xs text-white/95">
                    • {category.features[0]}
                  </div>
                  <div className="text-xs text-white/95">
                    • {category.features[1]}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3 mb-6">
                {category.features.slice(2).map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3 bg-transparent border-2 border-gray-700 text-white rounded-xl text-sm font-semibold hover:border-gray-600 transition-all">
                  Know More
                </button>
                <button
                  onClick={() => onNavigate('meditation-player')}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                >
                  Start Session
                </button>
              </div>
            </div>
          </div>
        ))}

        <div className="mt-8 p-6 bg-gray-900 rounded-3xl">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-lg">💬</span>
            </div>
            <h4 className="text-lg font-semibold text-white">What people are saying</h4>
          </div>
          <div className="flex gap-2">
            <div className="h-1 flex-1 bg-green-500 rounded-full"></div>
            <div className="h-1 flex-1 bg-gray-700 rounded-full"></div>
            <div className="h-1 flex-1 bg-green-500 rounded-full"></div>
            <div className="h-1 flex-1 bg-gray-700 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
