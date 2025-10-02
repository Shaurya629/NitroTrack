import { Badge } from "@/components/ui/badge";
import { Trophy, Medal } from "lucide-react";

interface LeaderboardRowProps {
  rank: number;
  username: string;
  wpm: number;
  races: number;
  accuracy: number;
  lastActive: string;
}

export function LeaderboardRow({ rank, username, wpm, races, accuracy, lastActive }: LeaderboardRowProps) {
  const getRankDisplay = () => {
    if (rank === 1) {
      return (
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-background font-bold">
          <Trophy className="h-5 w-5" />
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 text-background font-bold">
          <Medal className="h-5 w-5" />
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 text-background font-bold">
          <Medal className="h-5 w-5" />
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground font-semibold">
        {rank}
      </div>
    );
  };

  return (
    <div 
      className="flex items-center gap-4 p-4 rounded-md hover-elevate active-elevate-2 transition-all"
      data-testid={`leaderboard-row-${username}`}
    >
      <div className="flex-shrink-0">
        {getRankDisplay()}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-lg truncate" data-testid={`text-username-${username}`}>
          {username}
        </p>
        <p className="text-sm text-muted-foreground">
          Last active: {lastActive}
        </p>
      </div>

      <div className="flex items-center gap-6 flex-wrap">
        <div className="text-center">
          <p className="text-3xl font-bold font-mono text-primary" data-testid={`text-wpm-${username}`}>
            {wpm}
          </p>
          <p className="text-xs text-muted-foreground">WPM</p>
        </div>

        <div className="text-center">
          <p className="text-lg font-semibold font-mono" data-testid={`text-races-${username}`}>
            {races.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">Races</p>
        </div>

        <div className="text-center">
          <Badge variant="secondary" data-testid={`badge-accuracy-${username}`}>
            {accuracy}% ACC
          </Badge>
        </div>
      </div>
    </div>
  );
}
