import React, { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products as initialProducts } from "@/data/products";
import type { Product } from "@/data/products";
import { toast } from "sonner";

const AdminProducts: React.FC = () => {
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({ name: "", price: "", category: "", description: "", image: "" });

  const openNew = () => {
    setFormData({ name: "", price: "", category: "", description: "", image: "" });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setFormData({ name: p.name, price: p.price.toString(), category: p.category, description: p.description, image: p.image });
    setEditing(p);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) { toast.error("Name and price required"); return; }
    if (editing) {
      setProductList(prev => prev.map(p => p.id === editing.id ? { ...p, name: formData.name, price: +formData.price, category: formData.category, description: formData.description, image: formData.image || p.image } : p));
      toast.success("Product updated");
    } else {
      const newProduct: Product = {
        id: `new-${Date.now()}`,
        name: formData.name,
        price: +formData.price,
        description: formData.description,
        category: formData.category || "Electronics",
        image: formData.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
        images: [formData.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"],
        rating: 0,
        reviewCount: 0,
        inStock: true,
        featured: false,
        tags: [],
      };
      setProductList(prev => [newProduct, ...prev]);
      toast.success("Product added");
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setProductList(prev => prev.filter(p => p.id !== id));
    toast.success("Product deleted");
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Products</h1>
          <p className="text-sm text-muted-foreground">{productList.length} products</p>
        </div>
        <Button onClick={openNew} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"><Plus className="h-4 w-4" /> Add Product</Button>
      </div>

      {showForm && (
        <div className="mt-6 rounded-lg border border-border bg-card p-6">
          <h2 className="font-heading text-lg font-semibold">{editing ? "Edit Product" : "New Product"}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input placeholder="Product Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <input placeholder="Price" type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <input placeholder="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <input placeholder="Image URL" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent sm:col-span-2" rows={3} />
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">Save</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Product</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Category</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Price</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Rating</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {productList.map(p => (
              <tr key={p.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="h-8 w-8 rounded object-cover" />
                    <span className="font-medium line-clamp-1">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                <td className="px-4 py-3 font-heading font-semibold">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.rating}</td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}><Pencil className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(p.id)}><Trash2 className="h-3 w-3" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
