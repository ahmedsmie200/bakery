"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal() {
  const { isAuthModalOpen, setAuthModalOpen, login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      login(email, "Valued Customer");
    } else {
      login(email, name);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          onClick={() => setAuthModalOpen(false)}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-warm-50 rounded-[40px] shadow-2xl p-8 md:p-12 overflow-hidden"
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
          
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-primary/5 transition-colors"
          >
            <X size={24} className="text-primary" />
          </button>

          <div className="relative">
            <h2 className="text-4xl font-display font-bold text-primary mb-2">
              {isLogin ? "Welcome Back" : "Join the Family"}
            </h2>
            <p className="text-primary/60 mb-8">
              {isLogin ? "Delicious moments are waiting for you." : "Start your journey with artisan perfection."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40" size={20} />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white border border-primary/10 focus:border-accent outline-none transition-all"
                  />
                </div>
              )}
              
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40" size={20} />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white border border-primary/10 focus:border-accent outline-none transition-all"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40" size={20} />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white border border-primary/10 focus:border-accent outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-light transition-all shadow-xl flex items-center justify-center group"
              >
                {isLogin ? "Sign In" : "Create Account"}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </form>

            <div className="mt-8 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary/60 hover:text-accent transition-colors text-sm font-medium"
              >
                {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
