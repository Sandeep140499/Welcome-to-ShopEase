
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const cartTotal = getCartTotal();
  const shippingCost = cartTotal > 50 ? 0 : 4.99;
  const totalAmount = cartTotal + shippingCost;
  
  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate("/checkout");
    } else {
      // Redirect to login with redirect back to checkout
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
    }
  };
  
  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-6 rounded-full bg-blue-100 p-6">
          <ShoppingCart className="h-12 w-12 text-blue-500" />
        </div>
        <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
        <p className="mb-8 text-muted-foreground">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button asChild>
          <Link to="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold">Shopping Cart</h1>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="col-span-2">
          <div className="rounded-lg border">
            <div className="p-6">
              <h2 className="mb-4 text-lg font-semibold">Items in Cart ({items.length})</h2>
              
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex flex-col sm:flex-row">
                    <div className="mr-4 h-24 w-24 shrink-0 overflow-hidden rounded-md border">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex flex-col sm:flex-row sm:justify-between">
                        <div>
                          <Link 
                            to={`/product/${item.product.id}`}
                            className="font-medium hover:text-blue-500"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-sm text-muted-foreground">
                            ${item.product.price.toFixed(2)}
                          </p>
                        </div>
                        
                        <div className="mt-2 flex items-center sm:mt-0">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 rounded-l-md"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="flex h-8 min-w-[2rem] items-center justify-center border-y border-input bg-background px-2 text-xs">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 rounded-r-md"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="mt-2 flex items-center justify-between">
                        <p className="font-medium">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="mr-1 h-4 w-4" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-span-1">
          <div className="rounded-lg border">
            <div className="p-6">
              <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                
                <Button 
                  className="mt-4 w-full" 
                  size="lg"
                  onClick={handleCheckout}
                >
                  Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  {cartTotal < 50 ? (
                    <p>
                      Add ${(50 - cartTotal).toFixed(2)} more for free shipping
                    </p>
                  ) : (
                    <p>You've qualified for free shipping!</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            className="mt-4 w-full"
            asChild
          >
            <Link to="/">
              Continue Shopping
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
