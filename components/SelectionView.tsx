import { FC } from "react";
import { NumberGrid } from "./NumberGrid";
import { SelectedRow } from "./SelectedRow";
import { Controls } from "./Controls";
import { numberGameMaxSelection } from "@/constants/gameRules";

type SelectionViewProps = {
  selectedValues: number[];
  disabledNumbers: number[];
  onToggle: (n: number) => void;
  onRandomize: () => void;
  onCorrect: () => void;
  manualSelectedCount: number;
  selectedCount: number;
  isLoading: boolean;
};

export const SelectionView: FC<SelectionViewProps> = ({
  selectedValues,
  disabledNumbers,
  onToggle,
  onRandomize,
  onCorrect,
  manualSelectedCount,
  selectedCount,
  isLoading,
}) => {
  return (
    <>
      <NumberGrid
        selected={selectedValues}
        onToggle={onToggle}
        disabledNumbers={disabledNumbers}
      />
      <SelectedRow numbers={selectedValues} />
      <Controls
        onRandomize={onRandomize}
        onCorrect={onCorrect}
        selectedCount={selectedCount}
        disabledRandom={manualSelectedCount >= numberGameMaxSelection}
      />
      {isLoading && <p>Hämtar rätt rad...</p>}
    </>
  );
};
