import { useState } from 'react';
import { SortControls, SortField, SortDirection } from '../SortControls';

export default function SortControlsExample() {
  const [activeSort, setActiveSort] = useState<SortField>('wpm');
  const [direction, setDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (activeSort === field) {
      setDirection(direction === 'desc' ? 'asc' : 'desc');
    } else {
      setActiveSort(field);
      setDirection('desc');
    }
  };

  return (
    <div className="p-6">
      <SortControls 
        activeSort={activeSort}
        direction={direction}
        onSort={handleSort}
      />
    </div>
  );
}
