import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllProjects } from "@/lib/projects";
import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const allProjects = await getAllProjects();
  const selectedCategory = searchParams?.category?.trim() || "";

  const filteredProjects = selectedCategory
    ? allProjects.filter(
        (p) => (p.category || "").trim().toLowerCase() === selectedCategory.toLowerCase()
      )
    : allProjects;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
              {selectedCategory ? selectedCategory : "All Domains"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B1D3A] mt-1">
              {selectedCategory ? `${selectedCategory} Projects` : "All Student Projects"}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {filteredProjects.length} {filteredProjects.length === 1 ? "Project" : "Projects"} available
            </p>
          </div>

          {selectedCategory && (
            <Link
              href="/projects"
              className="text-xs font-semibold text-[#FF5A1F] hover:underline"
            >
              View All Projects →
            </Link>
          )}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
            <Code2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h2 className="font-heading text-lg font-bold text-[#0B1D3A]">
              No projects found in this category yet
            </h2>
            <p className="text-xs text-slate-500">
              New projects added from Admin Panel will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const displayPrice = project.discount_price ?? project.price;
              return (
                <div
                  key={project.id}
                  className="bg-white border border-slate-200 hover:border-[#FF5A1F]/50 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <span className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FF5A1F]/10 text-[#FF5A1F]">
                      {project.category}
                    </span>
                    <h2 className="font-heading text-xl font-bold text-[#0B1D3A]">
                      {project.title}
                    </h2>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(project.tech_stack || []).slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-heading text-xl font-extrabold text-[#0B1D3A]">
                        ₹{displayPrice}
                      </span>
                      {project.discount_price && project.discount_price < project.price && (
                        <span className="ml-2 text-xs text-slate-400 line-through">
                          ₹{project.price}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 bg-[#FF5A1F] hover:bg-[#e54d16] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                    >
                      View &amp; Buy
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
