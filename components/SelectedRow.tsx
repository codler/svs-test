import { FC } from "react";

type SelectedRowProps = {
  numbers: number[];
  highlight?: number[];
};

export const SelectedRow: FC<SelectedRowProps> = ({
  numbers,
  highlight = [],
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {numbers.map((n) => {
        const isHighlighted = highlight.includes(n);
        return (
          <span
            key={n}
            className={`h-8 w-8 flex items-center justify-center rounded text-sm font-semibold
              ${isHighlighted ? "bg-green-400 text-white" : "bg-gray-200 text-gray-800"}`}
          >
            {n}
          </span>
        );
      })}
    </div>
  );
};
