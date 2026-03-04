import { useCallback, useState } from "react";

export function useCorrectRow() {
  const [correctRow, setCorrectRow] = useState<number[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchCorrect = useCallback(async (): Promise<number[]> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/correct");
      if (!res.ok) {
        throw new Error(`Failed to fetch correct row: ${res.status}`);
      }
      const data: number[] = await res.json();
      setCorrectRow(data);
      return data;
    } catch (e) {
      setError(e as Error);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setCorrectRow(null);
    setError(null);
    setLoading(false);
  }, []);

  return { correctRow, loading, error, fetchCorrect, reset };
}
