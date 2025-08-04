// import { useEffect, useState } from "react";
// import { NQGameSettings } from "./utils/NQSettings";
// import { QueenRule } from "./components/rules";

// type NQueenProps = {
//   gameSettings: NQGameSettings;
//   onGameEnd: () => void;
//   onExitButton: () => void;
// };

// export const NQueen = ({
//   gameSettings,
//   onGameEnd,
//   onExitButton,
// }: NQueenProps) => {
//     useEffect(() => {
//         const cs = gameSettings.gridSize ? gameSettings.gridSize : gameSettings.gameDifficulty === "hard" ? 10 : gameSettings.gameDifficulty === "medium" ? 8 : 5;

//         const ct = gameSettings.timePerLevel ? gameSettings.timePerLevel : gameSettings.gameDifficulty === "hard" ? 45 : gameSettings.gameDifficulty === "medium" ? 60 : 75;

//         const cc = gameSettings.numberOfColor ? gameSettings.numberOfColor : Math.floor(Math.random() *10) + 1;

//         setGridSize(cs);
//         setTimePerLevel(ct);
//         setNumberOfColor(cc);
//     })

//     const [gridSize, setGridSize] = useState<number>(0);
//     const [timePerLevel, setTimePerLevel] = useState<number>(0);
//     const [numberOfColor, setNumberOfColor] = useState<number>(0);

//     const [gameState, setGameState] = useState("StartScreen");
//     const [gameStatus, setGameStatus] = useState<string>("");

//     return (
//       <div className="mg">
//         <div className="md:mg-1/2 mg-w-full">
//           {gameState === "StartScreen" ? (
//                     <QueenRule
//                       handleStartButton={() => {
//                         setGameState("Started");
//                       }}
//                       handleBackButton={() => {
//                         onExitButton();
//                       }}
//                     />
//                   ) : (false)}
//         </div>
//       </div>
//     )
// };
