import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const LoginPage: React.FC = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = isSignup ? await signup(name, email, password) : await login(email, password);
    if (success) {
      toast.success(isSignup ? "Account created!" : "Welcome back!");
      navigate("/");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-8 block text-center font-heading text-2xl font-bold">
          DIGITAL<span className="text-accent">.</span>ECOM
        </Link>
        <div className="rounded-lg border border-border bg-card p-6">
          <h1 className="font-heading text-xl font-bold">{isSignup ? "Create Account" : "Sign In"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isSignup ? "Join us for a premium shopping experience." : "Welcome back to DIGITAL.ECOM"}
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            )}
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" type="submit">{isSignup ? "Create Account" : "Sign In"}</Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={() => setIsSignup(!isSignup)} className="font-medium text-accent hover:underline">
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Demo: use <span className="font-medium">admin@store.com</span> for admin access
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
