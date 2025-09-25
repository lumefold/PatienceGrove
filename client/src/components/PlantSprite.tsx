import { useMemo, useState, useEffect, useRef } from "react";

interface PlantSpriteProps {
  type: "oak" | "willow" | "lotus" | "sage";
  growthLevel: number;
  onClick: () => void;
}

export default function PlantSprite({ type, growthLevel, onClick }: PlantSpriteProps) {
  const growthStage = Math.floor(growthLevel / 10);
  const [isGrowing, setIsGrowing] = useState(false);
  const previousGrowthLevelRef = useRef(growthLevel);
  
  const baseOpacity = Math.max(0.3, growthLevel / 100);
  const scale = 0.7 + (growthLevel / 100) * 0.4;

  // Detect growth level changes and trigger growing animation
  useEffect(() => {
    if (growthLevel > previousGrowthLevelRef.current) {
      setIsGrowing(true);
      const timer = setTimeout(() => {
        setIsGrowing(false);
      }, 1500); // Duration matches CSS animation
      
      previousGrowthLevelRef.current = growthLevel;
      
      return () => clearTimeout(timer);
    } else {
      previousGrowthLevelRef.current = growthLevel;
    }
  }, [growthLevel]);
  
  const plantSvg = useMemo(() => {
    switch (type) {
      case "oak":
        return (
          <svg width="100%" height="100%" viewBox="0 0 80 120" style={{ opacity: baseOpacity, transform: `scale(${scale})` }}>
            {/* Trunk */}
            <rect x="36" y="70" width="8" height="50" fill="#8B4513" rx="2" />
            {/* Canopy - multiple circles for organic look */}
            <circle cx="30" cy="55" r="15" fill="#228B22" opacity="0.8" />
            <circle cx="50" cy="55" r="15" fill="#32CD32" opacity="0.8" />
            <circle cx="40" cy="40" r="18" fill="#228B22" opacity="0.9" />
            <circle cx="25" cy="40" r="12" fill="#32CD32" opacity="0.7" />
            <circle cx="55" cy="40" r="12" fill="#228B22" opacity="0.7" />
            {/* Growth stage effects */}
            {growthLevel > 50 && (
              <>
                <circle cx="40" cy="35" r="8" fill="#90EE90" opacity="0.6" />
                <circle cx="35" cy="48" r="6" fill="#ADFF2F" opacity="0.5" />
              </>
            )}
          </svg>
        );
      
      case "willow":
        return (
          <svg width="100%" height="100%" viewBox="0 0 70 100" style={{ opacity: baseOpacity, transform: `scale(${scale})` }}>
            {/* Trunk */}
            <rect x="32" y="60" width="6" height="40" fill="#8B4513" rx="2" />
            {/* Drooping branches */}
            <path d="M35 50 Q20 65 15 85" stroke="#228B22" strokeWidth="2" fill="none" />
            <path d="M35 50 Q50 65 55 85" stroke="#228B22" strokeWidth="2" fill="none" />
            <path d="M35 45 Q25 60 18 75" stroke="#32CD32" strokeWidth="2" fill="none" />
            <path d="M35 45 Q45 60 52 75" stroke="#32CD32" strokeWidth="2" fill="none" />
            {/* Leaves along branches */}
            <ellipse cx="20" cy="70" rx="8" ry="4" fill="#228B22" opacity="0.8" />
            <ellipse cx="50" cy="70" rx="8" ry="4" fill="#228B22" opacity="0.8" />
            <ellipse cx="25" cy="55" rx="6" ry="3" fill="#32CD32" opacity="0.7" />
            <ellipse cx="45" cy="55" rx="6" ry="3" fill="#32CD32" opacity="0.7" />
            {/* Crown */}
            <ellipse cx="35" cy="45" rx="15" ry="10" fill="#228B22" opacity="0.8" />
          </svg>
        );
      
      case "lotus":
        return (
          <svg width="100%" height="100%" viewBox="0 0 60 40" style={{ opacity: baseOpacity, transform: `scale(${scale})` }}>
            {/* Water ripples */}
            <ellipse cx="30" cy="35" rx="25" ry="3" fill="#87CEEB" opacity="0.3" />
            <ellipse cx="30" cy="35" rx="20" ry="2" fill="#87CEEB" opacity="0.5" />
            {/* Lily pad */}
            <ellipse cx="30" cy="30" rx="18" ry="8" fill="#228B22" opacity="0.6" />
            {/* Lotus petals */}
            <ellipse cx="30" cy="25" rx="8" ry="4" fill="#FFB6C1" opacity="0.8" />
            <ellipse cx="25" cy="25" rx="6" ry="3" fill="#FF69B4" opacity="0.7" />
            <ellipse cx="35" cy="25" rx="6" ry="3" fill="#FF69B4" opacity="0.7" />
            <ellipse cx="30" cy="20" rx="5" ry="3" fill="#FF1493" opacity="0.9" />
            {/* Center */}
            <circle cx="30" cy="23" r="2" fill="#FFD700" opacity="0.8" />
            {/* Growth stage effects */}
            {growthLevel > 70 && (
              <>
                <ellipse cx="22" cy="23" rx="4" ry="2" fill="#FFB6C1" opacity="0.6" />
                <ellipse cx="38" cy="23" rx="4" ry="2" fill="#FFB6C1" opacity="0.6" />
              </>
            )}
          </svg>
        );
      
      case "sage":
        return (
          <svg width="100%" height="100%" viewBox="0 0 50 60" style={{ opacity: baseOpacity, transform: `scale(${scale})` }}>
            {/* Stem */}
            <rect x="23" y="40" width="4" height="20" fill="#228B22" rx="1" />
            {/* Leaves - arranged in pairs */}
            <ellipse cx="18" cy="45" rx="8" ry="4" fill="#9ACD32" opacity="0.8" />
            <ellipse cx="32" cy="45" rx="8" ry="4" fill="#9ACD32" opacity="0.8" />
            <ellipse cx="15" cy="35" rx="7" ry="3" fill="#8FBC8F" opacity="0.8" />
            <ellipse cx="35" cy="35" rx="7" ry="3" fill="#8FBC8F" opacity="0.8" />
            <ellipse cx="20" cy="25" rx="6" ry="3" fill="#9ACD32" opacity="0.9" />
            <ellipse cx="30" cy="25" rx="6" ry="3" fill="#9ACD32" opacity="0.9" />
            {/* Top cluster */}
            <circle cx="25" cy="20" r="8" fill="#8FBC8F" opacity="0.7" />
            <circle cx="22" cy="15" r="5" fill="#9ACD32" opacity="0.8" />
            <circle cx="28" cy="15" r="5" fill="#9ACD32" opacity="0.8" />
            {/* Growth stage effects */}
            {growthLevel > 60 && (
              <>
                <circle cx="25" cy="12" r="3" fill="#ADFF2F" opacity="0.6" />
                <ellipse cx="12" cy="30" rx="5" ry="2" fill="#9ACD32" opacity="0.6" />
                <ellipse cx="38" cy="30" rx="5" ry="2" fill="#9ACD32" opacity="0.6" />
              </>
            )}
          </svg>
        );
      
      default:
        return null;
    }
  }, [type, growthLevel, baseOpacity, scale]);

  return (
    <div 
      className={`plant-sprite ${type} plant-growth-stage-${growthStage} ${isGrowing ? 'growing' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {plantSvg}
    </div>
  );
}
