import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RefreshCw } from "lucide-react";

interface RefreshControlsProps {
  onRefresh?: () => void;
  lastUpdated?: Date;
}

export function RefreshControls({ onRefresh, lastUpdated }: RefreshControlsProps) {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [timeUntilNext, setTimeUntilNext] = useState(60);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setTimeUntilNext((prev) => {
        if (prev <= 1) {
          handleRefresh();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleRefresh = async () => {
    setRefreshing(true);
    console.log('Refreshing leaderboard data...');
    
    if (onRefresh) {
      onRefresh();
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
    setTimeUntilNext(60);
  };

  const formatLastUpdated = () => {
    if (!lastUpdated) return "Never";
    
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastUpdated.getTime()) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <Switch
          id="auto-refresh"
          checked={autoRefresh}
          onCheckedChange={setAutoRefresh}
          data-testid="switch-auto-refresh"
        />
        <Label htmlFor="auto-refresh" className="cursor-pointer">
          Auto-refresh
        </Label>
      </div>

      {autoRefresh && (
        <span className="text-sm text-muted-foreground">
          Next update in {timeUntilNext}s
        </span>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={handleRefresh}
        disabled={refreshing}
        data-testid="button-refresh"
      >
        <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
        Refresh
      </Button>

      <span className="text-sm text-muted-foreground ml-auto">
        Last updated: {formatLastUpdated()}
      </span>
    </div>
  );
}
