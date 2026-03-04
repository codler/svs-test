import { FC } from "react";
import { Button } from "./ui/Button";

type NumberGridProps = {
  selected: number[];
  onToggle: (value: number) => void;
  disabledNumbers?: number[];
};

// create 1..50
const numbers = Array.from({ length: 50 }, (_, i) => i + 1);

export const NumberGrid: FC<NumberGridProps> = ({
  selected,
  onToggle,
  disabledNumbers = [],
}) => {
  return (
    <div
      role="grid"
      aria-label="nummerbrickan"
      className="grid grid-cols-5 gap-2 max-w-md"
    >
      {numbers.map((n) => {
        const isSelected = selected.includes(n);
        const isDisabled = disabledNumbers.includes(n);
        return (
          <Button
            key={n}
            role="gridcell"
            variant="cell"
            className={`
              ${isSelected ? "bg-indigo-500 text-white" : "bg-white text-gray-700"}
              ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-100"}
            `}
            onClick={() => !isDisabled && onToggle(n)}
            disabled={isDisabled}
          >
            {n}
          </Button>
        );
      })}
    </div>
  );
};
