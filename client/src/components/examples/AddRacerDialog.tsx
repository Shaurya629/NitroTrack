import { AddRacerDialog } from '../AddRacerDialog';

export default function AddRacerDialogExample() {
  return (
    <div className="p-6">
      <AddRacerDialog onAdd={(username) => console.log('Added:', username)} />
    </div>
  );
}
