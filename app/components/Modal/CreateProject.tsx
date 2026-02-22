"use client";
import { X } from "lucide-react";
import { Text as InputText } from "../Input/Text";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/app/context/AuthContext";

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

export function CreateProject({ isOpen, onClose, onCreated }: CreateProjectModalProps) {
  const [projectName, setProjectName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const auth = useAuth();
  const user = auth?.user;

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCreate = async () => {
    const name = projectName.trim();
    if (!name) {
      setError("Project name is required.");
      return;
    }

    if (!user) {
      setError("You must be logged in to create a project.");
      return;
    }

    setCreating(true);
    setError(null);

    const { error: createError } = await supabase.from("projects").insert({
      name,
      user_id: user.id,
    });

    if (createError) {
      setError(createError.message);
      setCreating(false);
      return;
    }

    setProjectName("");
    setCreating(false);
    onCreated?.();
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleOverlayClick}
    >
      <div className="relative w-full max-w-md">
        {/* Modal Card */}
        <div className="relative overflow-hidden rounded-[20px] bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/10 p-8 shadow-2xl">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/2 pointer-events-none" />

          <div className="relative z-10">
            {/* Header with close button */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Create a project</h2>
                <p className="text-white/60 text-sm">Start a new project to organize your work</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="text-white/60 hover:text-white" size={20} />
              </button>
            </div>

            {/* Form */}
            <div className="mb-6">
              <InputText
                label="Project name"
                type="text"
                placeholder="Enter project name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCreate}
                disabled={creating}
                className="flex-1 px-4 py-3 bg-blue-500/90 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
              >
                {creating ? "Creating..." : "Create project"}
              </button>
              <button
                onClick={onClose}
                disabled={creating}
                className="px-4 py-3 bg-white/5 hover:bg-white/10 text-white/80 text-sm font-semibold rounded-xl transition-all duration-200 border border-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
