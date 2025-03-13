
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const OrderSuccess = () => {
  const [orderNumber, setOrderNumber] = useState("");
  
  useEffect(() => {
    // Generate a random order number
    const generateOrderNumber = () => {
      const prefix = "ORD";
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      return `${prefix}${randomNum}`;
    };
    
    setOrderNumber(generateOrderNumber());
  }, []);
  
  return (
    <div className="container flex flex-col items-center px-4 py-16 text-center">
      <div className="mb-6 rounded-full bg-green-100 p-6">
        <CheckCircle className="h-16 w-16 text-green-500" />
      </div>
      
      <h1 className="mb-2 text-3xl font-bold">Order Successful!</h1>
      <p className="mb-8 max-w-md text-muted-foreground">
        Thank you for your purchase. Your order has been processed successfully.
      </p>
      
      <Card className="mb-8 w-full max-w-md">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="font-medium">Order Number:</span>
              <span>{orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Date:</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Estimated Delivery:</span>
              <span>{new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="mb-8 flex w-full max-w-md justify-center">
        <div className="relative flex w-full items-center justify-between">
          <div className="z-10 flex flex-col items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
              <CheckCircle className="h-5 w-5" />
            </div>
            <span className="mt-2 text-xs font-medium">Confirmed</span>
          </div>
          <div className="z-10 flex flex-col items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
              <Package className="h-5 w-5 text-gray-500" />
            </div>
            <span className="mt-2 text-xs font-medium text-gray-500">Shipped</span>
          </div>
          <div className="z-10 flex flex-col items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
              <Package className="h-5 w-5 text-gray-500" />
            </div>
            <span className="mt-2 text-xs font-medium text-gray-500">Delivered</span>
          </div>
          
          <div className="absolute left-0 top-5 h-1 w-full bg-gray-200">
            <div className="h-full w-1/4 bg-blue-500"></div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
        <Button asChild>
          <Link to="/">
            Continue Shopping
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">
            View Order History <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default OrderSuccess;
