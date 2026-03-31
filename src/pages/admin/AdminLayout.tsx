import React from "react";
import { Link, Outlet, useLocation, Navigate } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/products", icon: Package, label: "Products" },
  { to: "/admin/orders", icon: ShoppingCart, label: "Orders" },
  { to: "/admin/users", icon: Users, label: "Users" },
];

const AdminLayout: React.FC = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !isAdmin) return <Navigate to="/login" />;

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 border-r border-border bg-card p-4 lg:block">
        <Link to="/" className="font-heading text-lg font-bold">
          LUXE<span className="text-accent">.</span>ADMIN
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                (to === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(to))
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/" className="mt-8 flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3 w-3" /> Back to Store
        </Link>
      </aside>

      <main className="flex-1 overflow-auto">
        {/* Mobile header */}
        <div className="flex items-center gap-3 border-b border-border bg-card p-4 lg:hidden">
          <Link to="/" className="font-heading text-lg font-bold">LUXE<span className="text-accent">.</span>ADMIN</Link>
          <div className="flex-1" />
          {navItems.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-md p-2 ${
                (to === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(to))
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              }`}
              title={label}
            >
              <Icon className="h-4 w-4" />
            </Link>
          ))}
        </div>
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
