
import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from "sonner";

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  phone: string;
}

interface AddressContextType {
  addresses: Address[];
  selectedAddress: Address | null;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  selectAddress: (id: string) => void;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  
  useEffect(() => {
    // Load addresses from localStorage
    const savedAddresses = localStorage.getItem('addresses');
    if (savedAddresses) {
      const parsedAddresses = JSON.parse(savedAddresses);
      setAddresses(parsedAddresses);
      
      // Set selected address to default if available
      const defaultAddress = parsedAddresses.find((addr: Address) => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddress(defaultAddress);
      }
    }
  }, []);
  
  // Save addresses to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('addresses', JSON.stringify(addresses));
  }, [addresses]);

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: Math.random().toString(36).substr(2, 9)
    };
    
    setAddresses(prev => {
      // If this is the first address, make it default
      if (prev.length === 0) {
        newAddress.isDefault = true;
        setSelectedAddress(newAddress);
      }
      
      // If setting as default, update other addresses
      if (newAddress.isDefault) {
        return [
          ...prev.map(addr => ({ ...addr, isDefault: false })),
          newAddress
        ];
      }
      
      return [...prev, newAddress];
    });
    
    toast.success("New address added");
  };

  const updateAddress = (id: string, updatedFields: Partial<Address>) => {
    setAddresses(prev => {
      const newAddresses = prev.map(addr => {
        if (addr.id === id) {
          const updated = { ...addr, ...updatedFields };
          
          // If this address is being updated and is selected, update the selection
          if (selectedAddress?.id === id) {
            setSelectedAddress(updated);
          }
          
          return updated;
        }
        
        // If we're setting this address as default, make sure others are not default
        if (updatedFields.isDefault && addr.id !== id) {
          return { ...addr, isDefault: false };
        }
        
        return addr;
      });
      
      return newAddresses;
    });
    
    toast.success("Address updated");
  };

  const removeAddress = (id: string) => {
    setAddresses(prev => {
      const filteredAddresses = prev.filter(addr => addr.id !== id);
      
      // If removing the selected address, clear the selection or select the default
      if (selectedAddress?.id === id) {
        const defaultAddress = filteredAddresses.find(addr => addr.isDefault);
        setSelectedAddress(defaultAddress || null);
      }
      
      // If removing the default address and we have other addresses, make another one default
      const wasDefault = prev.find(addr => addr.id === id)?.isDefault;
      if (wasDefault && filteredAddresses.length > 0) {
        filteredAddresses[0].isDefault = true;
      }
      
      return filteredAddresses;
    });
    
    toast.info("Address removed");
  };

  const setDefaultAddress = (id: string) => {
    setAddresses(prev => 
      prev.map(addr => ({
        ...addr,
        isDefault: addr.id === id
      }))
    );
    
    // Update selected address to match the new default
    const newDefault = addresses.find(addr => addr.id === id);
    if (newDefault) {
      setSelectedAddress(newDefault);
      toast.success(`${newDefault.name} set as default address`);
    }
  };

  const selectAddress = (id: string) => {
    const address = addresses.find(addr => addr.id === id);
    if (address) {
      setSelectedAddress(address);
      toast.success(`Selected ${address.name} for delivery`);
    }
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddress,
        addAddress,
        updateAddress,
        removeAddress,
        setDefaultAddress,
        selectAddress
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (context === undefined) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};
