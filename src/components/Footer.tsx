
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <span className="text-xl font-bold text-blue-500">ShopEase</span>
            <p className="mt-4 text-sm text-muted-foreground">
              Your one-stop shop for all your needs. Quality products, exceptional service, and fast delivery.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground">All Products</Link>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground">New Arrivals</Link>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground">Featured</Link>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground">Sale</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Account</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/login" className="text-muted-foreground hover:text-foreground">Login</Link>
              </li>
              <li>
                <Link to="/signup" className="text-muted-foreground hover:text-foreground">Sign Up</Link>
              </li>
              <li>
                <Link to="/cart" className="text-muted-foreground hover:text-foreground">Cart</Link>
              </li>
              <li>
                <Link to="/favorites" className="text-muted-foreground hover:text-foreground">Favorites</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Support</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground">Contact Us</a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground">FAQ</a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground">Shipping</a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground">Returns & Exchanges</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
