import { UserPlus, Gauge } from "lucide-react";
import { AddRacerDialog } from "./AddRacerDialog";

interface EmptyStateProps {
  onAdd?: (username: string) => void;
}

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="bg-muted/50 p-8 rounded-full mb-6">
        <Gauge className="h-16 w-16 text-muted-foreground" />
      </div>
      
      <h3 className="text-2xl font-semibold mb-2">No Racers Yet</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        Start tracking your team's performance by adding your first racer. Enter their Nitro Type username to get started.
      </p>
      
      <AddRacerDialog onAdd={onAdd} />
    </div>
  );
}
