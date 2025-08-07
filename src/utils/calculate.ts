import { Operation } from "../types/Operation";

export const calculate = (a: number, b: number, operation: Operation): number => {
  switch (operation) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    case 'mod': return a % b;
    default: throw new Error(`Unknown operation: ${operation}`);
  }
};