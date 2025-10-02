import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";

interface HeroSectionProps {
  teamName?: string;
  connectionStatus?: "connected" | "disconnected";
}

export function HeroSection({ teamName = "Your Team", connectionStatus = "connected" }: HeroSectionProps) {
  return (
    <div className="relative bg-gradient-to-br from-primary/20 via-accent/10 to-background border-b">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(355,85,55,0.1),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(190,95,45,0.08),transparent_50%)]" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-3" data-testid="text-team-name">
              {teamName} <span className="text-primary">Leaderboard</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Track your team's racing performance and compete for the top spot
            </p>
          </div>

          <Badge 
            variant={connectionStatus === "connected" ? "default" : "secondary"}
            className="flex items-center gap-2"
            data-testid="badge-connection-status"
          >
            <div className={`w-2 h-2 rounded-full ${connectionStatus === "connected" ? 'bg-chart-3 animate-pulse' : 'bg-muted-foreground'}`} />
            {connectionStatus === "connected" ? "Live" : "Offline"}
          </Badge>
        </div>
      </div>
    </div>
  );
}
