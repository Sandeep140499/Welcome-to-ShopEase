
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAddress } from "@/contexts/AddressContext";
import { toast } from "sonner";
import AddressForm, { AddressFormData } from "@/components/address/AddressForm";
import AddressCard from "@/components/address/AddressCard";
import EmptyAddressState from "@/components/address/EmptyAddressState";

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
  
  const openEditDialog = (address: any) => {
    setCurrentAddress({
      ...address,
    });
    setIsEditDialogOpen(true);
  };
  
  const handleRemoveAddress = (addressId: string) => {
    removeAddress(addressId);
    toast.info("Your address has been removed successfully.");
  };
  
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
            <AddressForm 
              initialData={currentAddress} 
              onSubmit={handleAddAddress} 
            />
          </DialogContent>
        </Dialog>
      </div>
      
      {addresses.length === 0 ? (
        <EmptyAddressState onAddClick={() => setIsAddDialogOpen(true)} />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={openEditDialog}
              onRemove={handleRemoveAddress}
              onSelect={handleSelectAddress}
            />
          ))}
        </div>
      )}
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Address</DialogTitle>
          </DialogHeader>
          <AddressForm 
            initialData={currentAddress} 
            onSubmit={handleEditAddress} 
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddressList;
