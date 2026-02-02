"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// ============= TYPES =============

export interface MoodData {
  x: number;
  y: number;
  color: string;
  mood: string;
}

interface MoodHistoryItem extends MoodData {
  timestamp: string;
  id: string;
}

interface MoodContextType {
  currentMood: MoodData | null;
  setCurrentMood: (mood: MoodData) => void;
  moodHistory: MoodHistoryItem[];
  addMoodToHistory: (mood: MoodData) => void;
  clearHistory: () => void;
  isLoading: boolean;
}

// ============= CONTEXT =============

const MoodContext = createContext<MoodContextType | undefined>(undefined);

const STORAGE_KEY = "user-mood-data";
const MAX_HISTORY = 10;

// ============= PROVIDER =============

export const MoodProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [currentMood, setCurrentMood] = useState<MoodData | null>(null);
  const [moodHistory, setMoodHistory] = useState<MoodHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar do localStorage ao iniciar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setCurrentMood(data.current || null);
        setMoodHistory(data.history || []);
      }
    } catch (error) {
      console.error("Error loading mood data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Salvar no localStorage quando mudar
  useEffect(() => {
    if (!isLoading) {
      try {
        const data = {
          current: currentMood,
          history: moodHistory,
          lastUpdated: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (error) {
        console.error("Error saving mood data:", error);
      }
    }
  }, [currentMood, moodHistory, isLoading]);

  const addMoodToHistory = (mood: MoodData) => {
    const newHistoryItem: MoodHistoryItem = {
      ...mood,
      timestamp: new Date().toISOString(),
      id: `mood-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    setMoodHistory((prev) => [
      newHistoryItem,
      ...prev.slice(0, MAX_HISTORY - 1),
    ]);
  };

  const clearHistory = () => {
    setMoodHistory([]);
    setCurrentMood(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <MoodContext.Provider
      value={{
        currentMood,
        setCurrentMood,
        moodHistory,
        addMoodToHistory,
        clearHistory,
        isLoading,
      }}
    >
      {children}
    </MoodContext.Provider>
  );
};

// ============= HOOK =============

export const useMood = (): MoodContextType => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error("useMood must be used within a MoodProvider");
  }
  return context;
};
