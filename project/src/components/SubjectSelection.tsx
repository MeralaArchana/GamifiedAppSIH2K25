import React from 'react';
import { Calculator, FlaskConical, BookOpen, ArrowLeft } from 'lucide-react';

interface SubjectSelectionProps {
  selectedClass: number;
  onSelectSubject: (subject: string) => void;
  onBack: () => void;
}

function SubjectSelection({ selectedClass, onSelectSubject, onBack }: SubjectSelectionProps) {
  const subjects = [
    {
      name: 'Math',
      icon: Calculator,
      color: 'bg-gradient-to-br from-blue-400 to-blue-600',
      emoji: '🔢',
      description: 'Numbers, calculations, and problem solving'
    },
    {
      name: 'Science',
      icon: FlaskConical,
      color: 'bg-gradient-to-br from-green-400 to-green-600',
      emoji: '🔬',
      description: 'Discover the wonders of the natural world'
    },
    {
      name: 'Language',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-purple-400 to-purple-600',
      emoji: '📖',
      description: 'Reading, writing, and communication skills'
    }
  ];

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
          <h1 className="text-3xl font-bold text-white">Class {selectedClass} Subjects</h1>
          <p className="text-white/80">Choose your learning adventure</p>
        </div>
        
        <div className="w-12"></div>
      </div>

      {/* Subject Cards */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subjects.map((subject, index) => (
            <button
              key={subject.name}
              onClick={() => onSelectSubject(subject.name)}
              className={`
                ${subject.color} 
                rounded-3xl shadow-2xl hover:shadow-3xl transform hover:scale-105 
                transition-all duration-500 p-8 text-white relative overflow-hidden
                animate-slide-in-up group
              `}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Floating Elements */}
              <div className="absolute top-4 right-4 text-4xl animate-bounce-slow">
                {subject.emoji}
              </div>
              
              {/* Main Content */}
              <div className="relative z-10 text-center">
                <div className="bg-white/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <subject.icon size={48} className="text-white" />
                </div>
                
                <h3 className="text-3xl font-bold mb-4">{subject.name}</h3>
                <p className="text-white/90 text-lg mb-6">{subject.description}</p>
                
                {/* Progress Indicator */}
                <div className="bg-white/20 rounded-full h-3 overflow-hidden mb-4">
                  <div className="bg-white h-full w-1/3 rounded-full"></div>
                </div>
                <p className="text-sm text-white/80">Progress: 33%</p>
                
                {/* Action Button */}
                <div className="mt-6 bg-white/20 backdrop-blur rounded-full px-6 py-3 font-semibold text-lg hover:bg-white/30 transition-colors inline-block">
                  Start Learning! 🚀
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/10 rounded-full animate-ping"></div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Message */}
      <div className="mt-12 text-center">
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 max-w-2xl mx-auto">
          <p className="text-white text-lg mb-2">
            🎮 Complete lessons to unlock achievements! 🎮
          </p>
          <p className="text-white/80">
            Each subject has exciting levels waiting for you to explore
          </p>
        </div>
      </div>
    </div>
  );
}

export default SubjectSelection;