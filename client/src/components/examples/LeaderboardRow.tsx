import { LeaderboardRow } from '../LeaderboardRow';

export default function LeaderboardRowExample() {
  return (
    <div className="space-y-4 p-6">
      <LeaderboardRow
        rank={1}
        username="SpeedDemon"
        wpm={142}
        races={5432}
        accuracy={98.5}
        lastActive="2 minutes ago"
      />
      <LeaderboardRow
        rank={2}
        username="TypeMaster"
        wpm={128}
        races={3241}
        accuracy={97.2}
        lastActive="5 minutes ago"
      />
      <LeaderboardRow
        rank={3}
        username="KeyboardNinja"
        wpm={115}
        races={2156}
        accuracy={96.8}
        lastActive="1 hour ago"
      />
      <LeaderboardRow
        rank={4}
        username="FastFingers"
        wpm={98}
        races={1543}
        accuracy={95.3}
        lastActive="3 hours ago"
      />
    </div>
  );
}
