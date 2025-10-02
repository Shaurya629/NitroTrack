import { StatsCard } from '../StatsCard';
import { Gauge, Trophy, Target } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <StatsCard
        title="Average WPM"
        value={87}
        subtitle="wpm"
        icon={Gauge}
        trend={{ value: "12% from last week", isPositive: true }}
      />
      <StatsCard
        title="Total Races"
        value="1,234"
        icon={Trophy}
        trend={{ value: "156 this week", isPositive: true }}
      />
      <StatsCard
        title="Team Accuracy"
        value="96.8"
        subtitle="%"
        icon={Target}
      />
    </div>
  );
}
