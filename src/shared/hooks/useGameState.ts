import { useState } from "react";

type ScreenPhase = "Rule" | "Main";
type GameStatus = "Idle" | "Playing";
type AnswerStatus = "Submitted" | "None";

export function useGameState() {
  const [screenPhase, setScreenPhase] = useState<ScreenPhase>("Rule");
  const [gameStatus, setGameStatus] = useState<GameStatus>("Idle");
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>("None");

  return {
    screenPhase,
    gameStatus,
    answerStatus,
    setScreenPhase,
    setGameStatus,

    startGame: () => {
      setScreenPhase("Main");
      setGameStatus("Idle");
    },
    submitAnswer: () => setAnswerStatus("Submitted"),
    restartGame: () => {
      setScreenPhase("Rule");
      setGameStatus("Idle");
      setAnswerStatus("None");
    },
    continueGame: () => {
      setGameStatus("Idle");
      setAnswerStatus("None");
    },
    playGame: () => {
      setGameStatus("Playing");
    }
  };
}
