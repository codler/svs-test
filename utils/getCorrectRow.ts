import { numberGameMaxSelection } from "@/constants/gameRules";

export async function getCorrectRow(): Promise<number[]> {
  // simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const numbers: number[] = [];
  while (numbers.length < numberGameMaxSelection) {
    const n = Math.floor(Math.random() * 50) + 1;
    if (!numbers.includes(n)) {
      numbers.push(n);
    }
  }
  return numbers.sort((a, b) => a - b);
}
