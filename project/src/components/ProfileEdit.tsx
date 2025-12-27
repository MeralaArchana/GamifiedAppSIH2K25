import React, { useState } from 'react';
import { ArrowLeft, User, Mail, School, GraduationCap, Camera, Save, Trophy, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ProfileEditProps {
  onBack: () => void;
}

function ProfileEdit({ onBack }: ProfileEditProps) {
  const { state } = useAppContext();
  const [profileData, setProfileData] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    class: '5',
    school: 'Greenfield Elementary',
    avatar: '👦',
    favoriteSubject: 'Math',
    learningGoal: 'Complete 3 lessons daily'
  });

  const [isEditing, setIsEditing] = useState(false);

  const avatarOptions = ['👦', '👧', '🧒', '👨‍🎓', '👩‍🎓', '🦸‍♂️', '🦸‍♀️', '🧙‍♂️', '🧙‍♀️'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend/local storage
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
          <h1 className="text-3xl font-bold text-white">My Profile</h1>
          <p className="text-white/80">Manage your learning journey</p>
        </div>
        
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3 transition-colors"
        >
          {isEditing ? <Save size={24} /> : <User size={24} />}
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 text-center animate-scale-in">
              {/* Avatar Section */}
              <div className="relative mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-6xl mx-auto shadow-2xl">
                  {profileData.avatar}
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-1/2 transform translate-x-1/2 bg-yellow-400 hover:bg-yellow-500 text-blue-900 rounded-full p-2 shadow-lg">
                    <Camera size={16} />
                  </button>
                )}
              </div>

              {/* Avatar Selection */}
              {isEditing && (
                <div className="grid grid-cols-3 gap-2 mb-6 animate-slide-in-up">
                  {avatarOptions.map((avatar, index) => (
                    <button
                      key={index}
                      onClick={() => setProfileData({ ...profileData, avatar })}
                      className={`text-3xl p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                        profileData.avatar === avatar 
                          ? 'bg-yellow-400 shadow-lg' 
                          : 'bg-white/20 hover:bg-white/30'
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              )}

              {/* Basic Info */}
              <div className="space-y-4">
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleInputChange}
                    className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-center font-bold text-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-white">{profileData.name}</h2>
                )}
                
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <GraduationCap size={20} />
                  <span>Class {profileData.class}</span>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <School size={20} />
                  <span>{profileData.school}</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-blue-400/20 rounded-xl p-3">
                  <Trophy size={24} className="mx-auto mb-1 text-yellow-400" />
                  <div className="text-white font-bold">{state.level}</div>
                  <div className="text-white/80 text-xs">Level</div>
                </div>
                <div className="bg-green-400/20 rounded-xl p-3">
                  <Star size={24} className="mx-auto mb-1 text-yellow-400" />
                  <div className="text-white font-bold">{state.totalXP}</div>
                  <div className="text-white/80 text-xs">XP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 animate-slide-in-left">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <User size={24} className="mr-3" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">{profileData.name}</div>
                  )}
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">{profileData.email}</div>
                  )}
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Class</label>
                  {isEditing ? (
                    <select
                      name="class"
                      value={profileData.class}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      {Array.from({ length: 10 }, (_, i) => (
                        <option key={i + 1} value={i + 1} className="text-gray-800">
                          Class {i + 1}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">Class {profileData.class}</div>
                  )}
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">School</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="school"
                      value={profileData.school}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">{profileData.school}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Learning Preferences */}
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold text-white mb-6">🎯 Learning Preferences</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Favorite Subject</label>
                  {isEditing ? (
                    <select
                      name="favoriteSubject"
                      value={profileData.favoriteSubject}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="Math" className="text-gray-800">Math</option>
                      <option value="Science" className="text-gray-800">Science</option>
                      <option value="Language" className="text-gray-800">Language</option>
                    </select>
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">{profileData.favoriteSubject}</div>
                  )}
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Daily Learning Goal</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="learningGoal"
                      value={profileData.learningGoal}
                      onChange={handleInputChange}
                      className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    <div className="bg-white/20 rounded-xl px-4 py-3 text-white">{profileData.learningGoal}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Achievement Summary */}
            <div className="bg-white/10 backdrop-blur rounded-3xl p-8 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl font-bold text-white mb-6">🏆 Achievement Summary</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-yellow-400/20 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <div className="text-white font-bold text-xl">15</div>
                  <div className="text-white/80 text-sm">Lessons Completed</div>
                </div>
                
                <div className="bg-blue-400/20 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">⭐</div>
                  <div className="text-white font-bold text-xl">42</div>
                  <div className="text-white/80 text-sm">Stars Earned</div>
                </div>
                
                <div className="bg-green-400/20 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">🔥</div>
                  <div className="text-white font-bold text-xl">7</div>
                  <div className="text-white/80 text-sm">Day Streak</div>
                </div>
                
                <div className="bg-purple-400/20 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">🏅</div>
                  <div className="text-white font-bold text-xl">5</div>
                  <div className="text-white/80 text-sm">Badges</div>
                </div>
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div className="text-center animate-fade-in">
                <button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  💾 Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileEdit;