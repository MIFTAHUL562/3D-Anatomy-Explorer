import React from 'react';
import { motion } from 'framer-motion';

const Sidebar = ({ organData, selectedOrganId, onSelectOrgan, isXRayMode, onToggleXRay, isSmokerMode, onToggleSmoker, onStartQuiz }) => {
  const organs = Object.values(organData);

  return (
    <motion.div 
      className="glass-panel sidebar-responsive"
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: 'absolute',
        top: '50%',
        left: '20px',
        transform: 'translateY(-50%)',
        width: '240px',
        padding: '20px',
        pointerEvents: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      <h3 style={{ fontSize: '14px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '1px' }}>
        Features
      </h3>
      
      {/* Quiz Button */}
      <button
        onClick={onStartQuiz}
        style={{
          background: 'linear-gradient(90deg, #ff00cc, #333399)',
          border: 'none',
          color: '#fff',
          padding: '12px 16px',
          borderRadius: '8px',
          cursor: 'pointer',
          textAlign: 'center',
          fontWeight: 700,
          transition: 'all 0.3s ease',
          outline: 'none',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          boxShadow: '0 0 15px rgba(255,0,204,0.4)'
        }}
      >
        Play Quiz Mode 🎮
      </button>

      <div style={{ height: '10px' }}></div>
      <h3 style={{ fontSize: '14px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '1px' }}>
        Modes
      </h3>

      {/* X-Ray Toggle Button */}
      <button
        onClick={onToggleXRay}
        style={{
          background: isXRayMode ? 'rgba(0, 255, 204, 0.2)' : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isXRayMode ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)'}`,
          color: isXRayMode ? 'var(--accent-color)' : 'var(--text-primary)',
          padding: '10px 14px',
          borderRadius: '8px',
          cursor: 'pointer',
          textAlign: 'center',
          fontWeight: 600,
          transition: 'all 0.3s ease',
          outline: 'none',
          textTransform: 'uppercase',
          fontSize: '12px',
          letterSpacing: '1px',
          boxShadow: isXRayMode ? '0 0 15px rgba(0,255,204,0.3)' : 'none'
        }}
      >
        {isXRayMode ? 'X-Ray Active ☠️' : 'Enable X-Ray 🩻'}
      </button>

      {/* Smoker's Lungs Toggle Button */}
      <button
        onClick={onToggleSmoker}
        style={{
          background: isSmokerMode ? 'rgba(255, 50, 50, 0.2)' : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isSmokerMode ? '#ff3232' : 'rgba(255,255,255,0.1)'}`,
          color: isSmokerMode ? '#ff3232' : 'var(--text-primary)',
          padding: '10px 14px',
          borderRadius: '8px',
          cursor: 'pointer',
          textAlign: 'center',
          fontWeight: 600,
          transition: 'all 0.3s ease',
          outline: 'none',
          textTransform: 'uppercase',
          fontSize: '12px',
          letterSpacing: '1px',
          boxShadow: isSmokerMode ? '0 0 15px rgba(255,50,50,0.3)' : 'none'
        }}
      >
        {isSmokerMode ? 'Smoker Lungs 🚬' : 'Healthy Lungs 🫁'}
      </button>

      <div style={{ height: '10px' }}></div>
      <h3 style={{ fontSize: '14px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px', letterSpacing: '1px' }}>
        Select Organ
      </h3>
      
      {organs.map((organ) => (
        <button
          key={organ.id}
          onClick={() => onSelectOrgan(organ.id)}
          style={{
            background: selectedOrganId === organ.id ? 'rgba(255,255,255,0.1)' : 'transparent',
            border: `1px solid ${selectedOrganId === organ.id ? organ.color : 'transparent'}`,
            color: selectedOrganId === organ.id ? organ.color : 'var(--text-primary)',
            padding: '12px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            textAlign: 'left',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            outline: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: organ.color,
            boxShadow: selectedOrganId === organ.id ? `0 0 10px ${organ.color}` : 'none'
          }}></div>
          {organ.name}
        </button>
      ))}
    </motion.div>
  );
};

export default Sidebar;
