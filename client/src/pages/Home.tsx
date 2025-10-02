import { useState, useMemo } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StatsCard } from "@/components/StatsCard";
import { LeaderboardRow } from "@/components/LeaderboardRow";
import { AddRacerDialog } from "@/components/AddRacerDialog";
import { RefreshControls } from "@/components/RefreshControls";
import { SortControls, SortField, SortDirection } from "@/components/SortControls";
import { EmptyState } from "@/components/EmptyState";
import { Card } from "@/components/ui/card";
import { Gauge, Trophy, Target } from "lucide-react";

//todo: remove mock functionality
interface Racer {
  username: string;
  wpm: number;
  races: number;
  accuracy: number;
  lastActive: string;
}

//todo: remove mock functionality
const MOCK_RACERS: Racer[] = [
  {
    username: "SpeedDemon",
    wpm: 142,
    races: 5432,
    accuracy: 98.5,
    lastActive: "2 minutes ago",
  },
  {
    username: "TypeMaster",
    wpm: 128,
    races: 3241,
    accuracy: 97.2,
    lastActive: "5 minutes ago",
  },
  {
    username: "KeyboardNinja",
    wpm: 115,
    races: 2156,
    accuracy: 96.8,
    lastActive: "1 hour ago",
  },
  {
    username: "FastFingers",
    wpm: 98,
    races: 1543,
    accuracy: 95.3,
    lastActive: "3 hours ago",
  },
  {
    username: "RacingPro",
    wpm: 87,
    races: 892,
    accuracy: 94.1,
    lastActive: "5 hours ago",
  },
];

export default function Home() {
  //todo: remove mock functionality
  const [racers, setRacers] = useState<Racer[]>(MOCK_RACERS);
  const [activeSort, setActiveSort] = useState<SortField>("wpm");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const handleSort = (field: SortField) => {
    if (activeSort === field) {
      setSortDirection(sortDirection === "desc" ? "asc" : "desc");
    } else {
      setActiveSort(field);
      setSortDirection("desc");
    }
  };

  const sortedRacers = useMemo(() => {
    const sorted = [...racers].sort((a, b) => {
      const aVal = a[activeSort];
      const bVal = b[activeSort];
      
      if (sortDirection === "desc") {
        return bVal > aVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });
    
    return sorted;
  }, [racers, activeSort, sortDirection]);

  const stats = useMemo(() => {
    if (racers.length === 0) {
      return { avgWpm: 0, totalRaces: 0, avgAccuracy: 0 };
    }

    const avgWpm = Math.round(
      racers.reduce((sum, r) => sum + r.wpm, 0) / racers.length
    );
    const totalRaces = racers.reduce((sum, r) => sum + r.races, 0);
    const avgAccuracy = (
      racers.reduce((sum, r) => sum + r.accuracy, 0) / racers.length
    ).toFixed(1);

    return { avgWpm, totalRaces, avgAccuracy };
  }, [racers]);

  const handleRefresh = () => {
    console.log("Refreshing data from Nitro Type API...");
    setLastUpdated(new Date());
  };

  const handleAddRacer = (username: string) => {
    console.log("Adding racer:", username);
    //todo: remove mock functionality - this will fetch from API
    const newRacer: Racer = {
      username,
      wpm: Math.floor(Math.random() * 60) + 60,
      races: Math.floor(Math.random() * 500) + 100,
      accuracy: Math.floor(Math.random() * 10) + 90,
      lastActive: "Just now",
    };
    setRacers([...racers, newRacer]);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <HeroSection teamName="Nitro Type" connectionStatus="connected" />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {racers.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatsCard
                title="Average WPM"
                value={stats.avgWpm}
                subtitle="wpm"
                icon={Gauge}
                trend={{ value: "12% from last week", isPositive: true }}
              />
              <StatsCard
                title="Total Races"
                value={stats.totalRaces.toLocaleString()}
                icon={Trophy}
                trend={{ value: "156 this week", isPositive: true }}
              />
              <StatsCard
                title="Team Accuracy"
                value={stats.avgAccuracy}
                subtitle="%"
                icon={Target}
              />
            </div>

            <Card className="p-6">
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <h2 className="text-2xl font-bold font-display">Team Rankings</h2>
                <AddRacerDialog onAdd={handleAddRacer} />
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <SortControls
                    activeSort={activeSort}
                    direction={sortDirection}
                    onSort={handleSort}
                  />
                  <RefreshControls
                    onRefresh={handleRefresh}
                    lastUpdated={lastUpdated}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {sortedRacers.map((racer, index) => (
                  <LeaderboardRow
                    key={racer.username}
                    rank={index + 1}
                    username={racer.username}
                    wpm={racer.wpm}
                    races={racer.races}
                    accuracy={racer.accuracy}
                    lastActive={racer.lastActive}
                  />
                ))}
              </div>
            </Card>
          </>
        ) : (
          <Card>
            <EmptyState onAdd={handleAddRacer} />
          </Card>
        )}
      </div>
    </div>
  );
}
