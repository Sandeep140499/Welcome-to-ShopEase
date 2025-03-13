
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2 } from "lucide-react";
import { Address } from "@/contexts/AddressContext";

interface AddressCardProps {
  address: Address;
  onEdit: (address: Address) => void;
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
}

const AddressCard = ({ address, onEdit, onRemove, onSelect }: AddressCardProps) => {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6">
        <div className="mb-4 flex justify-end space-x-2">
          <Button variant="ghost" size="icon" onClick={() => onEdit(address)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onRemove(address.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="min-h-[150px]">
          <p className="font-medium">{address.name}</p>
          <p className="text-sm">{address.street}</p>
          <p className="text-sm">{address.city}, {address.state} {address.zipCode}</p>
          <p className="text-sm">{address.phone}</p>
        </div>
        <Button 
          className="mt-4 w-full" 
          onClick={() => onSelect(address.id)}
        >
          Deliver to this Address
        </Button>
      </CardContent>
    </Card>
  );
};

export default AddressCard;
