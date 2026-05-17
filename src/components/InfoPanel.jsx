import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InfoPanel = ({ organ }) => {
  const [imgError, setImgError] = useState(false);

  // Reset image error state when organ changes
  useEffect(() => {
    setImgError(false);
  }, [organ]);

  return (
    <AnimatePresence>
      {organ && (
        <motion.div
          key={organ.id}
          className="glass-panel infopanel-responsive"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 50, opacity: 0 }}
          transition={{ duration: 0.5, type: 'spring' }}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '320px',
            padding: '24px',
            pointerEvents: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${organ.color}, #000)`,
              boxShadow: `0 0 15px ${organ.color}55`
            }}></div>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>{organ.name}</h2>
              <p style={{ fontSize: '12px', color: organ.color, margin: 0, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
                {organ.system}
              </p>
            </div>
          </div>

          {/* Realistic 3D Photo Display - Only show if no error */}
          {organ.image && !imgError && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                width: '100%',
                height: '200px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: `2px solid ${organ.color}55`,
                boxShadow: `0 8px 20px rgba(0,0,0,0.5)`,
                position: 'relative',
                background: '#000'
              }}
            >
              <img 
                src={organ.image} 
                alt={organ.name} 
                onError={() => setImgError(true)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }} 
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                padding: '8px',
                textAlign: 'center',
                fontSize: '10px',
                color: 'rgba(255,255,255,0.7)',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Ultra Realistic 3D Render
              </div>
            </motion.div>
          )}

          <div>
            <h4 style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase' }}>Function</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.5', color: 'var(--text-primary)' }}>
              {organ.description}
            </p>
          </div>

          <div style={{
            background: 'rgba(0,0,0,0.3)',
            padding: '12px',
            borderRadius: '8px',
            borderLeft: `3px solid ${organ.color}`
          }}>
            <h4 style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', textTransform: 'uppercase' }}>Fun Fact</h4>
            <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#e0e0e0', margin: 0 }}>
              "{organ.funFact}"
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InfoPanel;
