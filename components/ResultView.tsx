import { FC } from "react";
import { SelectedRow } from "./SelectedRow";
import { Button } from "./ui/Button";

type ResultViewProps = {
  selected: number[];
  correctRow: number[];
  onRestart: () => void;
};

export const ResultView: FC<ResultViewProps> = ({
  selected,
  correctRow,
  onRestart,
}) => {
  return (
    <>
      <h2 className="text-xl font-semibold">Resultat</h2>
      <div>
        <p className="font-medium">Din rad:</p>
        <SelectedRow
          numbers={selected}
          highlight={correctRow.filter((n) => selected.includes(n))}
        />
      </div>
      <div>
        <p className="font-medium">Rätt rad:</p>
        <SelectedRow numbers={correctRow} highlight={correctRow} />
      </div>
      <Button
        type="button"
        onClick={onRestart}
        variant="restart"
        className="mt-4"
      >
        Spela igen
      </Button>
    </>
  );
};
