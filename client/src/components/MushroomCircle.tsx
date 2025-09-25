import { useState, useEffect, useMemo, type CSSProperties } from 'react';

interface MushroomCircleProps {
  isVisible: boolean;
  onCollect?: () => void;
}

interface Mushroom {
  id: number;
  x: number;
  y: number;
  size: number;
  type: 'red' | 'brown' | 'yellow';
  glowIntensity: number;
}

export default function MushroomCircle({ isVisible, onCollect }: MushroomCircleProps) {
  const [isCollected, setIsCollected] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  // Generate mushrooms in a circle pattern
  const mushrooms: Mushroom[] = useMemo(() => {
    const mushroomCount = 8;
    const centerX = 50; // Percentage
    const centerY = 60; // Percentage  
    const radius = 15; // Percentage
    
    return Array.from({ length: mushroomCount }, (_, i) => {
      const angle = (i / mushroomCount) * Math.PI * 2;
      const x = centerX + Math.cos(angle) * radius + (Math.random() - 0.5) * 3;
      const y = centerY + Math.sin(angle) * radius + (Math.random() - 0.5) * 3;
      
      return {
        id: i,
        x,
        y,
        size: 0.8 + Math.random() * 0.4, // 0.8 to 1.2
        type: (['red', 'brown', 'yellow'] as const)[Math.floor(Math.random() * 3)],
        glowIntensity: 0.5 + Math.random() * 0.5
      };
    });
  }, []);

  const handleCollect = () => {
    if (isCollected) return;
    
    setShowSparkles(true);
    setIsCollected(true);
    onCollect?.();
    
    // Hide sparkles after animation
    setTimeout(() => {
      setShowSparkles(false);
    }, 2000);
  };

  // Reset collected state when visibility changes
  useEffect(() => {
    if (isVisible && isCollected) {
      // Allow recollection after the mushroom circle reappears
      setTimeout(() => {
        setIsCollected(false);
      }, 1000);
    }
  }, [isVisible, isCollected]);

  if (!isVisible) return null;

  return (
    <div className={`mushroom-circle ${isCollected ? 'collected' : ''}`}>
      {/* Rain effect overlay */}
      <div className="rain-effect">
        {Array.from({ length: 20 }, (_, i) => (
          <div 
            key={i} 
            className="rain-drop"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random()}s`
            }}
          />
        ))}
      </div>

      {/* Mushroom circle */}
      <div className="mushrooms-container" onClick={handleCollect}>
        {mushrooms.map((mushroom) => (
          <div
            key={mushroom.id}
            className={`mushroom mushroom-${mushroom.type}`}
            style={{
              left: `${mushroom.x}%`,
              top: `${mushroom.y}%`,
              transform: `scale(${mushroom.size})`,
              '--glow-intensity': mushroom.glowIntensity
            } as CSSProperties}
          >
            {/* Mushroom SVG */}
            <svg width="20" height="24" viewBox="0 0 20 24">
              {/* Stem */}
              <rect x="8" y="12" width="4" height="10" fill="#f5f5dc" rx="2" />
              
              {/* Cap */}
              <ellipse 
                cx="10" 
                cy="12" 
                rx="9" 
                ry="6" 
                fill={
                  mushroom.type === 'red' ? '#dc143c' :
                  mushroom.type === 'brown' ? '#8b4513' : '#ffd700'
                }
              />
              
              {/* Spots for red mushrooms */}
              {mushroom.type === 'red' && (
                <>
                  <circle cx="7" cy="10" r="1.5" fill="white" opacity="0.9" />
                  <circle cx="13" cy="9" r="1" fill="white" opacity="0.8" />
                  <circle cx="10" cy="14" r="1.2" fill="white" opacity="0.85" />
                  <circle cx="15" cy="12" r="0.8" fill="white" opacity="0.7" />
                </>
              )}
              
              {/* Ridges for brown mushrooms */}
              {mushroom.type === 'brown' && (
                <>
                  <path d="M3 12 Q10 8 17 12" stroke="#654321" strokeWidth="1" fill="none" opacity="0.6" />
                  <path d="M4 14 Q10 10 16 14" stroke="#654321" strokeWidth="0.8" fill="none" opacity="0.4" />
                </>
              )}
            </svg>

            {/* Glow effect */}
            <div className="mushroom-glow"></div>
          </div>
        ))}
      </div>

      {/* Sparkles effect */}
      {showSparkles && (
        <div className="sparkles-container">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="sparkle"
              style={{
                left: `${45 + Math.random() * 10}%`,
                top: `${55 + Math.random() * 10}%`,
                animationDelay: `${Math.random() * 0.5}s`
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}

      {/* Collection prompt */}
      {!isCollected && (
        <div className="collection-prompt">
          <div className="prompt-text">
            🍄 Mystical mushroom circle appeared! Click to gather magical essence
          </div>
        </div>
      )}

      {/* Success message */}
      {isCollected && (
        <div className="collection-success">
          <div className="success-text">
            ✨ Gathered mystical essence! Your grove feels more magical ✨
          </div>
        </div>
      )}
    </div>
  );
}