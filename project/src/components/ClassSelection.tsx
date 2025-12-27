import React from 'react';
import { GraduationCap, Trophy, Heart, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ClassSelectionProps {
  onSelectClass: (classNum: number) => void;
  onShowDashboard: () => void;
  onShowPet: () => void;
  onShowProfile: () => void;
}

function ClassSelection({ onSelectClass, onShowDashboard, onShowPet, onShowProfile }: ClassSelectionProps) {
  const { state } = useAppContext();
  
  const classes = Array.from({ length: 10 }, (_, i) => i + 1);
  
  const getClassColor = (classNum: number) => {
    const colors = [
      'bg-red-400 hover:bg-red-500',
      'bg-orange-400 hover:bg-orange-500',
      'bg-yellow-400 hover:bg-yellow-500',
      'bg-green-400 hover:bg-green-500',
      'bg-blue-400 hover:bg-blue-500',
      'bg-indigo-400 hover:bg-indigo-500',
      'bg-purple-400 hover:bg-purple-500',
      'bg-pink-400 hover:bg-pink-500',
      'bg-teal-400 hover:bg-teal-500',
      'bg-cyan-400 hover:bg-cyan-500',
    ];
    return colors[(classNum - 1) % colors.length];
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-4">
          <div className="bg-white rounded-full p-2">
            <GraduationCap size={32} className="text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Choose Your Class</h1>
            <p className="text-white/80">Select your grade to start learning</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onShowDashboard}
            className="bg-white/20 backdrop-blur rounded-full p-3 hover:bg-white/30 transition-colors"
          >
            <Trophy size={24} className="text-white" />
          </button>
          <button
            onClick={onShowProfile}
            className="bg-white/20 backdrop-blur rounded-full p-3 hover:bg-white/30 transition-colors"
          >
            <GraduationCap size={24} className="text-white" />
          </button>
          <button
            onClick={onShowPet}
            className="bg-white/20 backdrop-blur rounded-full p-3 hover:bg-white/30 transition-colors relative"
          >
            <Heart size={24} className="text-white" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white/10 backdrop-blur rounded-2xl p-4 mb-8">
        <div className="flex justify-between items-center text-white">
          <div>
            <p className="text-sm opacity-80">Level {state.level}</p>
            <p className="text-2xl font-bold">{state.totalXP} XP</p>
          </div>
          <div>
            <p className="text-sm opacity-80">Pet Happiness</p>
            <div className="flex items-center space-x-2">
              <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-pink-400 transition-all duration-500"
                  style={{ width: `${state.petHappiness}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold">{state.petHappiness}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Class Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
        {classes.map((classNum) => (
          <button
            key={classNum}
            onClick={() => onSelectClass(classNum)}
            className={`
              ${getClassColor(classNum)} 
              text-white font-bold text-2xl rounded-2xl shadow-lg 
              hover:shadow-xl transform hover:scale-105 transition-all duration-300
              aspect-square flex flex-col items-center justify-center
              animate-scale-in-stagger relative overflow-hidden
            `}
            style={{ animationDelay: `${classNum * 0.1}s` }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="text-4xl mb-2">📚</div>
              <div>Class {classNum}</div>
              <div className="text-xs mt-1 opacity-80">
                {classNum === 1 ? '1st Grade' : 
                 classNum === 2 ? '2nd Grade' :
                 classNum === 3 ? '3rd Grade' :
                 `${classNum}th Grade`}
              </div>
            </div>

            {/* Completion Badge */}
            <div className="absolute top-2 right-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-xs">⭐</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Fun Facts */}
      <div className="mt-12 text-center">
        <p className="text-white/80 text-lg">
          🌟 Complete lessons to unlock new adventures! 🌟
        </p>
      </div>
    </div>
  );
}

export default ClassSelection;