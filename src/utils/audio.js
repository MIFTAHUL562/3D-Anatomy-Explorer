let heartbeatInterval;
let audioCtx;

export const startHeartbeat = () => {
  if (heartbeatInterval) return;
  
  // Initialize audio context only when needed (requires user interaction first)
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const playThump = (time, startFreq, endFreq, duration) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = 'sine';
    
    // Frequency drop for the "thud" sound
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + duration);
    
    // Volume envelope
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.8, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
    
    osc.start(time);
    osc.stop(time + duration);
  };

  const playLubDub = () => {
    const now = audioCtx.currentTime;
    playThump(now, 100, 40, 0.3);        // Lub
    playThump(now + 0.35, 120, 50, 0.3); // Dub
  };

  // Play immediately, then loop every second (60 BPM)
  playLubDub();
  heartbeatInterval = setInterval(playLubDub, 1000);
};

export const stopHeartbeat = () => {
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }
};
