// src/App.tsx
import React, { useState, useEffect } from "react";
import HomeScreen from "./components/HomeScreen";
import LoginScreen from "./components/LoginScreen";
import ClassSelection from "./components/ClassSelection";
import SubjectSelection from "./components/SubjectSelection";
import GameMap from "./components/GameMap";
import Lesson from "./components/Lesson";
import Dashboard from "./components/Dashboard";
import VirtualPet from "./components/VirtualPet";
import ProfileEdit from "./components/ProfileEdit";
import { AppProvider } from "./context/AppContext";

export type Screen =
  | "home"
  | "login"
  | "class-selection"
  | "subject-selection"
  | "game-map"
  | "lesson"
  | "dashboard"
  | "pet"
  | "profile";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);

  useEffect(() => {
    // Auto-transition Home → Login after 3 seconds
    if (currentScreen === "home") {
      const timer = setTimeout(() => setCurrentScreen("login"), 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onNext={() => setCurrentScreen("login")} />;
      case "login":
        return <LoginScreen onLogin={() => setCurrentScreen("class-selection")} />;
      case "class-selection":
        return (
          <ClassSelection
            onSelectClass={(classNum) => {
              setSelectedClass(classNum);
              setCurrentScreen("subject-selection");
            }}
            onShowDashboard={() => setCurrentScreen("dashboard")}
            onShowPet={() => setCurrentScreen("pet")}
            onShowProfile={() => setCurrentScreen("profile")}
          />
        );
      case "subject-selection":
        if (selectedClass === null) return null; // safety check
        return (
          <SubjectSelection
            selectedClass={selectedClass}
            onSelectSubject={(subject) => {
              setSelectedSubject(subject);
              setCurrentScreen("game-map");
            }}
            onBack={() => setCurrentScreen("class-selection")}
          />
        );
      case "game-map":
        if (!selectedClass || !selectedSubject) return null; // safety check
        return (
          <GameMap
            classNum={selectedClass}
            subject={selectedSubject}
            onSelectLesson={(lessonNum) => {
              setSelectedLesson(lessonNum);
              setCurrentScreen("lesson");
            }}
            onBack={() => setCurrentScreen("subject-selection")}
          />
        );
      case "lesson":
        if (!selectedLesson || !selectedSubject) return null;
        return (
          <Lesson
            lessonNum={selectedLesson}
            subject={selectedSubject}
            onComplete={() => setCurrentScreen("game-map")}
            onBack={() => setCurrentScreen("game-map")}
          />
        );
      case "dashboard":
        return <Dashboard onBack={() => setCurrentScreen("class-selection")} />;
      case "pet":
        return <VirtualPet onBack={() => setCurrentScreen("class-selection")} />;
      case "profile":
        return <ProfileEdit onBack={() => setCurrentScreen("class-selection")} />;
      default:
        return <HomeScreen onNext={() => setCurrentScreen("login")} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
        {renderScreen()}
      </div>
    </AppProvider>
  );
}

export default App;
