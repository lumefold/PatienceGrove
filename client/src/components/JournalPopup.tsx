import { useState } from "react";
import { usePatienceGrove } from "../lib/stores/usePatienceGrove";

const prompts = [
  "Today, I patiently waited for...",
  "A moment of peace I experienced was...",
  "Something I'm grateful for today is...",
  "When I felt rushed today, I reminded myself...",
  "A small joy I noticed today was...",
  "I practiced patience when...",
  "The most calming part of my day was...",
  "Something that challenged my patience was...",
  "I felt most centered when...",
  "A breath of fresh air in my day was...",
];

export default function JournalPopup() {
  const { saveJournalEntry, skipJournal } = usePatienceGrove();
  const [entry, setEntry] = useState("");
  
  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

  const handleSave = () => {
    saveJournalEntry(entry);
  };

  const handleSkip = () => {
    skipJournal();
  };

  return (
    <div className="journal-overlay">
      <div className="journal-popup">
        <div className="journal-prompt">
          {randomPrompt}
        </div>
        
        <textarea
          className="journal-textarea"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="Take a moment to reflect..."
          autoFocus
        />
        
        <div className="journal-controls">
          <button 
            className="journal-button skip"
            onClick={handleSkip}
          >
            Skip
          </button>
          <button 
            className="journal-button save"
            onClick={handleSave}
          >
            Save Reflection
          </button>
        </div>
      </div>
    </div>
  );
}
