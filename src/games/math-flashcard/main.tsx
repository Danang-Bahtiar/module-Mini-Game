import { useEffect, useState } from "react";
import { MathRule } from "./components/rules";
import { generateMathQuestion } from "./utils/GanerateQuestion";
import Loading from "../../shared/ui/layout/Loading";
import { Header } from "../../shared/ui/layout/Header";
import { Countdown } from "../../shared/ui/base/countdown/Countdown";
import { Button } from "../../shared/ui/base/button/Button";
import Question from "./components/question";
import { InputField } from "../../shared/ui/base/Input/Input";
import {
  MdCheckCircleOutline,
  MdStopCircle,
  MdRestartAlt,
} from "react-icons/md";
import { BsFillSkipForwardFill } from "react-icons/bs";
import { useScore } from "../../shared/hooks/useScore";
import { useMathSetting } from "./hooks/useMathSetting";
import { useGameState } from "../../shared/hooks/useGameState";
import { MathGameSettings } from "./utils/MFSettings";
import { GameResults } from "../../shared/type/GameResult";
import { MainOuterContainer } from "../../shared/ui/styles";

type MathFlashcardProps = {
  gameSettings: MathGameSettings;
  onGameEnd: (gameResult: GameResults) => void;
  onExitButton: () => void;
};

/**
 * MathFlashcard component for the Math Flashcard game.
 * @property {MathGameSettings} gameSettings - Settings for the Math Flashcard game.
 * @property {(gameResult: GameResults) => void} onGameEnd - Callback when the game ends.
 * @property {() => void} onExitButton - Callback for exit button click.
 */
export const MathFlashcard = ({
  gameSettings,
  onGameEnd,
  onExitButton,
}: MathFlashcardProps) => {
  const {
    timePerLevel,
    elementPerLevel,
    delayPerElement,
    levelOperation,
    basicLim,
    mulLim,
    divLim,
  } = useMathSetting(gameSettings);

  const { score, increase, resetScore } = useScore();

  const {
    screenPhase,
    gameStatus,
    answerStatus,
    startGame,
    submitAnswer,
    restartGame,
    continueGame,
    playGame,
  } = useGameState();

  const [levelQuestion, setLevelQuestion] = useState<string[]>([]);
  const [levelAnswer, setLevelAnswer] = useState<number>(0);
  const [playerAnswer, setPlayerAnswer] = useState<string>("");

  useEffect(() => {
    if (gameStatus === "Idle") {
      const { question, answer } = generateMathQuestion({
        elementPerLevel,
        levelOperation,
        addAndSubLimit: basicLim,
        multipicationLimit: mulLim,
        divisionLimit: divLim,
      });

      setLevelAnswer(answer);
      setLevelQuestion([...question, "?"]);
      playGame();
    }
  }, [gameStatus]);

  const handleOnGameEnd = () => {
    const gameResult: GameResults = {
      playerId: gameSettings.playerId,
      gameId: gameSettings.gameId,
      score: score,
    };

    submitAnswer();
    alert("Game Over! Your score: " + score);
    resetScore();
    onGameEnd(gameResult);
  };

  const handleOnContinue = () => {
    continueGame();
    setPlayerAnswer("");
  };

  const handleOnSubmit = () => {
    if (Number(playerAnswer) === levelAnswer) {
      increase();
      alert("Correct! Your score: " + (score + 1));
    } else {
      alert("Incorrect! The correct answer was: " + levelAnswer);
    }
    submitAnswer();
  };

  return (
    <div className="mg">
      <div className={MainOuterContainer}>
        {screenPhase === "Rule" && (
          <MathRule
            handleStartButton={() => {
              startGame();
            }}
            handleBackButton={() => {
              onExitButton();
            }}
          />
        )}
        {screenPhase === "Main" && (
          <>
            {gameStatus === "Idle" && <Loading />}
            {gameStatus === "Playing" && (
              <>
                {/*START OF HEADER */}
                <Header
                  left={<div className="mg-font-bold mg-text-2xl">{score}</div>}
                  center={
                    <>
                      {timePerLevel !== 0 ? (
                        <Countdown
                          initialTime={timePerLevel}
                          onTimeUp={() => {
                            alert("Done");
                            handleOnGameEnd();
                          }}
                        />
                      ) : (
                        <div className="mg-font-bold mg-text-2xl">
                          {gameSettings.playerId}
                        </div>
                      )}
                    </>
                  }
                  right={
                    <Button
                      icon={<MdRestartAlt />}
                      label="Restart"
                      type="secondary"
                      onClick={() => {
                        restartGame();
                        resetScore();
                        setPlayerAnswer("");
                      }}
                    />
                  }
                />
                {/* END OF HEADER */}
                {/* START OF QUESTION CONTENT */}
                <Question
                  question={levelQuestion}
                  delay={delayPerElement * 1000}
                />
                {/* END OF QUESTION CONTENT */}
                {/* START OF INPUT CONTENT */}
                {answerStatus === "Submitted" ? (
                    <div className="mg-flex mg-flex-row mg-justify-center mg-gap-4">
                    <Button
                      icon={<BsFillSkipForwardFill />}
                      label="Continue"
                      onClick={handleOnContinue}
                      type="primary"
                    />
                    <Button
                      icon={<MdStopCircle />}
                      label="End Game"
                      onClick={handleOnGameEnd}
                      type="danger"
                    />
                    <div />
                  </div>
                ) : (
                    <div className="mg-flex mg-flex-col mg-items-center">
                    <InputField
                      type="text"
                      placeholder="Enter your answer here!"
                      value={playerAnswer.toString()}
                      onChange={(e) => {
                        if (/^[\d-]*$/.test(e.target.value)) {
                          setPlayerAnswer(e.target.value);
                        }
                      }}
                      error={
                        /^[\d-]*$/.test(playerAnswer.toString())
                          ? ""
                          : "Invalid input"
                      }
                    />
                    <Button
                      icon={<MdCheckCircleOutline />}
                      label="Submit"
                      onClick={handleOnSubmit}
                      type="primary"
                    />
                  </div>
                )}
                {/* END OF INPUT CONTENT */}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};
