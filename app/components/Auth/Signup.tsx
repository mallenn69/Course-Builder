"use client";
import { Text as InputText } from "../Input/Text";
import { Primary as ButtonPrimary } from "../Button/Primary";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Signup({
  onClose,
  onSuccess,
}: {
  onClose?: () => void;
  onSuccess?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");

  async function handleSignup() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });
    console.log("signup result", error);
    if (error) {
      setError(error.message);
      return;
    }
    onSuccess?.();
  }

  return (
    <div className="w-full max-w-md">
      {/* Signup Card */}
      <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-8 shadow-2xl">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Create your account</h2>
            <p className="text-white/60 text-sm">Get started with your free account</p>
          </div>

          {/* Form */}
          <div className="space-y-5 mb-6">
            <InputText
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <InputText
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputText
              label="Password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <div className="mb-6">
            <button
              onClick={handleSignup}
              className="w-full px-4 py-3 bg-blue-500/90 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
            >
              Sign up
            </button>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-white/50 text-sm">
              Already have an account?{" "}
              <button className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Log in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
