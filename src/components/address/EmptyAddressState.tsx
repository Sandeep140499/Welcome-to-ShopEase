
import { Button } from "@/components/ui/button";
import { MapPin, Plus } from "lucide-react";

interface EmptyAddressStateProps {
  onAddClick: () => void;
}

const EmptyAddressState = ({ onAddClick }: EmptyAddressStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
      <MapPin className="mb-4 h-12 w-12 text-muted-foreground" />
      <h2 className="mb-2 text-xl font-medium">No addresses yet</h2>
      <p className="mb-4 text-muted-foreground">
        Add your first delivery address to proceed with checkout.
      </p>
      <Button onClick={onAddClick}>
        <Plus className="mr-2 h-4 w-4" /> Add New Address
      </Button>
    </div>
  );
};

export default EmptyAddressState;
