import React from "react";
import { DollarSign, Package, ShoppingCart, Users, TrendingUp } from "lucide-react";
import { sampleOrders, products } from "@/data/products";

const stats = [
  { label: "Total Revenue", value: "$12,456", icon: DollarSign, change: "+12.5%" },
  { label: "Orders", value: sampleOrders.length.toString(), icon: ShoppingCart, change: "+8.2%" },
  { label: "Products", value: products.length.toString(), icon: Package, change: "+3" },
  { label: "Customers", value: "1,234", icon: Users, change: "+15.3%" },
];

const AdminDashboard: React.FC = () => (
  <div>
    <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
    <p className="text-sm text-muted-foreground">Overview of your store performance.</p>

    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, change }) => (
        <div key={label} className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{label}</span>
            <Icon className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="mt-2 font-heading text-2xl font-bold">{value}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-success">
            <TrendingUp className="h-3 w-3" /> {change}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      {/* Recent Orders */}
      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-semibold">Recent Orders</h2>
        <div className="mt-4 space-y-3">
          {sampleOrders.slice(0, 5).map(order => (
            <div key={order.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
              <div>
                <p className="text-sm font-medium">{order.customer}</p>
                <p className="text-xs text-muted-foreground">{order.id} · {order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">${order.total.toFixed(2)}</p>
                <span className="text-xs capitalize text-muted-foreground">{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products */}
      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-semibold">Top Products</h2>
        <div className="mt-4 space-y-3">
          {products.filter(p => p.featured).slice(0, 5).map(product => (
            <div key={product.id} className="flex items-center gap-3 border-b border-border pb-3 last:border-0">
              <img src={product.image} alt={product.name} className="h-10 w-10 rounded-md object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-1">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.category}</p>
              </div>
              <span className="font-heading text-sm font-semibold">${product.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
