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
    // router.back();
    router.push('/your-journey');
  };

  return (
    <MoodSelector
      initialPosition={
        currentMood ? { x: currentMood.x, y: currentMood.y } : undefined
      }
      onColorChange={setCurrentMood}
      onNext={handleNext}
    />
  );
}
