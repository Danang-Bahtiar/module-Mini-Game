export type GameOperationMode =
  | "additionOnly"
  | "substractionOnly"
  | "multipicationOnly"
  | "withoutAddition"
  | "withoutSubstraction"
  | "withoutMultipication"
  | "withoutDivision"
  | "addAndSub";

export type QuestionGeneratorOptions = {
  elementPerLevel: number;
  levelOperation: GameOperationMode;
  addAndSubLimit?: number;
  multipicationLimit?: number;
  divisionLimit?: number;
};

export function generateMathQuestion({
  elementPerLevel,
  levelOperation,
  addAndSubLimit = 100,
  multipicationLimit = 15,
  divisionLimit = 10,
}: QuestionGeneratorOptions): { question: string[]; answer: number } {
  const start = 0;
  let current = start;
  const question: string[] = [];

  const getRandom = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const operatorsByMode: Record<GameOperationMode, string[]> = {
    additionOnly: ["+"],
    substractionOnly: ["-"],
    multipicationOnly: ["*"],
    withoutAddition: ["-", "*", "/"],
    withoutSubstraction: ["+", "*", "/"],
    withoutMultipication: ["+", "-", "/"],
    withoutDivision: ["+", "-", "*"],
    addAndSub: ["+", "-"],
  };

  const ops = operatorsByMode[levelOperation];

  for (let i = 0; i < elementPerLevel; i++) {
    const op = ops[Math.floor(Math.random() * ops.length)];
    let num = 1;

    switch (op) {
      case "+":
      case "-":
        num = getRandom(1, addAndSubLimit);
        break;
      case "*":
        num = getRandom(2, multipicationLimit);
        break;
      case "/":
        if (current === 0) {
          // Push a safe starter step before division
          current = getRandom(2, divisionLimit * 2);
          question.push(`+${current}`);
        }
        const validDivisors = Array.from({ length: divisionLimit }, (_, i) => i + 1).filter(
          (n) => current % n === 0
        );
        num = validDivisors.length > 0 ? validDivisors[getRandom(0, validDivisors.length - 1)] : 1;
        break;
    }

    question.push(`${op}${num}`);

    switch (op) {
      case "+":
        current += num;
        break;
      case "-":
        current -= num;
        break;
      case "*":
        current *= num;
        break;
      case "/":
        current = Math.floor(current / num);
        break;
    }
  }

  return { question, answer: current };
}
