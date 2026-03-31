import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const featuredProducts = products.filter(p => p.featured);

const HomePage: React.FC = () => (
  <div className="min-h-screen">
    <Navbar />

    {/* Hero */}
    <section className="relative overflow-hidden bg-primary py-20 md:py-32">
      <div className="container relative z-10">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/60">New Collection 2024</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
            Curated for the Modern Lifestyle
          </h1>
          <p className="mt-4 text-base text-primary-foreground/70 md:text-lg">
            Discover premium products that blend design, quality, and sustainability.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/products">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/products?category=Clothing">
              <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                Explore Clothing
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 70% 50%, hsl(var(--accent)) 0%, transparent 50%)"
      }} />
    </section>

    {/* Trust Badges */}
    <section className="border-b border-border py-6">
      <div className="container flex flex-wrap justify-center gap-8 md:gap-16">
        {[
          { icon: Truck, text: "Free Shipping Over $100" },
          { icon: Shield, text: "Secure Payments" },
          { icon: RotateCcw, text: "30-Day Returns" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon className="h-4 w-4" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Categories */}
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-2xl font-bold">Shop by Category</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map(cat => (
            <Link key={cat} to={`/products?category=${cat}`} className="group rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-accent hover:shadow-md">
              <h3 className="font-heading text-sm font-semibold group-hover:text-accent">{cat}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Featured Products */}
    <section className="bg-secondary/30 py-16">
      <div className="container">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-sm font-medium text-accent hover:underline">View All</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
          {featuredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16">
      <div className="container">
        <div className="rounded-2xl bg-primary p-10 text-center md:p-16">
          <h2 className="font-heading text-2xl font-bold text-primary-foreground md:text-3xl">Join the DIGITAL's Community</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-primary-foreground/70">Get early access to new arrivals, exclusive offers, and styling tips.</p>
          <div className="mx-auto mt-6 flex max-w-sm gap-2">
            <input type="email" placeholder="Enter your email" className="flex-1 rounded-md border-0 bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent" />
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Subscribe</Button>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default HomePage;
