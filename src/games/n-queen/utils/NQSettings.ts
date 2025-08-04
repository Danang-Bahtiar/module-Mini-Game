export type NQGameSettings = {
    gameId: "Casual N-Queen";
    gameDifficulty: "easy" | "medium" | "hard";
    gridSize?: never;
    timePerLevel?: never;
    numberOfColor?: never;
} | {
    gameId: "Timed N-Queen";
    gameDifficulty: "easy" | "medium" | "hard";
    gridSize?: never;
    timePerLevel?: number;
    numberOfColor?: never;
} | {
    gameId: "Custom N-Queen";
    gameDifficulty?: never;
    gridSize?: number;
    timePerLevel?: number;
    numberOfColor?: number;
}