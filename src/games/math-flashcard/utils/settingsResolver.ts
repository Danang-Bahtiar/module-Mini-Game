import { MathGameSettings } from "./MFSettings";

export const settingResolver = (settings: MathGameSettings) => {
  const difficultyDefaults = {
    fallback: { time: 0, element: 10, delay: 1.5 },
    easy: { time: 35, element: 5, delay: 1.5 },
    medium: { time: 30, element: 10, delay: 1.3 },
    hard: { time: 20, element: 15, delay: 0.9 },
  };

  const difficulty = settings.gameId === "Casual Mathflashcard" ? "fallback" : settings.gameDifficulty || "easy";
  const defaults = difficultyDefaults[difficulty];

  return {
    time: settings.timePerLevel ?? defaults.time,
    element: settings.elementPerLevel ?? defaults.element,
    delay: settings.delayPerElement ?? defaults.delay,
    ops:
      settings.gameOperation ??
      (settings.gameId === "Timed Mathflashcard" ? "allFour" : "addAndSub"),
    addAndSubLimit: settings.addAndSubLimit ?? 100,
    multipicationLimit: settings.multipicationLimit ?? 15,
    divisionLimit: settings.divisionLimit ?? 10,
  };
};
