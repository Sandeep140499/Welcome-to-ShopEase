
import { useState, useEffect } from "react";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);
  
  useEffect(() => {
    let filtered = PRODUCTS;
    
    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        product => 
          product.name.toLowerCase().includes(query) || 
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
    }
    
    setFilteredProducts(filtered);
  }, [selectedCategory, searchQuery]);
  
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative mb-8 w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 p-8 text-white">
        <div className="relative z-10 max-w-xl">
          <h1 className="mb-4 text-4xl font-bold">Welcome to ShopEase</h1>
          <p className="mb-6 text-lg">
            Discover amazing products at unbeatable prices. Shop now and enjoy free shipping on orders over $50!
          </p>
          <Button className="bg-white text-blue-600 hover:bg-white/90">
            Shop Now
          </Button>
        </div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-300/30"></div>
        <div className="absolute -bottom-16 right-20 h-48 w-48 rounded-full bg-blue-300/20"></div>
      </div>
      
      <div className="mb-6">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search products..."
            className="w-full rounded-md border border-input bg-background py-2 pl-10 pr-4 ring-offset-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Tabs defaultValue={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="mb-8 flex h-auto flex-wrap justify-start gap-2">
            {CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="px-4 py-2 data-[state=active]:bg-blue-500 data-[state=active]:text-white"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {CATEGORIES.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              {filteredProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <h3 className="mb-2 text-xl font-semibold">No products found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Home;
