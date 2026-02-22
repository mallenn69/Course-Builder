"use client";
import { TopBar } from "./components/Navigation/TopBar";
import { Feature } from "./components/Card/Feature";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Signup from "./components/Auth/Signup";
import {
  FolderKanban,
  BookOpen,
  TrendingUp,
  Layout,
  Sparkles,
  Users,
  Zap,
  Shield,
} from "lucide-react";
import Login from "./components/Auth/Login";

const DASHBOARD_TOAST_KEY = "dashboard-entry-toast";

export default function Landing() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [redirectingToDashboard, setRedirectingToDashboard] = useState(false);
  const router = useRouter();

  const redirectToDashboard = (toastType: "signup" | "login") => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(DASHBOARD_TOAST_KEY, toastType);
    }
    setRedirectingToDashboard(true);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#111111] to-[#171717]">
      {/* Top Navigation */}
      <TopBar onLoginClick={() => setLoginOpen(true)} onSignupClick={() => setSignupOpen(true)} />

      {/* Main content */}
      <main className="pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <div className="relative overflow-hidden rounded-[24px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-12">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.05] via-purple-500/[0.03] to-transparent pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Content */}
              <div>
                <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                  Build and manage your courses effortlessly
                </h1>
                <p className="text-xl text-white/70 mb-8 leading-relaxed">
                  Create powerful learning experiences with our modern platform. Organize projects,
                  build structured courses, and track progress—all in one place.
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-blue-500/90 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5">
                    Get started
                  </button>
                  <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-200 border border-white/10 hover:border-white/20 hover:-translate-y-0.5">
                    View demo
                  </button>
                </div>
              </div>

              {/* Right side - Product Preview */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-[16px] border border-white/20 shadow-2xl shadow-blue-500/10">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1540370548792-520e6e3b12e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2UlMjBkYXJrfGVufDF8fHx8MTc3MTY3MTgwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Product Dashboard Preview"
                    className="w-full h-auto"
                  />
                  {/* Glass overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Everything you need to succeed</h2>
            <p className="text-lg text-white/60">
              Powerful features designed for modern creators and educators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Feature
              icon={FolderKanban}
              title="Create and organize projects"
              description="Build and manage multiple projects with ease. Keep everything organized in one place."
              variant="blue"
            />
            <Feature
              icon={BookOpen}
              title="Build structured courses"
              description="Design comprehensive courses with lessons, modules, and engaging content."
              variant="purple"
            />
            <Feature
              icon={TrendingUp}
              title="Track user progress"
              description="Monitor learner progress and engagement with detailed analytics and insights."
              variant="green"
            />
            <Feature
              icon={Layout}
              title="Manage content easily"
              description="Intuitive content management with drag-and-drop simplicity and powerful tools."
              variant="orange"
            />
          </div>
        </section>

        {/* Value Section */}
        <section className="max-w-7xl mx-auto px-8 py-16">
          {/* Main value card */}
          <div className="relative overflow-hidden rounded-[24px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-12 mb-6">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-purple-500/[0.03] pointer-events-none" />

            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 mb-6">
                <Sparkles className="text-blue-400" size={16} />
                <span className="text-sm font-medium text-blue-400">
                  Built for the modern creator
                </span>
              </div>

              <h2 className="text-4xl font-bold text-white mb-6">
                Why thousands choose our platform
              </h2>
              <p className="text-xl text-white/70 leading-relaxed">
                Our platform combines powerful project management with intuitive course creation.
                Whether {"you're"} building a single course or managing multiple learning programs,
                we provide the tools you need to create, organize, and scale your content
                effortlessly.
              </p>
            </div>
          </div>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <Users className="text-green-400" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">10,000+</h3>
                </div>
                <p className="text-white/60 text-sm">Active creators using our platform</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <Zap className="text-blue-400" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">99.9%</h3>
                </div>
                <p className="text-white/60 text-sm">Uptime for reliable performance</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <Shield className="text-purple-400" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Enterprise</h3>
                </div>
                <p className="text-white/60 text-sm">Security and compliance built-in</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent backdrop-blur-xl border border-white/10 p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

            <div className="relative z-10 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
              <p className="text-lg text-white/70 mb-8">
                Join thousands of creators building amazing courses today.
              </p>
              <button className="px-8 py-4 bg-blue-500/90 hover:bg-blue-500 text-white text-lg font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5">
                Start for free
              </button>
            </div>
          </div>
        </section>
      </main>
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md"
          onClick={() => setLoginOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
            <Login
              onClose={() => setLoginOpen(false)}
              onSuccess={() => {
                redirectToDashboard("login");
              }}
            />
          </div>
        </div>
      )}
      {signupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md"
          onClick={() => setSignupOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
            <Signup
              onClose={() => setSignupOpen(false)}
              onSuccess={() => {
                redirectToDashboard("signup");
              }}
            />
          </div>
        </div>
      )}
      {redirectingToDashboard && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-md">
          <p className="text-white/90 text-lg font-medium">Preparing your dashboard...</p>
        </div>
      )}
    </div>
  );
}
