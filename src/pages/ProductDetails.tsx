
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Heart, 
  Minus, 
  Plus, 
  ShoppingCart, 
  Share2, 
  ArrowLeft,
  Check 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useFavorites } from "@/contexts/FavoritesContext";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  
  const [quantity, setQuantity] = useState(1);
  
  const product = PRODUCTS.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="container flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="mb-6 text-2xl font-bold">Product Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate('/')}>
          Return to Home
        </Button>
      </div>
    );
  }
  
  const isProductFavorite = isFavorite(product.id);
  
  const similarProducts = PRODUCTS.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4);
  
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  
  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  const toggleFavorite = () => {
    if (isProductFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <Button 
        variant="ghost" 
        className="mb-6 flex items-center"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>
      
      <div className="mb-16 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg border">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover" 
          />
        </div>
        
        <div>
          <h1 className="mb-2 text-3xl font-bold">{product.name}</h1>
          
          <div className="mb-4 flex items-center">
            <div className="flex mr-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    i < Math.round(product.rating) ? "text-yellow-400" : "text-gray-300"
                  )}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating.toFixed(1)} ({Math.floor(product.rating * 10)} reviews)
            </span>
          </div>
          
          <p className="mb-6 text-3xl font-bold text-blue-500">
            ${product.price.toFixed(2)}
          </p>
          
          <p className="mb-6 text-muted-foreground">{product.description}</p>
          
          <div className="mb-6 flex items-center">
            <span className="mr-2 font-semibold">Availability:</span>
            {product.inStock ? (
              <span className="flex items-center text-green-600">
                <Check className="mr-1 h-4 w-4" />
                In Stock
              </span>
            ) : (
              <span className="text-red-500">Out of Stock</span>
            )}
          </div>
          
          {product.inStock && (
            <div className="mb-6">
              <div className="mb-2 font-semibold">Quantity:</div>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="mx-4 w-8 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={increaseQuantity}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="flex-1"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className={cn(
                "flex items-center",
                isProductFavorite && "text-red-500 border-red-500"
              )}
              onClick={toggleFavorite}
            >
              <Heart className={cn("h-5 w-5", isProductFavorite && "fill-current")} />
              <span className="ml-2">{isProductFavorite ? "Saved" : "Save"}</span>
            </Button>
            
            <Button
              size="icon"
              variant="outline"
              className="h-12 w-12"
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {similarProducts.length > 0 && (
        <div>
          <h2 className="mb-6 text-2xl font-bold">Similar Products</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {similarProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
