import React from "react";
import { Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const WishlistPage: React.FC = () => {
  const { items } = useWishlist();

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-8">
        <h1 className="font-heading text-3xl font-bold">Wishlist</h1>
        {items.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32">
            <Heart className="h-16 w-16 text-muted-foreground/30" />
            <h2 className="mt-4 font-heading text-xl font-bold">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">Save items you love for later.</p>
            <Link to="/products"><Button className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">Browse Products</Button></Link>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default WishlistPage;
