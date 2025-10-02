import { Button } from "@/components/ui/button";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

export type SortField = "wpm" | "races" | "accuracy";
export type SortDirection = "asc" | "desc";

interface SortControlsProps {
  activeSort: SortField;
  direction: SortDirection;
  onSort: (field: SortField) => void;
}

export function SortControls({ activeSort, direction, onSort }: SortControlsProps) {
  const getSortIcon = (field: SortField) => {
    if (activeSort !== field) {
      return <ArrowUpDown className="h-4 w-4" />;
    }
    return direction === "desc" ? (
      <ArrowDown className="h-4 w-4" />
    ) : (
      <ArrowUp className="h-4 w-4" />
    );
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm text-muted-foreground mr-2">Sort by:</span>
      
      <Button
        variant={activeSort === "wpm" ? "default" : "outline"}
        size="sm"
        onClick={() => onSort("wpm")}
        data-testid="button-sort-wpm"
      >
        {getSortIcon("wpm")}
        <span className="ml-2">Speed</span>
      </Button>

      <Button
        variant={activeSort === "races" ? "default" : "outline"}
        size="sm"
        onClick={() => onSort("races")}
        data-testid="button-sort-races"
      >
        {getSortIcon("races")}
        <span className="ml-2">Races</span>
      </Button>

      <Button
        variant={activeSort === "accuracy" ? "default" : "outline"}
        size="sm"
        onClick={() => onSort("accuracy")}
        data-testid="button-sort-accuracy"
      >
        {getSortIcon("accuracy")}
        <span className="ml-2">Accuracy</span>
      </Button>
    </div>
  );
}
