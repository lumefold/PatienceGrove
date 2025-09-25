import { useState } from "react";
import { usePatienceGrove } from "../lib/stores/usePatienceGrove";
import { useAudio } from "../lib/stores/useAudio";

export default function WateringCan() {
  const { isWateringCanActive, waterGrove } = usePatienceGrove();
  const { playWindChime } = useAudio();
  const [isWatering, setIsWatering] = useState(false);

  const handleWater = () => {
    if (!isWateringCanActive || isWatering) return;
    
    setIsWatering(true);
    
    // Play wind chime sound
    playWindChime();
    
    // Create enhanced water droplet animation with splash effects
    const can = document.querySelector('.watering-can');
    if (can) {
      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          const droplet = document.createElement('div');
          droplet.className = 'water-droplet';
          const randomX = Math.random() * 25 - 12.5;
          const randomDelay = Math.random() * 0.3;
          
          droplet.style.left = `${randomX}px`;
          droplet.style.top = '20px';
          droplet.style.animationDelay = `${randomDelay}s`;
          
          const container = document.createElement('div');
          container.className = 'water-droplets';
          container.style.position = 'absolute';
          container.style.left = '30px';
          container.style.top = '30px';
          container.appendChild(droplet);
          
          can.appendChild(container);
          
          // Create splash effect when droplet hits the ground
          setTimeout(() => {
            const splash = document.createElement('div');
            splash.className = 'water-splash';
            splash.style.left = `${28 + randomX}px`;
            splash.style.top = '75px';
            can.appendChild(splash);
            
            setTimeout(() => {
              splash.remove();
            }, 600);
          }, 1200 + randomDelay * 1000);
          
          setTimeout(() => {
            container.remove();
          }, 1400);
        }, i * 80);
      }
    }
    
    setTimeout(() => {
      waterGrove();
      setIsWatering(false);
    }, 1500);
  };

  const wateringCanSvg = (
    <svg width="100%" height="100%" viewBox="0 0 60 60">
      {/* Can body */}
      <ellipse cx="35" cy="40" rx="15" ry="10" fill="#4682B4" opacity="0.8" />
      <rect x="20" y="30" width="30" height="20" fill="#4682B4" opacity="0.8" rx="5" />
      
      {/* Handle */}
      <path d="M50 35 Q60 35 60 45 Q60 50 55 50" stroke="#4682B4" strokeWidth="3" fill="none" />
      
      {/* Spout */}
      <rect x="15" y="32" width="8" height="4" fill="#4682B4" opacity="0.9" rx="2" />
      <circle cx="12" cy="34" r="2" fill="#4682B4" opacity="0.9" />
      
      {/* Water holes in spout */}
      <circle cx="10" cy="32" r="1" fill="#87CEEB" opacity="0.6" />
      <circle cx="8" cy="34" r="1" fill="#87CEEB" opacity="0.6" />
      <circle cx="10" cy="36" r="1" fill="#87CEEB" opacity="0.6" />
      
      {/* Decorative elements */}
      <circle cx="30" cy="38" r="2" fill="#5F9EA0" opacity="0.6" />
      <circle cx="40" cy="42" r="1.5" fill="#5F9EA0" opacity="0.6" />
    </svg>
  );

  return (
    <div 
      className={`watering-can ${!isWateringCanActive ? 'inactive' : ''} ${isWatering ? 'watering' : ''}`}
      onClick={handleWater}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleWater()}
      title={isWateringCanActive ? "Water your grove" : "Come back tomorrow"}
    >
      {wateringCanSvg}
    </div>
  );
}
