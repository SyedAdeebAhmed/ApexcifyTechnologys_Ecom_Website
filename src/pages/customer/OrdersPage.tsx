import React from "react";
import { Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { sampleOrders } from "@/data/products";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<string, string> = {
  pending: "bg-warning/10 text-warning border-warning/20",
  processing: "bg-accent/10 text-accent border-accent/20",
  shipped: "bg-primary/10 text-primary border-primary/20",
  delivered: "bg-success/10 text-success border-success/20",
};

const OrdersPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container max-w-2xl py-8">
        <h1 className="font-heading text-3xl font-bold">Order History</h1>
        <div className="mt-8 space-y-4">
          {sampleOrders.slice(0, 4).map(order => (
            <div key={order.id} className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                  <Package className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.date} · {order.items} items</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-heading font-semibold">${order.total.toFixed(2)}</p>
                <span className={`inline-block mt-1 rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrdersPage;
