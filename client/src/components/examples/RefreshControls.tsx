import { RefreshControls } from '../RefreshControls';

export default function RefreshControlsExample() {
  return (
    <div className="p-6">
      <RefreshControls 
        onRefresh={() => console.log('Refreshing...')}
        lastUpdated={new Date(Date.now() - 120000)}
      />
    </div>
  );
}
