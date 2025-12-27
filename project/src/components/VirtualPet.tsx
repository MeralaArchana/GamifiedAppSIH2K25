import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Zap, Gift } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface VirtualPetProps {
  onBack: () => void;
}

function VirtualPet({ onBack }: VirtualPetProps) {
  const { state, dispatch } = useAppContext();
  const [petMood, setPetMood] = useState<'happy' | 'neutral' | 'sad'>('neutral');
  const [showFeedAnimation, setShowFeedAnimation] = useState(false);

  useEffect(() => {
    if (state.petHappiness >= 80) setPetMood('happy');
    else if (state.petHappiness >= 40) setPetMood('neutral');
    else setPetMood('sad');
  }, [state.petHappiness]);

  const canFeedToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return state.lastFeedDate !== today;
  };

  const feedPet = () => {
    if (canFeedToday()) {
      dispatch({ type: 'FEED_PET' });
      setShowFeedAnimation(true);
      setTimeout(() => setShowFeedAnimation(false), 2000);
    }
  };

  const getPetEmoji = () => {
    switch (petMood) {
      case 'happy': return '😸';
      case 'sad': return '😿';
      default: return '😺';
    }
  };

  const getPetMessage = () => {
    switch (petMood) {
      case 'happy': return "I'm so happy! You're doing great with your studies!";
      case 'sad': return "I miss learning with you... Complete some lessons!";
      default: return "Ready to learn together? Let's go on an adventure!";
    }
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="bg-white/20 backdrop-blur rounded-full p-3 hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={24} className="text-white" />
        </button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Your Learning Buddy</h1>
          <p className="text-white/80">Take care of your virtual pet!</p>
        </div>
        
        <div className="w-12"></div>
      </div>

      {/* Pet Display */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-center relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="animate-float absolute top-10 left-10 w-8 h-8 bg-pink-300 rounded-full"></div>
            <div className="animate-float-delayed absolute top-20 right-10 w-6 h-6 bg-yellow-300 rounded-full"></div>
            <div className="animate-float absolute bottom-20 left-1/4 w-10 h-10 bg-blue-300 rounded-full"></div>
          </div>

          {/* Pet */}
          <div className="relative z-10">
            <div className={`text-9xl mb-6 transition-all duration-500 ${showFeedAnimation ? 'animate-bounce scale-110' : 'animate-bounce-slow'}`}>
              {getPetEmoji()}
            </div>
            
            {/* Pet Name */}
            <h2 className="text-3xl font-bold text-white mb-4">Studdy</h2>
            
            {/* Pet Message */}
            <div className="bg-white/20 rounded-2xl p-6 mb-6">
              <p className="text-white text-xl italic">"{getPetMessage()}"</p>
            </div>

            {/* Pet Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-pink-400/20 rounded-xl p-4">
                <Heart size={32} className="mx-auto mb-2 text-pink-400" />
                <div className="text-white font-bold text-xl">{state.petHappiness}%</div>
                <div className="text-white/80 text-sm">Happiness</div>
                <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                  <div 
                    className="bg-pink-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${state.petHappiness}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="bg-blue-400/20 rounded-xl p-4">
                <Zap size={32} className="mx-auto mb-2 text-blue-400" />
                <div className="text-white font-bold text-xl">{state.level}</div>
                <div className="text-white/80 text-sm">Level</div>
              </div>
              
              <div className="bg-green-400/20 rounded-xl p-4">
                <Gift size={32} className="mx-auto mb-2 text-green-400" />
                <div className="text-white font-bold text-xl">{state.badges.length}</div>
                <div className="text-white/80 text-sm">Rewards</div>
              </div>
            </div>

            {/* Feed Button */}
            <button
              onClick={feedPet}
              disabled={!canFeedToday()}
              className={`
                font-bold text-xl px-8 py-4 rounded-full shadow-lg transform transition-all duration-300
                ${canFeedToday() 
                  ? 'bg-yellow-400 hover:bg-yellow-500 text-blue-900 hover:scale-105 hover:shadow-xl animate-pulse' 
                  : 'bg-gray-400 text-gray-700 cursor-not-allowed'
                }
              `}
            >
              {canFeedToday() ? '🍎 Feed Studdy' : '✅ Already Fed Today!'}
            </button>

            {/* Feed Animation */}
            {showFeedAnimation && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-ping text-6xl">❤️</div>
              </div>
            )}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mt-8">
          <h3 className="text-xl font-bold text-white mb-4">🌟 Pet Care Tips</h3>
          <div className="space-y-3 text-white">
            <p>• Complete lessons daily to keep Studdy happy! 📚</p>
            <p>• Feed Studdy once per day after finishing lessons 🍎</p>
            <p>• The happier Studdy is, the more bonuses you get! 💎</p>
            <p>• Studdy grows stronger as you level up together! 💪</p>
          </div>
        </div>

        {/* Pet Evolution Preview */}
        <div className="bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur rounded-2xl p-6 mt-6">
          <h3 className="text-xl font-bold text-white mb-4 text-center">🔮 Pet Evolution</h3>
          <div className="flex justify-center space-x-8">
            <div className="text-center">
              <div className="text-4xl mb-2">😿</div>
              <div className="text-white text-sm">Sad (0-39%)</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">😺</div>
              <div className="text-white text-sm">Happy (40-79%)</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">😸</div>
              <div className="text-white text-sm">Super Happy (80%+)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VirtualPet;