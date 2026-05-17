import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuizPanel = ({ targetOrgan, score, onExit, onAnswer, organData, timeLeft, feedback, isGameOver, onRestart }) => {
  const organs = Object.values(organData);

  // Timer color based on time remaining
  const timerColor = timeLeft > 10 ? '#00ffcc' : timeLeft > 5 ? '#ffcc00' : '#ff3333';

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
      
      {/* Feedback Overlay */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            style={{
              position: 'absolute',
              zIndex: 100,
              fontSize: '80px',
              fontWeight: 900,
              color: feedback === 'correct' ? '#00ffcc' : '#ff3333',
              textShadow: `0 0 30px ${feedback === 'correct' ? '#00ffcc' : '#ff3333'}`,
              pointerEvents: 'none'
            }}
          >
            {feedback === 'correct' ? 'CORRECT! ✨' : 'WRONG! ❌'}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="glass-panel quizpanel-responsive"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          position: 'relative',
          padding: '24px 40px',
          pointerEvents: 'auto',
          textAlign: 'center',
          background: 'rgba(20, 10, 30, 0.95)',
          border: `2px solid ${isGameOver ? '#ff3333' : '#ff00cc'}`,
          boxShadow: `0 0 30px ${isGameOver ? '#ff3333' : '#ff00cc'}66`,
          width: '450px',
          borderRadius: '16px'
        }}
      >
        {!isGameOver ? (
          <>
            <h2 style={{ fontSize: '16px', color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>🎯</span> QUIZ MODE ACTIVE
            </h2>

            {/* Timer Bar */}
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '20px', overflow: 'hidden' }}>
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: `${(timeLeft / 15) * 100}%` }}
                transition={{ duration: 1, ease: 'linear' }}
                style={{ height: '100%', background: timerColor, boxShadow: `0 0 10px ${timerColor}` }}
              />
            </div>
            
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '5px' }}>IDENTIFY THIS ORGAN:</p>
              <p style={{ fontSize: '18px', fontWeight: 600, lineHeight: '1.5', margin: 0, color: '#ffffff' }}>
                "{targetOrgan?.quizQuestion}"
              </p>
            </div>
            
            {/* Multiple Choice Buttons */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '25px' }}>
              {organs.map((organ) => (
                <button
                  key={organ.id}
                  onClick={() => onAnswer(organ.id)}
                  disabled={!!feedback}
                  style={{
                    padding: '12px 20px',
                    background: `linear-gradient(135deg, ${organ.color}33, rgba(0,0,0,0.8))`,
                    border: `1px solid ${organ.color}`,
                    color: '#fff',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    transition: 'all 0.2s ease',
                    flex: 1,
                    opacity: !!feedback ? 0.5 : 1
                  }}
                >
                  {organ.name}
                </button>
              ))}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                Score: <span style={{ color: '#00ffcc', fontSize: '28px', marginLeft: '8px', textShadow: '0 0 10px #00ffcc' }}>{score}</span>
              </div>
              
              <button 
                onClick={onExit}
                style={{ background: '#333', border: '1px solid #444', color: '#fff', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' }}
              >
                Quit ❌
              </button>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 style={{ fontSize: '32px', color: '#ff3333', marginBottom: '10px' }}>GAME OVER! ⏱️</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Time ran out or you made a mistake!</p>
            
            <div style={{ background: 'rgba(0,255,204,0.1)', padding: '20px', borderRadius: '12px', marginBottom: '25px', border: '1px solid #00ffcc' }}>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>YOUR FINAL SCORE</p>
              <h1 style={{ margin: 0, fontSize: '64px', color: '#00ffcc', textShadow: '0 0 20px #00ffcc' }}>{score}</h1>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button 
                onClick={onRestart}
                style={{ flex: 2, background: 'var(--accent-color)', border: 'none', color: '#000', padding: '15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
              >
                Try Again 🔄
              </button>
              <button 
                onClick={onExit}
                style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '15px', borderRadius: '8px', cursor: 'pointer' }}
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default QuizPanel;
