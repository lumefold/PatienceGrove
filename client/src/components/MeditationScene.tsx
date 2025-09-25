import { useState, useEffect } from "react";
import { usePatienceGrove } from "../lib/stores/usePatienceGrove";

export default function MeditationScene() {
  const { completeMeditation, cancelMeditation } = usePatienceGrove();
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsActive(false);
            completeMeditation(selectedDuration * 60);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, selectedDuration, completeMeditation]);

  const startMeditation = () => {
    setTimeLeft(selectedDuration * 60);
    setIsActive(true);
  };

  const handleCancel = () => {
    setIsActive(false);
    setTimeLeft(0);
    cancelMeditation();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="meditation-overlay">
      <div className="meditation-scene">
        <div className="meditation-lotus">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <ellipse cx="20" cy="25" rx="12" ry="6" fill="#FFB6C1" opacity="0.8" />
            <ellipse cx="16" cy="22" rx="8" ry="4" fill="#FF69B4" opacity="0.7" />
            <ellipse cx="24" cy="22" rx="8" ry="4" fill="#FF69B4" opacity="0.7" />
            <ellipse cx="20" cy="18" rx="6" ry="3" fill="#FF1493" opacity="0.9" />
            <circle cx="20" cy="20" r="2" fill="#FFD700" opacity="0.8" />
          </svg>
        </div>
        
        {!isActive ? (
          <>
            <div className="meditation-duration-selector">
              {[1, 2, 3, 4, 5].map(duration => (
                <button
                  key={duration}
                  className={`duration-button ${selectedDuration === duration ? 'selected' : ''}`}
                  onClick={() => setSelectedDuration(duration)}
                >
                  {duration}m
                </button>
              ))}
            </div>
            
            <div className="meditation-controls">
              <button 
                className="meditation-button start"
                onClick={startMeditation}
              >
                Begin
              </button>
              <button 
                className="meditation-button cancel"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="meditation-timer">
              {formatTime(timeLeft)}
            </div>
            
            <div className="meditation-controls">
              <button 
                className="meditation-button cancel"
                onClick={handleCancel}
              >
                End Session
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
