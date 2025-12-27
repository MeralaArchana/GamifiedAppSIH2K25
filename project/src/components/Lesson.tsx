import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface LessonProps {
  subject: string;
  lessonNum: number;
  onComplete: () => void;
  onBack: () => void;
}

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

function Lesson({ subject, lessonNum, onComplete, onBack }: LessonProps) {
  const { dispatch } = useAppContext();
  const [currentStep, setCurrentStep] = useState<'lesson' | 'quiz' | 'results'>('lesson');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Sample lesson content based on subject
  const getLessonContent = () => {
    const contents = {
      Math: {
        title: `Numbers in Real Life - Lesson ${lessonNum}`,
        content: `Numbers are everywhere around us! When you buy candy at the store, count your toys, or check the time on a clock - you're using math! Let's explore how numbers help us in our daily adventures.`,
        example: `🏪 At the Store: "I have 5 coins and want to buy 3 apples. Each apple costs 1 coin. Do I have enough?" Let's find out together!`,
        realLifeExample: {
          scenario: "Shopping Adventure",
          description: "Help Maya buy fruits at the market!",
          visual: "🛒 Maya has 10 rupees. Apples cost 2 rupees each, bananas cost 1 rupee each. She wants 3 apples and 4 bananas.",
          question: "Does Maya have enough money?"
        }
      },
      Science: {
        title: `Animals Around Us - Lesson ${lessonNum}`,
        content: `Animals are amazing creatures that live all around us! From the birds in your backyard to the fish in the river, each animal has special superpowers that help them survive and thrive in their homes.`,
        example: `🐘 Did you know elephants use their trunks like we use our hands? They can pick up tiny peanuts or lift heavy logs!`,
        realLifeExample: {
          scenario: "Backyard Safari",
          description: "Discover the animals living near your home!",
          visual: "🏡 In your garden: Ants work together like a team, birds build nests like houses, and cats hunt like tiny tigers!",
          question: "What animals have you seen near your home?"
        }
      },
      Language: {
        title: `Words That Tell Stories - Lesson ${lessonNum}`,
        content: `Words are like magic spells! They help us share our thoughts, tell exciting stories, and talk to our friends and family. Every word is made of letters, just like how houses are made of bricks!`,
        example: `📖 When you say "I love ice cream!" - you're using words to share your feelings. Each word has a special job in the sentence!`,
        realLifeExample: {
          scenario: "Message to a Friend",
          description: "Learn how words help us communicate!",
          visual: "💌 Raj wants to invite his friend to play. He writes: 'Come play with me!' Each word helps share his message.",
          question: "What message would you write to a friend?"
        }
      }
    };
    return contents[subject as keyof typeof contents] || contents.Math;
  };

  const getQuizQuestions = (): Question[] => {
    const quizzes = {
      Math: [
        {
          question: "Maya wants to buy 3 apples. Each apple costs 2 rupees. How much money does she need?",
          options: ["4 rupees", "5 rupees", "6 rupees", "7 rupees"],
          correctAnswer: 2
        },
        {
          question: "If you have 8 marbles and give 3 to your friend, how many marbles do you have left?",
          options: ["4 marbles", "5 marbles", "6 marbles", "7 marbles"],
          correctAnswer: 1
        },
        {
          question: "A pizza is cut into 8 slices. If you eat 2 slices, how many slices are left?",
          options: ["5 slices", "6 slices", "7 slices", "8 slices"],
          correctAnswer: 1
        }
      ],
      Science: [
        {
          question: "Which animal uses its trunk to pick up food?",
          options: ["Lion", "Elephant", "Monkey", "Tiger"],
          correctAnswer: 1
        },
        {
          question: "Where do fish breathe underwater?",
          options: ["Through their nose", "Through their gills", "Through their mouth", "They don't breathe"],
          correctAnswer: 1
        },
        {
          question: "What do plants need from the sun to grow?",
          options: ["Heat only", "Light only", "Both heat and light", "Nothing from the sun"],
          correctAnswer: 2
        }
      ],
      Language: [
        {
          question: "Which word describes how you feel when you're happy?",
          options: ["Sad", "Angry", "Joyful", "Tired"],
          correctAnswer: 2
        },
        {
          question: "What do we call a word that describes an action?",
          options: ["Noun", "Verb", "Color", "Number"],
          correctAnswer: 1
        },
        {
          question: "How many words are in this sentence: 'I love my family'?",
          options: ["3 words", "4 words", "5 words", "6 words"],
          correctAnswer: 1
        }
      ]
    };
    return quizzes[subject as keyof typeof quizzes] || quizzes.Math;
  };

  const lessonContent = getLessonContent();
  const questions = getQuizQuestions();

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);
    
    setTimeout(() => {
      setAnswers([...answers, answerIndex]);
      setShowFeedback(false);
      setSelectedAnswer(null);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Calculate results
        const correctAnswers = answers.concat([answerIndex]).filter(
          (answer, index) => answer === questions[index].correctAnswer
        ).length;
        
        const stars = correctAnswers === questions.length ? 3 : correctAnswers >= 2 ? 2 : 1;
        const score = Math.round((correctAnswers / questions.length) * 100);
        
        dispatch({
          type: 'COMPLETE_LESSON',
          payload: { subject, lesson: lessonNum, score, stars }
        });
        
        setCurrentStep('results');
      }
    }, 2000);
  };

  const renderLesson = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">{lessonContent.title}</h2>
        
        <div className="prose prose-lg prose-invert max-w-none">
          <div className="text-xl leading-relaxed mb-8">
            {lessonContent.content}
          </div>
          
          <div className="bg-yellow-400/20 rounded-2xl p-6 mb-8">
            <h3 className="text-2xl font-semibold mb-4">💡 Example:</h3>
            <p className="text-xl">{lessonContent.example}</p>
          </div>
          
          {/* Interactive Animation */}
          <div className="text-center">
            <div className="inline-block animate-bounce-slow text-8xl mb-6">
              {subject === 'Math' ? '🔢' : subject === 'Science' ? '🔬' : '📚'}
            </div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <button
            onClick={() => setCurrentStep('quiz')}
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Take the Quiz! 🎯
          </button>
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Quiz Time! 🎯</h2>
            <p className="text-lg opacity-80">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            
            {/* Progress Bar */}
            <div className="w-full bg-white/20 rounded-full h-4 mt-4">
              <div 
                className="bg-blue-400 h-4 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold mb-8">{question.question}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`
                    p-4 rounded-2xl text-lg font-semibold transition-all duration-300 transform hover:scale-105
                    ${showFeedback 
                      ? index === question.correctAnswer 
                        ? 'bg-green-500 text-white' 
                        : index === selectedAnswer 
                          ? 'bg-red-500 text-white' 
                          : 'bg-white/20 text-white/50'
                      : 'bg-white/20 hover:bg-white/30 text-white'
                    }
                  `}
                >
                  {option}
                  {showFeedback && index === question.correctAnswer && (
                    <CheckCircle size={24} className="inline ml-2" />
                  )}
                  {showFeedback && index === selectedAnswer && index !== question.correctAnswer && (
                    <XCircle size={24} className="inline ml-2" />
                  )}
                </button>
              ))}
            </div>
            
            {showFeedback && (
              <div className="mt-6 animate-fade-in">
                <div className={`text-2xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {isCorrect ? '🎉 Correct!' : '❌ Try again next time!'}
                </div>
                {isCorrect && <div className="text-lg mt-2">Great job! You're learning so well! 🌟</div>}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const correctAnswers = answers.filter(
      (answer, index) => answer === questions[index].correctAnswer
    ).length;
    const stars = correctAnswers === questions.length ? 3 : correctAnswers >= 2 ? 2 : 1;
    const score = Math.round((correctAnswers / questions.length) * 100);
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-white text-center">
          <div className="animate-scale-in">
            <h2 className="text-4xl font-bold mb-6">🎉 Lesson Complete!</h2>
            
            <div className="text-8xl mb-6 animate-bounce-slow">
              {stars === 3 ? '🏆' : stars === 2 ? '🥈' : '🥉'}
            </div>
            
            <div className="bg-white/20 rounded-2xl p-6 mb-8">
              <div className="text-6xl font-bold mb-4">{score}%</div>
              <div className="flex justify-center space-x-2 mb-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={32} 
                    className={`${i < stars ? 'text-yellow-400 fill-current' : 'text-white/30'}`} 
                  />
                ))}
              </div>
              <p className="text-xl">You got {correctAnswers} out of {questions.length} questions right!</p>
            </div>
            
            {/* Real Life Example */}
            <div className="bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-2xl p-6 mb-8 animate-slide-in-up">
              <h3 className="text-2xl font-semibold mb-4">🌟 Real Life Example:</h3>
              <div className="bg-white/10 rounded-xl p-4 mb-4">
                <h4 className="text-xl font-bold mb-2">{lessonContent.realLifeExample?.scenario}</h4>
                <p className="text-lg mb-3">{lessonContent.realLifeExample?.description}</p>
                <div className="text-xl bg-blue-400/20 rounded-lg p-3 mb-3">
                  {lessonContent.realLifeExample?.visual}
                </div>
                <p className="text-lg font-semibold text-yellow-300">
                  🤔 {lessonContent.realLifeExample?.question}
                </p>
              </div>
            </div>
            
            <div className="bg-green-400/20 rounded-2xl p-6 mb-8">
              <div className="bg-blue-400/20 rounded-xl p-4">
                <p className="text-lg">🎯 Points Earned: {stars * 10}</p>
              </div>
              <div className="bg-purple-400/20 rounded-xl p-4">
                <p className="text-lg">⭐ Stars Earned: {stars}</p>
              </div>
              <div className="inline-block animate-bounce-slow text-8xl mb-6 hover:scale-110 transition-transform duration-300 cursor-pointer">
                <p className="text-lg">🆙 XP Gained: {stars * 10}</p>
              </div>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="animate-float text-4xl">
                  {subject === 'Math' ? '🧮' : subject === 'Science' ? '🦋' : '✏️'}
                </div>
                <div className="animate-float-delayed text-4xl">
                  {subject === 'Math' ? '📊' : subject === 'Science' ? '🌱' : '📖'}
                </div>
                <div className="animate-float text-4xl">
                  {subject === 'Math' ? '🎯' : subject === 'Science' ? '🔍' : '💭'}
                </div>
              </div>
            </div>
            
            <button
              onClick={onComplete}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Continue Adventure! 🚀
            </button>
          </div>
        </div>
      </div>
    );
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
          <h1 className="text-2xl font-bold text-white">{subject} - Lesson {lessonNum}</h1>
        </div>
        
        <div className="w-12"></div>
      </div>

      {/* Content */}
      {currentStep === 'lesson' && renderLesson()}
      {currentStep === 'quiz' && renderQuiz()}
      {currentStep === 'results' && renderResults()}
    </div>
  );
}

export default Lesson;