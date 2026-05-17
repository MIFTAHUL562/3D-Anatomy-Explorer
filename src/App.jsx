import React, { useState, useEffect } from 'react';
import CanvasContainer from './components/CanvasContainer';
import InfoPanel from './components/InfoPanel';
import Sidebar from './components/Sidebar';
import organData from './data/organData';
import QuizPanel from './components/QuizPanel';
import { startHeartbeat, stopHeartbeat } from './utils/audio';

function App() {
  const [selectedOrganId, setSelectedOrganId] = useState(null);
  const [isXRayMode, setIsXRayMode] = useState(false);
  const [isSmokerMode, setIsSmokerMode] = useState(false);
  
  // Quiz State
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizTarget, setQuizTarget] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [feedback, setFeedback] = useState(null); // 'correct', 'wrong', or null
  const [isGameOver, setIsGameOver] = useState(false);

  const selectedOrgan = selectedOrganId ? organData[selectedOrganId] : null;

  // Handle Voice Assistant when an organ is selected
  useEffect(() => {
    if (selectedOrgan && !isQuizMode) {
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      const msg = new SpeechSynthesisUtterance(`${selectedOrgan.name}. ${selectedOrgan.description}`);
      msg.rate = 0.9;
      msg.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Female'));
      if (preferredVoice) msg.voice = preferredVoice;
      
      window.speechSynthesis.speak(msg);
    }
  }, [selectedOrganId, isQuizMode]);

  // Handle Heartbeat Sound
  useEffect(() => {
    if (selectedOrganId === 'heart' && !isQuizMode) {
      startHeartbeat();
    } else {
      stopHeartbeat();
    }
    
    return () => stopHeartbeat(); // Cleanup on unmount
  }, [selectedOrganId, isQuizMode]);

  // Quiz Timer Logic
  useEffect(() => {
    let timer;
    if (isQuizMode && timeLeft > 0 && !isGameOver) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isQuizMode) {
      setIsGameOver(true);
    }
    return () => clearInterval(timer);
  }, [isQuizMode, timeLeft, isGameOver]);

  // THIS WAS MISSING AND CAUSED THE CRASH!
  const startNewQuizRound = () => {
    const organIds = Object.keys(organData);
    const randomOrgan = organIds[Math.floor(Math.random() * organIds.length)];
    setQuizTarget(randomOrgan);
    setSelectedOrganId(null); 
    setTimeLeft(15); 
    setFeedback(null);
  };

  const handleOrganSelect = (id) => {
    setSelectedOrganId(id);
  };

  const handleQuizAnswer = (selectedId) => {
    if (isGameOver || feedback) return;

    if (selectedId === quizTarget) {
      setScore(score + 10);
      setFeedback('correct');
      setTimeout(() => {
        startNewQuizRound();
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const toggleQuizMode = () => {
    if (!isQuizMode) {
      setIsQuizMode(true);
      setScore(0);
      setIsGameOver(false);
      window.speechSynthesis.cancel();
      startNewQuizRound();
    } else {
      setIsQuizMode(false);
      setQuizTarget(null);
      setIsGameOver(false);
      setFeedback(null);
    }
  };

  return (
    <div 
      className="app-container" 
      style={{ 
        width: '100vw', 
        height: '100vh', 
        position: 'relative',
        background: 'radial-gradient(circle at 50% 50%, #1e1e36 0%, #0a0a14 100%)',
        overflow: 'hidden'
      }}
    >
      {/* 3D Canvas Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
        <CanvasContainer 
          selectedOrganId={selectedOrganId} 
          onSelectOrgan={handleOrganSelect} 
          isXRayMode={isXRayMode}
          isSmokerMode={isSmokerMode}
        />
      </div>

      {/* UI Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, pointerEvents: 'none' }}>
        
        {/* Header */}
        <header style={{ position: 'absolute', top: '20px', left: '20px', pointerEvents: 'auto' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '1px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            <span style={{ color: 'var(--accent-color)' }}>Anatomy</span>3D
          </h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Medical Science Explorer</p>
        </header>

        {/* Sidebar for Navigation & Controls */}
        {!isQuizMode && (
          <Sidebar 
            organData={organData} 
            selectedOrganId={selectedOrganId} 
            onSelectOrgan={handleOrganSelect} 
            isXRayMode={isXRayMode}
            onToggleXRay={() => setIsXRayMode(!isXRayMode)}
            isSmokerMode={isSmokerMode}
            onToggleSmoker={() => setIsSmokerMode(!isSmokerMode)}
            onStartQuiz={toggleQuizMode}
          />
        )}

        {/* Quiz Panel */}
        {isQuizMode && (
          <QuizPanel 
            targetOrgan={organData[quizTarget]} 
            score={score} 
            onExit={toggleQuizMode}
            onAnswer={handleQuizAnswer}
            organData={organData}
            timeLeft={timeLeft}
            feedback={feedback}
            isGameOver={isGameOver}
            onRestart={() => {
              setIsGameOver(false);
              setScore(0);
              startNewQuizRound();
            }}
          />
        )}

        {/* Info Panel */}
        {!isQuizMode && <InfoPanel organ={selectedOrgan} />}

      </div>
    </div>
  );
}

export default App;
