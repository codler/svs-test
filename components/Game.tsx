"use client";
import React, { useCallback, useState } from "react";
import { SelectionView } from "./SelectionView";
import { ResultView } from "./ResultView";
import { useCorrectRow } from "../hooks/useCorrectRow";
import { generateRandomNumbers } from "../utils/selection";
import { numberGameMaxSelection } from "@/constants/gameRules";

type Selected = {
  value: number;
  source: "manual" | "random";
};

// create 1..50
const numbers = Array.from({ length: 50 }, (_, i) => i + 1);

export const Game: React.FC = () => {
  const [selected, setSelected] = useState<Selected[]>([]);
  const { correctRow, loading: isLoading, fetchCorrect, reset } = useCorrectRow();

  const toggleNumber = useCallback((n: number) => {
    setSelected((prev) => {
      const exists = prev.find((s) => s.value === n);
      if (exists) {
        // always allow deselecting
        return prev.filter((s) => s.value !== n);
      }
      // don't add more than numberGameMaxSelection
      if (prev.length >= numberGameMaxSelection) {
        return prev;
      }
      // add as manual
      return [...prev, { value: n, source: "manual" as const }].sort(
        (a, b) => a.value - b.value,
      );
    });
  }, []);

  const onRandomize = useCallback(() => {
    setSelected((prev) => {
      const manual = prev
        .filter((s) => s.source === "manual")
        .map((s) => s.value);
      const needed = numberGameMaxSelection - manual.length;
      if (needed <= 0) {
        return prev;
      }
      const randoms = generateRandomNumbers(needed, manual);
      const combined: Selected[] = [
        ...manual.map((v) => ({ value: v, source: "manual" as const })),
        ...randoms.map((v) => ({ value: v, source: "random" as const })),
      ];
      return combined.sort((a, b) => a.value - b.value);
    });
  }, []);

  const onCorrect = useCallback(async () => {
    await fetchCorrect();
  }, [fetchCorrect]);

  const onRestart = useCallback(() => {
    setSelected([]);
    reset();
  }, [reset]);

  const manualSelectedCount = selected.filter(
    (s) => s.source === "manual",
  ).length;
  const selectedValues = selected.map((s) => s.value);
  const disabledNumbers =
    selected.length >= numberGameMaxSelection
      ? numbers.filter((n) => !selectedValues.includes(n))
      : [];

  return (
    <div className="flex flex-col items-center gap-6">
      {!correctRow ? (
        <SelectionView
          selectedValues={selectedValues}
          disabledNumbers={disabledNumbers}
          onCorrect={onCorrect}
          onRandomize={onRandomize}
          onToggle={toggleNumber}
          manualSelectedCount={manualSelectedCount}
          selectedCount={selected.length}
          isLoading={isLoading}
        />
      ) : (
        <ResultView
          selected={selectedValues}
          correctRow={correctRow}
          onRestart={onRestart}
        />
      )}
    </div>
  );
};
