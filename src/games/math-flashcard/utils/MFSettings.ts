/**
 * Configuration settings for Math Flashcard games.
 *
 * Players begin with a total of 0 and apply the selected operation
 * (e.g., addition, subtraction) to each sequential number in the list.
 *
 * There are three modes:
 * - "Casual Mathflashcard": No timers or delays.
 * - "Timed Mathflashcard": Time-limited level, no delay between elements.
 * - "Custom Mathflashcard": Full control over time and pacing.
 *
 * The presence or absence of `timePerLevel`, `delayPerElement`, and `elementPerLevel` depends on the `gameId`.
 *
 * @property {"Casual Mathflashcard" | "Timed Mathflashcard" | "Custom Mathflashcard"} gameId - Game mode identifier.
 * @property {"easy" | "medium" | "hard"} gameDifficulty - Difficulty level of the game. Required for "Timed" mode; omit in "Casual" and "Custom" modes.
 * @property {"additionOnly" | "substractionOnly" | "multipicationOnly" | "withoutAddition" | "withoutSubstraction" | "withoutMultipication" | "withoutDivision" | "addAndSub" | "allFour"} gameOperation - Type of operations used during the game. default "addAndSub" for easy, "withoutDivision" for medium and "allFour" for Hard.
 * @property {string} playerId - Unique identifier for the player.
 *
 * @property {number} [timePerLevel] - Time limit per level in seconds. Required for "Timed" and "Custom" modes; omit in "Casual". default 40 seconds for easy, 30 seconds for medium and 20 seconds for hard.
 * @property {number} [delayPerElement] - Delay between each element in seconds. Required only in "Custom" mode. default 1.5 seconds for easy, 1.3 seconds for medium and 0.9 seconds for hard
 * @property {number} [elementPerLevel] - Number of elements per level. Required only in "Custom" mode. default 5 for easy, 10 for medium and 15 for hard.
 * @property {number} [addAndSubLimit] - Limit max number for addition and subtraction operations. Required only in "Custom" mode. set by default to 100 for Casual and Timer modes.
 * @property {number} [multipicationLimit] - Limit max number for multiplication operations. Required only in "Custom" mode. set by default to 15 for Casual and Timer modes.
 * @property {number} [divisionLimit] - Limit max number for division operations. Required only in "Custom" mode. set by default to 10 for Casual and Timer modes.
 */

export type MathGameSettings =
  | {
      gameId: "Casual Mathflashcard";
      gameDifficulty?: never;
      gameOperation?:
        | "additionOnly"
        | "substractionOnly"
        | "withoutAddition"
        | "withoutSubstraction"
        | "withoutMultipication"
        | "withoutDivision"
        | "multipicationOnly"
        | "addAndSub"
        | "allFour";
      playerId: string;
      timePerLevel?: never;
      delayPerElement?: never;
      elementPerLevel?: never;
      addAndSubLimit?: never;
      multipicationLimit?: never;
      divisionLimit?: never;
    }
  | {
      gameId: "Timed Mathflashcard";
      gameDifficulty: "easy" | "medium" | "hard";
      gameOperation?:
        | "additionOnly"
        | "substractionOnly"
        | "withoutAddition"
        | "withoutSubstraction"
        | "withoutMultipication"
        | "withoutDivision"
        | "multipicationOnly"
        | "addAndSub"
        | "allFour";
      playerId: string;
      timePerLevel?: number;
      delayPerElement?: never;
      elementPerLevel?: never;
      addAndSubLimit?: never;
      multipicationLimit?: never;
      divisionLimit?: never;
    }
  | {
      gameId: "Custom Mathflashcard";
      gameDifficulty?: never;
      gameOperation?:
        | "additionOnly"
        | "substractionOnly"
        | "withoutAddition"
        | "withoutSubstraction"
        | "withoutMultipication"
        | "withoutDivision"
        | "multipicationOnly"
        | "addAndSub"
        | "allFour";
      playerId: string;
      timePerLevel?: number;
      delayPerElement?: number;
      elementPerLevel?: number;
      addAndSubLimit?: number;
      multipicationLimit?: number;
      divisionLimit?: number;
    };
