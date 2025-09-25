import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export interface GroveData {
  last_visit_date: string;
  current_streak: number;
  total_meditation_seconds: number;
  journal_entries: string[];
  oak_growth_level: number;
  willow_growth_level: number;
  lotus_growth_level: number;
  sage_growth_level: number;
  patience_meter_value: number;
}

interface PatienceGroveState extends GroveData {
  isWateringCanActive: boolean;
  showMeditation: boolean;
  showJournal: boolean;
  dailyMessage: string;
  
  // Actions
  initializeData: () => void;
  waterGrove: () => void;
  startMeditation: () => void;
  completeMeditation: (seconds: number) => void;
  cancelMeditation: () => void;
  saveJournalEntry: (entry: string) => void;
  skipJournal: () => void;
  calculatePatienceMeter: () => void;
  checkDailyVisit: () => void;
}

const defaultData: GroveData = {
  last_visit_date: "",
  current_streak: 0,
  total_meditation_seconds: 0,
  journal_entries: [],
  oak_growth_level: 0,
  willow_growth_level: 0,
  lotus_growth_level: 0,
  sage_growth_level: 0,
  patience_meter_value: 0,
};

export const usePatienceGrove = create<PatienceGroveState>()(
  subscribeWithSelector((set, get) => ({
    ...defaultData,
    isWateringCanActive: false,
    showMeditation: false,
    showJournal: false,
    dailyMessage: "",

    initializeData: () => {
      const savedData = localStorage.getItem("patience-grove-data");
      if (savedData) {
        const data = JSON.parse(savedData) as GroveData;
        set(data);
      }
      get().checkDailyVisit();
    },

    checkDailyVisit: () => {
      const today = new Date().toDateString();
      const { last_visit_date } = get();
      
      if (last_visit_date === today) {
        set({ 
          isWateringCanActive: false,
          dailyMessage: "Your grove is peaceful today. Come back tomorrow." 
        });
      } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (last_visit_date === yesterdayStr) {
          // Consecutive day
          set((state) => ({ 
            current_streak: state.current_streak + 1,
            isWateringCanActive: true,
            dailyMessage: "Welcome back! Your grove awaits your gentle care."
          }));
        } else if (last_visit_date && last_visit_date !== yesterdayStr) {
          // Missed days - but we don't reset streak, just don't increment
          set({ 
            isWateringCanActive: true,
            dailyMessage: "Your grove has been waiting patiently for your return."
          });
        } else {
          // First visit
          set({ 
            current_streak: 1,
            isWateringCanActive: true,
            dailyMessage: "Welcome to your peaceful grove. Tap the watering can to begin."
          });
        }
      }
    },

    waterGrove: () => {
      const today = new Date().toDateString();
      const { last_visit_date } = get();
      
      if (!get().isWateringCanActive) return;
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();
      
      // Check if returning after missed days for Willow growth
      const missedDays = last_visit_date && last_visit_date !== yesterdayStr;
      
      set((state) => {
        const newState = {
          ...state,
          last_visit_date: today,
          oak_growth_level: Math.min(100, state.oak_growth_level + 1),
          willow_growth_level: missedDays ? 
            Math.min(100, state.willow_growth_level + 2) : 
            state.willow_growth_level,
          isWateringCanActive: false,
          showJournal: true,
        };
        
        // Save to localStorage
        const dataToSave: GroveData = {
          last_visit_date: newState.last_visit_date,
          current_streak: newState.current_streak,
          total_meditation_seconds: newState.total_meditation_seconds,
          journal_entries: newState.journal_entries,
          oak_growth_level: newState.oak_growth_level,
          willow_growth_level: newState.willow_growth_level,
          lotus_growth_level: newState.lotus_growth_level,
          sage_growth_level: newState.sage_growth_level,
          patience_meter_value: newState.patience_meter_value,
        };
        localStorage.setItem("patience-grove-data", JSON.stringify(dataToSave));
        
        return newState;
      });
      
      // Calculate patience meter after update
      setTimeout(() => get().calculatePatienceMeter(), 100);
    },

    startMeditation: () => {
      set({ showMeditation: true });
    },

    completeMeditation: (seconds: number) => {
      set((state) => {
        const newState = {
          ...state,
          total_meditation_seconds: state.total_meditation_seconds + seconds,
          lotus_growth_level: Math.min(100, Math.floor((state.total_meditation_seconds + seconds) / 60)),
          showMeditation: false,
        };
        
        // Save to localStorage
        const dataToSave: GroveData = {
          last_visit_date: newState.last_visit_date,
          current_streak: newState.current_streak,
          total_meditation_seconds: newState.total_meditation_seconds,
          journal_entries: newState.journal_entries,
          oak_growth_level: newState.oak_growth_level,
          willow_growth_level: newState.willow_growth_level,
          lotus_growth_level: newState.lotus_growth_level,
          sage_growth_level: newState.sage_growth_level,
          patience_meter_value: newState.patience_meter_value,
        };
        localStorage.setItem("patience-grove-data", JSON.stringify(dataToSave));
        
        return newState;
      });
      
      // Calculate patience meter after update
      setTimeout(() => get().calculatePatienceMeter(), 100);
    },

    cancelMeditation: () => {
      set({ showMeditation: false });
    },

    saveJournalEntry: (entry: string) => {
      if (!entry.trim()) {
        set({ showJournal: false });
        return;
      }
      
      set((state) => {
        const newEntries = [...state.journal_entries, entry.trim()];
        const newState = {
          ...state,
          journal_entries: newEntries,
          sage_growth_level: Math.min(100, newEntries.length * 5),
          showJournal: false,
        };
        
        // Save to localStorage
        const dataToSave: GroveData = {
          last_visit_date: newState.last_visit_date,
          current_streak: newState.current_streak,
          total_meditation_seconds: newState.total_meditation_seconds,
          journal_entries: newState.journal_entries,
          oak_growth_level: newState.oak_growth_level,
          willow_growth_level: newState.willow_growth_level,
          lotus_growth_level: newState.lotus_growth_level,
          sage_growth_level: newState.sage_growth_level,
          patience_meter_value: newState.patience_meter_value,
        };
        localStorage.setItem("patience-grove-data", JSON.stringify(dataToSave));
        
        return newState;
      });
      
      // Calculate patience meter after update
      setTimeout(() => get().calculatePatienceMeter(), 100);
    },

    skipJournal: () => {
      set({ showJournal: false });
    },

    calculatePatienceMeter: () => {
      const { current_streak, total_meditation_seconds, journal_entries } = get();
      const value = Math.min(100, 
        (current_streak * 1) + 
        Math.floor(total_meditation_seconds / 360) + 
        (journal_entries.length * 2)
      );
      
      set((state) => {
        const newState = { ...state, patience_meter_value: value };
        
        // Save to localStorage
        const dataToSave: GroveData = {
          last_visit_date: newState.last_visit_date,
          current_streak: newState.current_streak,
          total_meditation_seconds: newState.total_meditation_seconds,
          journal_entries: newState.journal_entries,
          oak_growth_level: newState.oak_growth_level,
          willow_growth_level: newState.willow_growth_level,
          lotus_growth_level: newState.lotus_growth_level,
          sage_growth_level: newState.sage_growth_level,
          patience_meter_value: newState.patience_meter_value,
        };
        localStorage.setItem("patience-grove-data", JSON.stringify(dataToSave));
        
        return newState;
      });
    },
  }))
);
