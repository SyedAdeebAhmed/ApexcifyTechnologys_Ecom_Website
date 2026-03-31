import React, { useState } from "react";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Navigate, Link } from "react-router-dom";

const ProfilePage: React.FC = () => {
  const { user, isAuthenticated, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");

  if (!isAuthenticated) return <Navigate to="/login" />;

  const handleSave = () => {
    updateProfile({ name, address, phone });
    toast.success("Profile updated");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container max-w-lg py-8">
        <h1 className="font-heading text-3xl font-bold">My Profile</h1>
        <div className="mt-8 rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-heading font-semibold">{user?.name}</p>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <div>
              <label className="text-sm font-medium">Address</label>
              <input value={address} onChange={e => setAddress(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <div>
              <label className="text-sm font-medium">Phone</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
          </div>
        </div>
        <Link to="/orders" className="mt-4 block text-sm text-accent hover:underline">View Order History →</Link>
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
