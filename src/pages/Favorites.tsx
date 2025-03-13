
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCart } from "@/contexts/CartContext";
import ProductCard from "@/components/ProductCard";

const Favorites = () => {
  const { favorites, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();
  
  const handleAddToCart = (productId: string) => {
    const product = favorites.find(item => item.id === productId);
    if (product) {
      addToCart(product, 1);
    }
  };
  
  if (favorites.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-6 rounded-full bg-red-100 p-6">
          <Heart className="h-12 w-12 text-red-500" />
        </div>
        <h1 className="mb-2 text-2xl font-bold">Your favorites list is empty</h1>
        <p className="mb-8 text-muted-foreground">
          Save items you love to your favorites list.
        </p>
        <Button asChild>
          <Link to="/">Browse Products</Link>
        </Button>
      </div>
    );
  }
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold">Your Favorites</h1>
      
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {favorites.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
