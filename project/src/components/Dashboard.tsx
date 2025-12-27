import React from 'react';
import { ArrowLeft, Trophy, Star, Award, TrendingUp, Calendar } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface DashboardProps {
  onBack: () => void;
}

function Dashboard({ onBack }: DashboardProps) {
  const { state } = useAppContext();
  
  const getTotalLessonsCompleted = () => {
    let total = 0;
    Object.values(state.userProgress).forEach(subject => {
      Object.values(subject).forEach(lesson => {
        if (lesson.completed) total++;
      });
    });
    return total;
  };

  const getAverageScore = () => {
    let totalScore = 0;
    let count = 0;
    Object.values(state.userProgress).forEach(subject => {
      Object.values(subject).forEach(lesson => {
        if (lesson.completed) {
          totalScore += lesson.score;
          count++;
        }
      });
    });
    return count > 0 ? Math.round(totalScore / count) : 0;
  };

  const getTotalStars = () => {
    let total = 0;
    Object.values(state.userProgress).forEach(subject => {
      Object.values(subject).forEach(lesson => {
        if (lesson.completed) total += lesson.stars;
      });
    });
    return total;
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
          <h1 className="text-3xl font-bold text-white">Learning Dashboard</h1>
          <p className="text-white/80">Track your amazing progress!</p>
        </div>
        
        <div className="w-12"></div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 text-white text-center animate-scale-in">
          <Trophy size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{state.level}</div>
          <div className="text-sm opacity-80">Current Level</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-6 text-white text-center animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <Star size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{getTotalStars()}</div>
          <div className="text-sm opacity-80">Stars Earned</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-6 text-white text-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <Award size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{state.totalXP}</div>
          <div className="text-sm opacity-80">Total XP</div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 text-white text-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
          <TrendingUp size={32} className="mx-auto mb-2" />
          <div className="text-3xl font-bold">{getAverageScore()}%</div>
          <div className="text-sm opacity-80">Avg Score</div>
        </div>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Progress */}
        <div className="bg-white/10 backdrop-blur rounded-3xl p-6">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Calendar size={24} className="mr-3" />
            Weekly Progress
          </h3>
          
          <div className="space-y-4">
            {['Math', 'Science', 'Language'].map((subject, index) => {
              const progress = Math.random() * 100; // Mock data
              return (
                <div key={subject} className="animate-slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex justify-between text-white mb-2">
                    <span>{subject}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-1000"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Achievements */}
        <div className="bg-white/10 backdrop-blur rounded-3xl p-6">
          <h3 className="text-2xl font-bold text-white mb-6">Monthly Achievements</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-yellow-400/20 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🏆</div>
              <div className="text-white font-bold">{getTotalLessonsCompleted()}</div>
              <div className="text-white/80 text-sm">Lessons</div>
            </div>
            
            <div className="bg-blue-400/20 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-white font-bold">{state.badges.length}</div>
              <div className="text-white/80 text-sm">Badges</div>
            </div>
            
            <div className="bg-green-400/20 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🔥</div>
              <div className="text-white font-bold">7</div>
              <div className="text-white/80 text-sm">Day Streak</div>
            </div>
            
            <div className="bg-purple-400/20 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-white font-bold">{Math.round(state.petHappiness)}%</div>
              <div className="text-white/80 text-sm">Pet Happy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trophy Case */}
      <div className="bg-white/10 backdrop-blur rounded-3xl p-8">
        <h3 className="text-3xl font-bold text-white mb-6 text-center">🏆 Trophy Case 🏆</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {/* Sample trophies/badges */}
          {[
            { name: 'First Steps', emoji: '👶', earned: true },
            { name: 'Math Wizard', emoji: '🧙‍♂️', earned: getTotalLessonsCompleted() >= 5 },
            { name: 'Science Explorer', emoji: '🔬', earned: false },
            { name: 'Word Master', emoji: '📚', earned: false },
            { name: 'Star Collector', emoji: '⭐', earned: getTotalStars() >= 10 },
            { name: 'Perfect Score', emoji: '💯', earned: getAverageScore() === 100 },
            { name: 'Consistent Learner', emoji: '🎯', earned: false },
            { name: 'Pet Lover', emoji: '🐱', earned: state.petHappiness >= 80 },
          ].map((badge, index) => (
            <div 
              key={badge.name}
              className={`
                rounded-2xl p-4 text-center transition-all duration-300 hover:scale-105 animate-scale-in
                ${badge.earned 
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg' 
                  : 'bg-white/10 text-white/50'
                }
              `}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-2">{badge.emoji}</div>
              <div className="text-xs font-semibold">{badge.name}</div>
              {badge.earned && (
                <div className="animate-ping absolute inset-0 rounded-2xl bg-yellow-400 opacity-20"></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <p className="text-white/80 text-lg">
            Keep learning to unlock more amazing trophies! 🌟
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;