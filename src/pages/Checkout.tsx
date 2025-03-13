
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useAddress } from "@/contexts/AddressContext";

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const { addresses, selectedAddressId } = useAddress();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("credit");
  
  const selectedAddress = addresses.find(address => address.id === selectedAddressId);
  
  const handleCheckout = () => {
    if (!selectedAddressId) {
      toast({
        title: "No delivery address selected",
        description: "Please select a delivery address before proceeding.",
        variant: "destructive",
      });
      return;
    }
    
    // Process payment (in a real app this would call an API)
    toast({
      title: "Processing payment...",
      description: "Please wait while we process your payment.",
    });
    
    // Simulate payment processing
    setTimeout(() => {
      clearCart();
      navigate("/order-success");
    }, 1500);
  };
  
  if (cart.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
        <p className="mb-8 text-muted-foreground">
          Add items to your cart before proceeding to checkout.
        </p>
        <Button onClick={() => navigate("/")}>Browse Products</Button>
      </div>
    );
  }
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Address</CardTitle>
              <CardDescription>Select where you want your items delivered</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedAddress ? (
                <div className="rounded border p-4">
                  <p className="font-medium">{selectedAddress.name}</p>
                  <p>{selectedAddress.street}</p>
                  <p>{selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}</p>
                  <p>{selectedAddress.phone}</p>
                </div>
              ) : (
                <p className="text-muted-foreground">No address selected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" onClick={() => navigate("/address")}>
                {addresses.length > 0 ? "Change Address" : "Add Address"}
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Select your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="credit"
                    name="paymentMethod"
                    value="credit"
                    checked={paymentMethod === "credit"}
                    onChange={() => setPaymentMethod("credit")}
                    className="h-4 w-4 border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <label htmlFor="credit" className="text-sm font-medium">Credit Card</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="paypal"
                    name="paymentMethod"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                    className="h-4 w-4 border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <label htmlFor="paypal" className="text-sm font-medium">PayPal</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="cod"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="h-4 w-4 border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <label htmlFor="cod" className="text-sm font-medium">Cash on Delivery</label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p>${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              
              <Separator />
              
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p>${total.toFixed(2)}</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping</p>
                <p>$0.00</p>
              </div>
              <div className="flex justify-between">
                <p>Tax</p>
                <p>${(total * 0.1).toFixed(2)}</p>
              </div>
              
              <Separator />
              
              <div className="flex justify-between font-medium">
                <p>Total</p>
                <p>${(total + (total * 0.1)).toFixed(2)}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleCheckout} className="w-full">
                Place Order
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
