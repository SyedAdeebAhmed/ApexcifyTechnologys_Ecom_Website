import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => (
  <footer className="border-t border-border bg-card py-12">
    <div className="container grid gap-8 md:grid-cols-4">
      <div>
        <h3 className="font-heading text-lg font-bold">DIGITAL<span className="text-accent">.</span>ECOM</h3>
        <p className="mt-2 text-sm text-muted-foreground">Curated products for the modern lifestyle. Quality, design, sustainability.</p>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">Shop</h4>
        <nav className="mt-3 flex flex-col gap-2">
          <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground">All Products</Link>
          <Link to="/products?category=Electronics" className="text-sm text-muted-foreground hover:text-foreground">Electronics</Link>
          <Link to="/products?category=Clothing" className="text-sm text-muted-foreground hover:text-foreground">Clothing</Link>
          <Link to="/products?category=Accessories" className="text-sm text-muted-foreground hover:text-foreground">Accessories</Link>
        </nav>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">Company</h4>
        <nav className="mt-3 flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">About Us</span>
          <span className="text-sm text-muted-foreground">Sustainability</span>
          <span className="text-sm text-muted-foreground">Careers</span>
          <span className="text-sm text-muted-foreground">Press</span>
        </nav>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">Support</h4>
        <nav className="mt-3 flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">Contact Us</span>
          <span className="text-sm text-muted-foreground">Shipping & Returns</span>
          <span className="text-sm text-muted-foreground">FAQ</span>
          <span className="text-sm text-muted-foreground">Size Guide</span>
        </nav>
      </div>
    </div>
    <div className="container mt-8 border-t border-border pt-8 text-center text-xs text-muted-foreground">
      © 2024 DIGITAL.ECOM. All rights reserved.
    </div>
  </footer>
);

export default Footer;
