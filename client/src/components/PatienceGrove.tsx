import { useEffect } from "react";
import { useGroveData } from "../hooks/useGroveData";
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
        
        {/* Plants container */}
        <div className="plant-container">
          <PlantSprite
            type="oak"
            growthLevel={oak_growth_level}
            onClick={() => {}}
          />
          <PlantSprite
            type="willow"
            growthLevel={willow_growth_level}
            onClick={() => {}}
          />
          <PlantSprite
            type="lotus"
            growthLevel={lotus_growth_level}
            onClick={startMeditation}
          />
          <PlantSprite
            type="sage"
            growthLevel={sage_growth_level}
            onClick={() => {}}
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
