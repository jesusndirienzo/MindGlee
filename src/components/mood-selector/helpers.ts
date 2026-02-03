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
  const distanceFromCenter = Math.sqrt(
    Math.pow(x - 50, 2) + Math.pow(y - 50, 2),
  );

  const intensity = Math.min(distanceFromCenter / 70, 1);

  let hue: number;
  if (y < 50) {
    // Anxious: yellow, orange
    hue = 15 + y * 0.8;
  } else {
    // Calm: green, blue
    hue = 140 + (y - 50) * 1.6;
  }

  const saturation = 25 + intensity * 40;

  let lightness: number;
  if (y < 50) {
    lightness = 50 + x * 0.15 - intensity * 8;
  } else {
    lightness = 58 + x * 0.15 + intensity * 5;
  }

  return `hsl(${Math.round(hue)}, ${Math.round(saturation)}%, ${Math.round(lightness)}%)`;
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
