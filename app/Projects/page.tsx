"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Container as SidebarContainer } from "../components/Sidebar/Container";
import { Project as ProjectCard } from "../components/Card/Project";
import { CreateProject as CreateProjectCard } from "../components/Card/CreateProject";
import { CreateProject as CreateProjectModal } from "../components/Modal/CreateProject";
import { Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "../context/AuthContext";

type ProjectRow = {
  id: string;
  name: string | null;
  description?: string | null;
  status?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  task_count?: number | null;
  member_count?: number | null;
};

function formatUpdatedText(dateValue?: string | null) {
  if (!dateValue) return "Recently updated";
  const timestamp = new Date(dateValue).getTime();
  if (Number.isNaN(timestamp)) return "Recently updated";

  const diffMs = Date.now() - timestamp;
  const dayMs = 24 * 60 * 60 * 1000;
  const days = Math.max(0, Math.floor(diffMs / dayMs));

  if (days === 0) return "Updated today";
  if (days === 1) return "Updated 1 day ago";
  if (days < 7) return `Updated ${days} days ago`;

  const weeks = Math.floor(days / 7);
  if (weeks === 1) return "Updated 1 week ago";
  return `Updated ${weeks} weeks ago`;
}

function getBadgeColor(status?: string | null): "blue" | "green" | "orange" | "purple" | "neutral" {
  const value = status?.toLowerCase().trim();
  if (value === "active") return "green";
  if (value === "completed") return "blue";
  if (value === "draft") return "orange";
  if (value === "archived") return "purple";
  return "neutral";
}

function getVariant(index: number): "blue" | "purple" | "green" | "orange" | "neutral" {
  const variants = ["blue", "purple", "green", "orange", "neutral"] as const;
  return variants[index % variants.length];
}

export default function Projects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);
  const auth = useAuth();
  const user = auth?.user;
  const authLoading = auth?.loading;

  const loadProjects = useCallback(async () => {
    if (!user) {
      setProjects([]);
      setLoadingProjects(false);
      return;
    }

    setLoadingProjects(true);
    setProjectsError(null);

    const { data, error } = await supabase.from("projects").select("*").eq("user_id", user.id);

    if (error) {
      setProjectsError(error.message);
      setProjects([]);
      setLoadingProjects(false);
      return;
    }

    const sorted = [...((data as ProjectRow[] | null) ?? [])].sort((a, b) => {
      const aDate = new Date(a.updated_at ?? a.created_at ?? 0).getTime();
      const bDate = new Date(b.updated_at ?? b.created_at ?? 0).getTime();
      return bDate - aDate;
    });

    setProjects(sorted);
    setLoadingProjects(false);
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    // Trigger a data sync after auth resolves. State changes happen from async query results.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadProjects();
  }, [authLoading, loadProjects]);

  const filteredProjects = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return projects;
    return projects.filter((project) => project.name?.toLowerCase().includes(value));
  }, [projects, query]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#111111] to-[#171717]">
      {/* Sidebar */}
      <SidebarContainer />

      {/* Main content */}
      <main className="ml-[220px] p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header Card */}
          <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-6">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              {/* Title section */}
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">Projects</h1>
                <p className="text-white/60 text-sm">Manage and organize your projects</p>
              </div>

              {/* Search input */}
              <div className="relative w-80">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 focus:bg-white/[0.08] transition-all duration-200 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Create Project Card */}
            <CreateProjectCard onClick={() => setIsModalOpen(true)} />

            {loadingProjects && (
              <div className="rounded-[20px] border border-white/10 bg-white/[0.05] p-6">
                <p className="text-white/70 text-sm">Loading projects...</p>
              </div>
            )}

            {!loadingProjects && projectsError && (
              <div className="rounded-[20px] border border-red-500/30 bg-red-500/10 p-6">
                <p className="text-red-200 text-sm">Could not load projects: {projectsError}</p>
              </div>
            )}

            {!loadingProjects && !projectsError && filteredProjects.length === 0 && (
              <div className="rounded-[20px] border border-white/10 bg-white/[0.05] p-6">
                <p className="text-white/70 text-sm">No projects yet. Create your first project.</p>
              </div>
            )}

            {!loadingProjects &&
              !projectsError &&
              filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  name={project.name || "Untitled project"}
                  description={project.description || formatUpdatedText(project.updated_at)}
                  badge={project.status || "Active"}
                  badgeColor={getBadgeColor(project.status)}
                  metadata={
                    project.task_count || project.member_count
                      ? `${project.task_count ?? 0} tasks • ${project.member_count ?? 0} members`
                      : "No activity yet"
                  }
                  variant={getVariant(index)}
                />
              ))}
          </div>
        </div>
      </main>

      {/* Create Project Modal */}
      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={() => {
          void loadProjects();
        }}
      />
    </div>
  );
}
