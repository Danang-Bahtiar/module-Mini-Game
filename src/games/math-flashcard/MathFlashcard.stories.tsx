import { Meta, StoryObj } from "@storybook/react";
import { MathFlashcard } from "./main";

const meta: Meta<typeof MathFlashcard> = {
    title: "Games/Math Flashcard",
    component: MathFlashcard,
    tags: ["autodocs"],
    argTypes: {
        gameSettings: {
        control: "object",
        description: "Settings for the Math Flashcard game",
        },
        onGameEnd: {
        action: "gameEnded",
        description: "Callback when the game ends",
        },
        onExitButton: {
        action: "backButtonClicked",
        description: "Callback for back button click",
        },
    },
}

export default meta;

type Story = StoryObj<typeof MathFlashcard>;

export const Default: Story = {
    args: {
        gameSettings: {
            gameId: "Casual Mathflashcard",
            playerId: "player1",
            gameOperation: "addAndSub",
        },
        onGameEnd: (gameResult) => console.log("Game ended:", gameResult),
        onExitButton: () => console.log("Back button clicked"),
    },
};

export const TimerDef: Story = {
    args: {
        gameSettings: {
            gameId: "Timed Mathflashcard",
            playerId: "player1",
            gameOperation: "addAndSub",
            timePerLevel: 10,
            gameDifficulty: "easy",
        },
        onGameEnd: (gameResult) => console.log("Game ended:", gameResult),
        onExitButton: () => console.log("Back button clicked"),
    }
}