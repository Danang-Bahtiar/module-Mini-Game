import { useState, useCallback } from "react";

type UseScoreProps = {
  initialScore?: number;
  delta?: number;
  onScoreChange?: (newScore: number, oldScore: number) => void;
};

export function useScore({
  initialScore = 0,
  delta = 1,
  onScoreChange,
}: UseScoreProps = {}) {
  const [score, setScore] = useState(initialScore);

  const increase = useCallback(() => {
    setScore((prev) => {
      const next = prev + delta;
      onScoreChange?.(next, prev);
      return next;
    });
  }, [delta, onScoreChange]);

  const decrease = useCallback(() => {
    setScore((prev) => {
      const next = prev - delta;
      onScoreChange?.(next, prev);
      return next;
    });
  }, [delta, onScoreChange]);

  const resetScore = useCallback(() => {
    onScoreChange?.(0, score);
    setScore(0);
  }, [onScoreChange, score]);

  return {
    score,
    setScore,
    increase,
    decrease,
    resetScore,
  };
}
