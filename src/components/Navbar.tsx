import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, User, Menu, X, Search, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="font-heading text-xl font-bold tracking-tight">
          DIGITAL<span className="text-accent">.</span>ECOM
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Home</Link>
          <Link to="/products" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Shop</Link>
          <Link to="/products?category=Electronics" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Electronics</Link>
          <Link to="/products?category=Clothing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Clothing</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/products">
            <Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
          </Link>
          <Link to="/wishlist" className="relative">
            <Button variant="ghost" size="icon">
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {wishlistItems.length}
                </span>
              )}
            </Button>
          </Link>
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
          {isAuthenticated ? (
            <div className="hidden items-center gap-1 md:flex">
              {isAdmin && (
                <Link to="/admin">
                  <Button variant="ghost" size="icon"><LayoutDashboard className="h-5 w-5" /></Button>
                </Link>
              )}
              <Link to="/profile">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="text-xs">{user?.name?.split(" ")[0]}</span>
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={logout}><LogOut className="h-4 w-4" /></Button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:block">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-slide-in border-t border-border bg-background p-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Home</Link>
            <Link to="/products" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Shop</Link>
            <Link to="/products?category=Electronics" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Electronics</Link>
            <Link to="/products?category=Clothing" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Clothing</Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Profile</Link>
                <Link to="/orders" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Orders</Link>
                {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-sm font-medium">Admin Dashboard</Link>}
                <button onClick={() => { logout(); setMobileOpen(false); }} className="text-left text-sm font-medium text-destructive">Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-accent">Sign In</Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
