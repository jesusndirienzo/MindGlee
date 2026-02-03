export interface Position {
  x: number;
  y: number;
}

export interface MoodData {
  x: number;
  y: number;
  color: string;
  mood: string;
}

export interface MoodSelectorProps {
  onColorChange?: (data: MoodData) => void;
  onNext?: () => void;
  initialPosition?: Position;
}
