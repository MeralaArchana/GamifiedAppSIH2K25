import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

interface LoginScreenProps {
  onLogin?: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name || !password) {
      alert("⚠️ Please enter your name and password!");
      return;
    }
    alert("✅ Login successful!");
    if (onLogin) {
      onLogin();
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-emojis">
        <span>📚</span>
        <span>🎮</span>
        <span>💡</span>
        <span>🔬</span>
        <span>🌱</span>
      </div>

      <div className="login-box">
        <h1 className="login-title">Learn & Grow</h1>
        <p className="login-subtitle">Your journey starts here</p>

        <div className="input-group">
          <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;
