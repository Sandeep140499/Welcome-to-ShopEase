
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddress, Address } from "@/contexts/AddressContext";
import { toast } from "sonner";

interface AddressFormData {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
}

const AddressList = () => {
  const { addresses, addAddress, updateAddress, removeAddress, selectAddress } = useAddress();
  const navigate = useNavigate();
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentAddress, setCurrentAddress] = useState<AddressFormData>({
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  });
  
  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentAddress.name || !currentAddress.street || !currentAddress.city || 
        !currentAddress.state || !currentAddress.zipCode || !currentAddress.phone) {
      toast.error("Please fill in all address fields.");
      return;
    }
    
    // Add default values for country and isDefault
    addAddress({
      ...currentAddress,
      country: "United States", // Default country
      isDefault: addresses.length === 0 // Make default if first address
    });
    
    setIsAddDialogOpen(false);
    setCurrentAddress({
      name: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      phone: "",
    });
    
    toast.success("Your new address has been added successfully.");
  };
  
  const handleEditAddress = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentAddress.name || !currentAddress.street || 
        !currentAddress.city || !currentAddress.state || !currentAddress.zipCode || 
        !currentAddress.phone) {
      toast.error("Please fill in all address fields.");
      return;
    }
    
    // We need the id to update an address
    const addressId = (currentAddress as any).id;
    if (!addressId) {
      toast.error("Address ID is missing.");
      return;
    }
    
    updateAddress(addressId, {
      name: currentAddress.name,
      street: currentAddress.street,
      city: currentAddress.city,
      state: currentAddress.state,
      zipCode: currentAddress.zipCode,
      phone: currentAddress.phone
    });
    
    setIsEditDialogOpen(false);
    
    toast.success("Your address has been updated successfully.");
  };
  
  const handleSelectAddress = (addressId: string) => {
    selectAddress(addressId);
    navigate("/checkout");
  };
  
  const openEditDialog = (address: Address) => {
    setCurrentAddress({
      ...address,
    });
    setIsEditDialogOpen(true);
  };
  
  const handleRemoveAddress = (addressId: string) => {
    removeAddress(addressId);
    toast.info("Your address has been removed successfully.");
  };
  
  const AddressForm = ({ onSubmit }: { onSubmit: (e: React.FormEvent) => void }) => (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          value={currentAddress.name}
          onChange={(e) => setCurrentAddress({ ...currentAddress, name: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="street">Street Address</Label>
        <Input
          id="street"
          value={currentAddress.street}
          onChange={(e) => setCurrentAddress({ ...currentAddress, street: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={currentAddress.city}
            onChange={(e) => setCurrentAddress({ ...currentAddress, city: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            value={currentAddress.state}
            onChange={(e) => setCurrentAddress({ ...currentAddress, state: e.target.value })}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="zipCode">ZIP Code</Label>
          <Input
            id="zipCode"
            value={currentAddress.zipCode}
            onChange={(e) => setCurrentAddress({ ...currentAddress, zipCode: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={currentAddress.phone}
            onChange={(e) => setCurrentAddress({ ...currentAddress, phone: e.target.value })}
          />
        </div>
      </div>
      <Button type="submit" className="w-full">Save Address</Button>
    </form>
  );
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your Addresses</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add New Address
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Address</DialogTitle>
            </DialogHeader>
            <AddressForm onSubmit={handleAddAddress} />
          </DialogContent>
        </Dialog>
      </div>
      
      {addresses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
          <MapPin className="mb-4 h-12 w-12 text-muted-foreground" />
          <h2 className="mb-2 text-xl font-medium">No addresses yet</h2>
          <p className="mb-4 text-muted-foreground">
            Add your first delivery address to proceed with checkout.
          </p>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add New Address
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {addresses.map((address) => (
            <Card key={address.id} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="mb-4 flex justify-end space-x-2">
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(address)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleRemoveAddress(address.id)}>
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
                  onClick={() => handleSelectAddress(address.id)}
                >
                  Deliver to this Address
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Address</DialogTitle>
          </DialogHeader>
          <AddressForm onSubmit={handleEditAddress} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddressList;
