"use client";
import { Text as InputText } from "../Input/Text";
import { Primary as ButtonPrimary } from "../Button/Primary";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login({
  onClose,
  onSuccess,
}: {
  onClose?: () => void;
  onSuccess?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      return;
    }
    onSuccess?.(); // only fires on success
  }

  return (
    <div className="w-full max-w-md">
      {/* Login Card */}
      <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-8 shadow-2xl">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-white/60 text-sm">Sign in to your account to continue</p>
          </div>

          {/* Form */}
          <div className="space-y-5 mb-6">
            <InputText
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            <InputText
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          {/* Forgot Password */}
          <div className="mb-6 text-right">
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <div className="mb-6">
            <button
              onClick={handleLogin}
              className="w-full px-4 py-3 bg-blue-500/90 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
            >
              Log in
            </button>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-white/50 text-sm">
              {"Don't"} have an account?{" "}
              <button className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
