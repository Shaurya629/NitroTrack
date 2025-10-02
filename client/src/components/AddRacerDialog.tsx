import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AddRacerDialogProps {
  onAdd?: (username: string) => void;
}

export function AddRacerDialog({ onAdd }: AddRacerDialogProps) {
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      toast({
        title: "Username required",
        description: "Please enter a Nitro Type username",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    console.log('Adding racer:', username);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (onAdd) {
      onAdd(username);
    }
    
    toast({
      title: "Racer added!",
      description: `${username} has been added to your team leaderboard.`,
    });
    
    setUsername("");
    setLoading(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="default" data-testid="button-add-racer">
          <UserPlus className="h-4 w-4 mr-2" />
          Add Racer
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Team Member</DialogTitle>
          <DialogDescription>
            Enter the Nitro Type username of your team member to track their stats.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="username">Nitro Type Username</Label>
            <Input
              id="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              data-testid="input-username"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              data-testid="button-submit"
            >
              {loading ? "Adding..." : "Add Racer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
