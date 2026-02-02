"use client";

import MoodSelector from "@/components/mood-selector/MoodSelector";
import { useMood } from "@/contexts/MoodContext";
import { useRouter } from "next/navigation";

export default function AnxietyLevelPage() {
  const { setCurrentMood, addMoodToHistory, currentMood } = useMood();
  const router = useRouter();

  const handleNext = () => {
    if (currentMood) {
      addMoodToHistory(currentMood);
    }
    router.back();
  };

  return <MoodSelector onColorChange={setCurrentMood} onNext={handleNext} />;
}
