export const getZone = (value: number, thresholds: number[]): number => {
  for (let i = 0; i < thresholds.length; i++) {
    if (value < thresholds[i]) return i;
  }
  return thresholds.length;
};

export const getMood = (x: number, y: number): string => {
  const moods = [
    [
      "Very Anxious & Fine",
      "Anxious & Fine",
      "Anxious & Stressed",
      "Very Anxious & Stressed",
    ],
    [
      "Slightly Anxious & Fine",
      "Slightly Anxious",
      "Slightly Anxious & Stressed",
      "Stressed & Anxious",
    ],
    [
      "Fine & Calm",
      "Slightly Calm",
      "Slightly Calm & Stressed",
      "Stressed & Calm",
    ],
    [
      "Very Fine & Calm",
      "Very Calm",
      "Stressed & Very Calm",
      "Very Stressed & Calm",
    ],
  ];

  const h = getZone(x, [25, 50, 75]);
  const v = getZone(y, [25, 50, 75]);

  return moods[v][h];
};

export const getColor = (x: number, y: number): string => {
  const hue = x * 5;
  const saturation = 30 + Math.abs(50 - x) * 0.4;
  const lightness = 70 - y * 0.1;

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export const getPosition = (
  clientX: number,
  clientY: number,
  rect: DOMRect,
): { x: number; y: number } => {
  const x = ((clientX - rect.left) / rect.width) * 100;
  const y = ((clientY - rect.top) / rect.height) * 100;

  return {
    x: Math.max(0, Math.min(100, x)),
    y: Math.max(0, Math.min(100, y)),
  };
};
