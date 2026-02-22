import { useAuth } from "@/app/context/AuthContext";
import { supabase } from "@/lib/supabase";

interface NavbarProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function TopBar({ onLoginClick, onSignupClick }: NavbarProps) {
  const auth = useAuth();
  const user = auth?.user;
  const loading = auth?.loading;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/10">
      <div className="relative overflow-hidden backdrop-blur-xl bg-[#0A0A0A]/80">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/[0.02] via-transparent to-white/[0.02] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-white font-semibold text-lg">Platform</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <a
              href="#features"
              className="text-white/70 hover:text-white text-sm font-medium transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-white/70 hover:text-white text-sm font-medium transition-colors"
            >
              Pricing
            </a>
            <a
              href="#about"
              className="text-white/70 hover:text-white text-sm font-medium transition-colors"
            >
              About
            </a>
          </div>

          {/* Auth Buttons */}
          {/* Auth Buttons */}
          {!loading && (
            <div className="flex items-center gap-3">
              {user ? (
                <button
                  onClick={() => supabase.auth.signOut()}
                  className="px-4 py-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  Log out
                </button>
              ) : (
                <>
                  <button
                    onClick={onLoginClick}
                    className="px-4 py-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
                  >
                    Log in
                  </button>
                  <button
                    onClick={onSignupClick}
                    className="px-4 py-2 bg-blue-500/90 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
