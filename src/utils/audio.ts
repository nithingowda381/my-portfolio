// Web Audio API Cinematic Drone Generator (No external audio files needed)
let audioCtx: AudioContext | null = null;
let osc1: OscillatorNode | null = null;
let osc2: OscillatorNode | null = null;
let gainNode: GainNode | null = null;
let filter: BiquadFilterNode | null = null;

export const playAmbientDrone = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Stop previous if any
    stopAmbientDrone();

    // Create deep resonant cinema drone (55Hz A1 root + 82.5Hz fifth)
    osc1 = audioCtx.createOscillator();
    osc2 = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();
    filter = audioCtx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // Low fundamental A1

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(82.41, audioCtx.currentTime); // Warm harmonic E2

    // Lowpass filter for analog cinematic warmth
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, audioCtx.currentTime);
    filter.Q.setValueAtTime(3.0, audioCtx.currentTime);

    // Fade in gently
    gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 3);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
  } catch (err) {
    console.warn('Audio Context init warning:', err);
  }
};

export const stopAmbientDrone = () => {
  try {
    if (gainNode && audioCtx) {
      gainNode.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
      setTimeout(() => {
        try {
          osc1?.stop();
          osc2?.stop();
          osc1?.disconnect();
          osc2?.disconnect();
          gainNode?.disconnect();
          filter?.disconnect();
        } catch {
          // ignore cleanup errors
        }
      }, 1300);
    }
  } catch (err) {
    console.warn('Error stopping ambient audio:', err);
  }
};
