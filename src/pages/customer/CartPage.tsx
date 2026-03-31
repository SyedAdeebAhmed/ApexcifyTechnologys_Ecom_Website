import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container flex flex-col items-center justify-center py-32">
          <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
          <h1 className="mt-4 font-heading text-2xl font-bold">Your cart is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">Discover our products and add them to your cart.</p>
          <Link to="/products"><Button className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">Shop Now</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-8">
        <h1 className="font-heading text-3xl font-bold">Shopping Cart</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} className="h-24 w-24 rounded-md object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <Link to={`/product/${product.id}`} className="font-medium hover:text-accent">{product.name}</Link>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    <button onClick={() => { removeFromCart(product.id); toast.info("Removed from cart"); }}>
                      <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-md border border-input">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{quantity}</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <span className="font-heading font-semibold">${(product.price * quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-heading text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span>{totalPrice > 100 ? "Free" : "$9.99"}</span></div>
              <div className="border-t border-border pt-2 flex justify-between font-heading font-semibold">
                <span>Total</span>
                <span>${(totalPrice > 100 ? totalPrice : totalPrice + 9.99).toFixed(2)}</span>
              </div>
            </div>
            <Button className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" onClick={() => { clearCart(); toast.success("Order placed successfully!"); }}>
              Checkout
            </Button>
            <Link to="/products">
              <Button variant="ghost" className="mt-2 w-full" size="sm">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;
