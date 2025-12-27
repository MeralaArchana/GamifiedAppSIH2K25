import React from 'react';
import { ArrowLeft, Lock, Star, Trophy } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface GameMapProps {
  subject: string;
  classNum: number;
  onSelectLesson: (lessonNum: number) => void;
  onBack: () => void;
}

function GameMap({ subject, classNum, onSelectLesson, onBack }: GameMapProps) {
  const { state } = useAppContext();
  const lessons = Array.from({ length: 8 }, (_, i) => i + 1);
  
  const isLessonUnlocked = (lessonNum: number) => {
    if (lessonNum === 1) return true;
    const previousLesson = state.userProgress[subject]?.[lessonNum - 1];
    return previousLesson?.completed || false;
  };

  const getLessonStars = (lessonNum: number) => {
    return state.userProgress[subject]?.[lessonNum]?.stars || 0;
  };

  const isLessonCompleted = (lessonNum: number) => {
    return state.userProgress[subject]?.[lessonNum]?.completed || false;
  };

  const getPathPosition = (index: number) => {
    // Create a winding path
    const positions = [
      { x: 10, y: 80 },   // Start bottom left
      { x: 25, y: 65 },
      { x: 40, y: 70 },
      { x: 60, y: 55 },
      { x: 75, y: 40 },
      { x: 60, y: 25 },
      { x: 40, y: 30 },
      { x: 80, y: 10 },   // End top right
    ];
    return positions[index] || { x: 50, y: 50 };
  };

  return (
    <div className="min-h-screen p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="animate-float absolute top-20 left-20 w-32 h-32 bg-yellow-300 rounded-full"></div>
        <div className="animate-float-delayed absolute bottom-20 right-20 w-24 h-24 bg-pink-300 rounded-full"></div>
        <div className="animate-float absolute top-1/2 left-1/4 w-20 h-20 bg-green-300 rounded-full"></div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <button
          onClick={onBack}
          className="bg-white/20 backdrop-blur rounded-full p-3 hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={24} className="text-white" />
        </button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">{subject} Adventure</h1>
          <p className="text-white/80">Class {classNum} Learning Path</p>
        </div>
        
        <div className="bg-white/20 backdrop-blur rounded-full px-4 py-2">
          <span className="text-white font-semibold">{state.totalXP} XP</span>
        </div>
      </div>

      {/* Game Map */}
      <div className="relative w-full h-96 md:h-screen max-h-screen bg-white/10 backdrop-blur rounded-3xl overflow-hidden">
        {/* Path SVG */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <path
            d="M 10,80 Q 25,65 40,70 Q 60,55 75,40 Q 60,25 40,30 Q 80,10 80,10"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            className="animate-dash"
          />
        </svg>

        {/* Lessons */}
        {lessons.map((lessonNum, index) => {
          const position = getPathPosition(index);
          const unlocked = isLessonUnlocked(lessonNum);
          const completed = isLessonCompleted(lessonNum);
          const stars = getLessonStars(lessonNum);
          
          return (
            <button
              key={lessonNum}
              onClick={() => unlocked && onSelectLesson(lessonNum)}
              disabled={!unlocked}
              className={`
                absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500
                ${unlocked ? 'hover:scale-110' : 'cursor-not-allowed'}
                animate-scale-in
              `}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div className={`
                w-16 h-16 rounded-full shadow-lg flex items-center justify-center relative
                ${completed 
                  ? 'bg-gradient-to-br from-green-400 to-green-600' 
                  : unlocked 
                    ? 'bg-gradient-to-br from-blue-400 to-blue-600 animate-pulse' 
                    : 'bg-gray-400'}
              `}>
                {!unlocked ? (
                  <Lock size={24} className="text-white" />
                ) : completed ? (
                  <Trophy size={24} className="text-white" />
                ) : (
                  <span className="text-white font-bold text-lg">{lessonNum}</span>
                )}

                {/* Glowing effect for unlocked lessons */}
                {unlocked && !completed && (
                  <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30"></div>
                )}

                {/* Stars for completed lessons */}
                {completed && stars > 0 && (
                  <div className="absolute -top-2 -right-2 flex">
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star key={i} size={12} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                )}
              </div>

              {/* Lesson Title */}
              <div className="mt-2 bg-white/90 backdrop-blur rounded-lg px-3 py-1">
                <p className="text-xs font-semibold text-gray-800">
                  Lesson {lessonNum}
                </p>
              </div>

              {/* Treasure Chest for completed lessons */}
              {completed && (
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <div className="text-2xl animate-bounce">💎</div>
                </div>
              )}
            </button>
          );
        })}

        {/* Final Treasure */}
        <div className="absolute top-4 right-8 animate-bounce-slow">
          <div className="text-6xl">🏆</div>
          <p className="text-white text-center text-sm font-bold mt-2">Complete All!</p>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="mt-8 bg-white/10 backdrop-blur rounded-2xl p-6 relative z-10">
        <div className="flex justify-between items-center text-white">
          <div>
            <h3 className="text-xl font-bold mb-2">Your Progress</h3>
            <p className="text-sm opacity-80">Keep learning to unlock more adventures!</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">
              {lessons.filter(l => isLessonCompleted(l)).length}/{lessons.length}
            </div>
            <p className="text-sm opacity-80">Lessons Completed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameMap;