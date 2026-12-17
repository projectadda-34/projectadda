"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Search,
  Star,
  Download,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
} from "lucide-react";
import { Project } from "@/types/project";

interface ProjectsExplorerProps {
  initialProjects: Project[];
}

export default function ProjectsExplorer({ initialProjects }: ProjectsExplorerProps) {
  const router = useRouter();
  const { requireAuth } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Extract all unique categories and technologies
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialProjects.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set)];
  }, [initialProjects]);

  const allTechStacks = useMemo(() => {
    const set = new Set<string>();
    initialProjects.forEach((p) => {
      p.tech_stack?.forEach((t) => set.add(t));
    });
    return ["All", ...Array.from(set).slice(0, 12)];
  }, [initialProjects]);

  // Filtering & Sorting logic
  const filteredProjects = useMemo(() => {
    return initialProjects
      .filter((project) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = project.title.toLowerCase().includes(q);
          const matchDesc = project.description.toLowerCase().includes(q);
          const matchTech = project.tech_stack?.some((t) => t.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchTech) return false;
        }

        // Category filter
        if (selectedCategory !== "All" && project.category !== selectedCategory) {
          return false;
        }

        // Tech filter
        if (selectedTech !== "All" && !project.tech_stack?.includes(selectedTech)) {
          return false;
        }

        // Price range
        const finalPrice = project.discount_price ?? project.price;
        if (priceRange === "under-800" && finalPrice >= 800) return false;
        if (priceRange === "800-1300" && (finalPrice < 800 || finalPrice > 1300)) return false;
        if (priceRange === "above-1300" && finalPrice <= 1300) return false;

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discount_price ?? a.price;
        const priceB = b.discount_price ?? b.price;

        if (sortBy === "price-low") return priceA - priceB;
        if (sortBy === "price-high") return priceB - priceA;
        if (sortBy === "newest") return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        if (sortBy === "rating") return (b.rating ?? 4.8) - (a.rating ?? 4.8);
        return 0; // "featured"
      });
  }, [initialProjects, searchQuery, selectedCategory, selectedTech, priceRange, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProjects, currentPage, itemsPerPage]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTech("All");
    setPriceRange("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Top Search & Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search projects (e.g. AI, Python, ESP32, Next.js)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-200 text-sm text-[#0B1D3A] placeholder-gray-500 focus:outline-none focus:border-[#FF5A1F]"
            />
          </div>

          {/* Quick Controls: Sort & Reset */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF9F6] border border-slate-200 text-xs sm:text-sm text-[#0B1D3A] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#FF5A1F]"
              >
                <option value="featured">Featured / Best Seller</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Recently Added</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <button
              onClick={handleResetFilters}
              title="Reset all filters"
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0B1D3A] px-3 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-200 hover:border-gray-500 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

        </div>

        {/* Filter Pills: Categories */}
        <div className="space-y-2 pt-2 border-t border-slate-200/60">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#FF5A1F]">Categories:</span>
            <span>{filteredProjects.length} Projects found</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/25 font-semibold"
                    : "bg-[#FAF9F6] text-slate-600 hover:text-[#0B1D3A] border border-slate-200 hover:border-gray-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Pills: Tech Stack & Price Filter */}
        <div className="flex flex-col lg:flex-row gap-4 pt-2 border-t border-slate-200/60 justify-between items-start lg:items-center">
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider mr-1">
              Tech:
            </span>
            {allTechStacks.map((tech) => (
              <button
                key={tech}
                onClick={() => {
                  setSelectedTech(tech);
                  setCurrentPage(1);
                }}
                className={`text-[11px] px-2.5 py-1 rounded-md transition-all ${
                  selectedTech === tech
                    ? "bg-slate-100 text-[#FF5A1F] border border-[#FF5A1F]"
                    : "bg-[#FAF9F6] text-slate-500 hover:text-gray-200 border border-slate-200"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {/* Price Range Pills */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
              Budget:
            </span>
            <div className="flex gap-1">
              {[
                { id: "all", label: "All" },
                { id: "under-800", label: "< ₹800" },
                { id: "800-1300", label: "₹800 - ₹1300" },
                { id: "above-1300", label: "> ₹1300" },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPriceRange(p.id);
                    setCurrentPage(1);
                  }}
                  className={`text-[11px] px-2.5 py-1 rounded-md transition-all ${
                    priceRange === p.id
                      ? "bg-[#FF5A1F]/20 text-[#FF5A1F] border border-[#FF5A1F]"
                      : "bg-[#FAF9F6] text-slate-500 hover:text-gray-200 border border-slate-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Projects Grid */}
      {paginatedProjects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
          <Code2 className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="font-heading font-bold text-xl text-[#0B1D3A]">
            No projects match your current filters
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Try resetting your search query or adjusting your category/budget filters to explore other verified projects.
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-[#FF5A1F] text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-[#f26b2d]"
          >
            <RotateCcw className="w-4 h-4" />
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProjects.map((project) => {
            const finalPrice = project.discount_price ?? project.price;
            const hasDiscount = project.discount_price && project.discount_price < project.price;
            const discountPercent = hasDiscount
              ? Math.round(((project.price - project.discount_price!) / project.price) * 100)
              : null;

            return (
              <div
                key={project.id}
                className="bg-white border border-slate-200 hover:border-[#FF5A1F]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF5A1F]/5 flex flex-col justify-between group"
              >
                {/* Thumbnail Image */}
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.screenshots?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171B24] via-transparent to-black/30" />

                  {/* Badges on image */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FAF9F6]/85 backdrop-blur-md text-[#FF5A1F] border border-slate-200">
                      {project.category}
                    </span>
                    {discountPercent && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#FF5A1F] text-white">
                        {discountPercent}% OFF
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 right-3 flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-[#FAF9F6]/90 px-2 py-0.5 rounded-full border border-slate-200">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{project.rating ?? 4.9}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="font-heading font-bold text-base text-[#0B1D3A] group-hover:text-[#FF5A1F] transition-colors leading-snug line-clamp-2">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1">
                    {project.tech_stack?.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech_stack?.length > 3 && (
                      <span className="text-[10px] text-slate-400 self-center">
                        +{project.tech_stack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Included tags */}
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-2 border-t border-slate-200/50">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Source Code
                    </span>
                    <span>•</span>
                    <span>Report &amp; PPT</span>
                  </div>

                  {/* Price and CTA */}
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading font-extrabold text-xl text-[#0B1D3A]">
                          ₹{finalPrice}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-slate-500 line-through">
                            ₹{project.price}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        Instant ZIP download
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => requireAuth(() => router.push(`/projects/${project.slug}`))}
                        className="inline-flex items-center gap-1 bg-slate-100 hover:bg-[#2A3141] text-gray-200 hover:text-[#0B1D3A] text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition-colors"
                      >
                        Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          requireAuth(() => {
                            alert(`Initiating instant checkout for "${project.title}" at ₹${finalPrice}.`);
                          });
                        }}
                        className="inline-flex items-center gap-1 bg-[#FF5A1F] hover:bg-[#f26b2d] text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-md shadow-[#FF5A1F]/20 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Buy
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#0B1D3A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                currentPage === page
                  ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/25"
                  : "bg-white text-slate-600 hover:text-[#0B1D3A] border border-slate-200"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#0B1D3A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
