import { create } from "zustand";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  windChimeSound: HTMLAudioElement | null;
  rustleSound: HTMLAudioElement | null;
  isMuted: boolean;
  isInitialized: boolean;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  setWindChimeSound: (sound: HTMLAudioElement) => void;
  setRustleSound: (sound: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  playHit: () => void;
  playSuccess: () => void;
  playWindChime: () => void;
  playRustle: () => void;
  initializeAudio: () => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  windChimeSound: null,
  rustleSound: null,
  isMuted: true, // Start muted by default
  isInitialized: false,
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  setWindChimeSound: (sound) => set({ windChimeSound: sound }),
  setRustleSound: (sound) => set({ rustleSound: sound }),
  
  toggleMute: () => {
    const { isMuted } = get();
    const newMutedState = !isMuted;
    
    // Just update the muted state
    set({ isMuted: newMutedState });
    
    // Log the change
    console.log(`Sound ${newMutedState ? 'muted' : 'unmuted'}`);
  },
  
  playHit: () => {
    const { hitSound, isMuted } = get();
    if (hitSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Hit sound skipped (muted)");
        return;
      }
      
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted } = get();
    if (successSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Success sound skipped (muted)");
        return;
      }
      
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  },

  playWindChime: () => {
    const { windChimeSound, isMuted } = get();
    if (windChimeSound && !isMuted) {
      const soundClone = windChimeSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.4;
      soundClone.play().catch(error => {
        console.log("Wind chime sound play prevented:", error);
      });
    }
  },

  playRustle: () => {
    const { rustleSound, isMuted } = get();
    if (rustleSound && !isMuted) {
      const soundClone = rustleSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Rustle sound play prevented:", error);
      });
    }
  },

  initializeAudio: () => {
    const state = get();
    if (state.isInitialized) return;

    try {
      // Use the success sound as wind chime (gentle sound)
      const successAudio = new Audio('/sounds/success.mp3');
      successAudio.preload = 'auto';
      
      // Use the hit sound as rustle (short sound) 
      const hitAudio = new Audio('/sounds/hit.mp3');
      hitAudio.preload = 'auto';

      set({
        windChimeSound: successAudio,
        rustleSound: hitAudio,
        isInitialized: true
      });

      console.log("Grove audio initialized");
    } catch (error) {
      console.log("Audio initialization failed:", error);
    }
  }
}));
