import { useEffect } from "react";
import { useGroveData } from "../hooks/useGroveData";
import { useAudio } from "../lib/stores/useAudio";
import PlantSprite from "./PlantSprite";
import WateringCan from "./WateringCan";
import PatienceMeter from "./PatienceMeter";
import MeditationScene from "./MeditationScene";
import JournalPopup from "./JournalPopup";

export default function PatienceGrove() {
  const {
    showMeditation,
    showJournal,
    dailyMessage,
    current_streak,
    oak_growth_level,
    willow_growth_level,
    lotus_growth_level,
    sage_growth_level,
    startMeditation,
  } = useGroveData();

  const { initializeAudio, isMuted, toggleMute, playRustle } = useAudio();

  // Initialize audio on component mount
  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);

  // Environmental effects
  const showFireflies = current_streak >= 30;
  const currentHour = new Date().getHours();
  const isNight = currentHour >= 19 || currentHour <= 6;

  return (
    <div className="grove-container">
      <div className="grove-scene">
        {/* Background and ground */}
        <div className="ground" />
        
        {/* Patience meter */}
        <PatienceMeter />
        
        {/* Sound toggle button */}
        <div 
          className="sound-toggle"
          onClick={toggleMute}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && toggleMute()}
          title={isMuted ? "Enable sounds" : "Mute sounds"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            {isMuted ? (
              // Muted icon
              <>
                <path d="M3.63 3.63L21.37 21.37M9 9v6c0 1.1.9 2 2 2h2l4 4V3l-4 4h-2c-.37 0-.72.1-1.01.28"/>
                <line x1="17" y1="11" x2="17" y2="13"/>
              </>
            ) : (
              // Unmuted icon
              <>
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </>
            )}
          </svg>
        </div>
        
        {/* Plants container */}
        <div className="plant-container">
          <PlantSprite
            type="oak"
            growthLevel={oak_growth_level}
            onClick={() => playRustle()}
          />
          <PlantSprite
            type="willow"
            growthLevel={willow_growth_level}
            onClick={() => playRustle()}
          />
          <PlantSprite
            type="lotus"
            growthLevel={lotus_growth_level}
            onClick={() => {
              playRustle();
              startMeditation();
            }}
          />
          <PlantSprite
            type="sage"
            growthLevel={sage_growth_level}
            onClick={() => playRustle()}
          />
        </div>
        
        {/* Watering can */}
        <WateringCan />
        
        {/* Environmental effects */}
        {showFireflies && isNight && (
          <div className="environmental-effects">
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="firefly"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 10}%`,
                  animationDelay: `${i * 0.8}s`,
                }}
              />
            ))}
          </div>
        )}
        
        {/* Daily message */}
        {dailyMessage && (
          <div className="daily-message">
            {dailyMessage}
          </div>
        )}
      </div>
      
      {/* Overlays */}
      {showMeditation && <MeditationScene />}
      {showJournal && <JournalPopup />}
    </div>
  );
}
