import { EmptyState } from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="p-6">
      <EmptyState onAdd={(username) => console.log('Added:', username)} />
    </div>
  );
}
