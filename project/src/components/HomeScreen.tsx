import React from "react";
import { useNavigate } from "react-router-dom";
import "./LearnAndGrow_Frontend.css";

interface HomeScreenProps {
  onNext?: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNext }) => {
  const navigate = useNavigate();

  const handleStart = () => {
    if (onNext) {
      onNext();
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="landing-page">
      {/* Floating emojis top-left */}
      <div className="animated-bg">
        <span>📚</span>
        <span>🎮</span>
        <span>💡</span>
        <span>🔬</span>
        <span>🌍</span>
        <span>✏️</span>
      </div>

      {/* Hero section */}
      <header className="hero">
        <h1 className="title glow">🌱 Learn & Grow 🚀</h1>
        <p className="subtitle">
          <b>Gamified Learning for Classes 1–10</b> <br />
          Making education <span className="highlight">fun, engaging, and interactive</span> for every student 🌍.
        </p>
        <button className="btn bounce" onClick={handleStart}>
          👉 Start Learning Now
        </button>
      </header>

      {/* Features */}
      <section className="features">
        <h2>✨ Key Features</h2>
        <div className="features-grid">
          <div className="card">
            <div className="emoji">🎮</div>
            <h3>Gamified Lessons</h3>
            <p>Interactive lessons with games and challenges that make learning exciting!</p>
          </div>
          <div className="card">
            <div className="emoji">🏆</div>
            <h3>Rewards & Badges</h3>
            <p>Earn badges and rewards for completing lessons and achieving milestones.</p>
          </div>
          <div className="card">
            <div className="emoji">📚</div>
            <h3>All Subjects Covered</h3>
            <p>Math, Science, English, and Social Studies for Classes 1–10 in a fun format.</p>
          </div>
          <div className="card">
            <div className="emoji">🌍</div>
            <h3>Accessible Anywhere</h3>
            <p>Designed to be simple and accessible for students even in rural areas.</p>
          </div>
          <div className="card">
            <div className="emoji">💡</div>
            <h3>Interactive Quizzes</h3>
            <p>Test knowledge with engaging quizzes that make learning stick.</p>
          </div>
          <div className="card">
            <div className="emoji">🔬</div>
            <h3>Fun Experiments</h3>
            <p>Perform virtual science experiments and explore concepts visually.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="contact">
          <h3>📞 Contact Us</h3>
          <p>Email: <b>support@learnandgrow.com</b></p>
          <p>Phone: <b>+91 98765 43210</b></p>
          <p>Address: <b>123 Learning Street, Education City, India</b></p>
        </div>
      </footer>
    </div>
  );
};

export default HomeScreen;
