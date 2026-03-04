import { FC } from "react";
import { Button } from "./ui/Button";
import { numberGameMaxSelection } from "@/constants/gameRules";

type ControlsProps = {
  onRandomize: () => void;
  onCorrect: () => void;
  selectedCount: number;
  disabledRandom: boolean;
};

export const Controls: FC<ControlsProps> = ({
  onRandomize,
  onCorrect,
  selectedCount,
  disabledRandom,
}) => {
  return (
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
      <Button onClick={onRandomize} disabled={disabledRandom} variant="primary">
        Slumpa nummer
      </Button>
      <Button
        onClick={onCorrect}
        disabled={selectedCount < numberGameMaxSelection}
        variant="secondary"
      >
        Rätta mina nummer
      </Button>
    </div>
  );
};
