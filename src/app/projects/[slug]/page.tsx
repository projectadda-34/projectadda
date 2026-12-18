import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectPurchaseCard from "@/components/ProjectPurchaseCard";
import { getAllProjects, getProjectBySlug, getRelatedProjects } from "@/lib/projects";
import {
  Star,
  ShieldCheck,
  Users,
  Video,
  CheckCircle,
  Cpu,
  Layers,
  ArrowRight,
  Calendar,
} from "lucide-react";

interface ProjectDetailsPageProps {
  params: {
    slug: string;
  };
}

// Static generation helper
export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

// SEO Metadata Generator
export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found | Seekh Se Shuruaat",
    };
  }

  const cleanDescription = project.description.slice(0, 160);

  return {
    title: `${project.title} - Source Code & Report | Seekh Se Shuruaat`,
    description: `${cleanDescription}... Buy complete final year submission kit with documentation, PPT, and viva questions.`,
    keywords: [
      project.title,
      project.category,
      ...(project.tech_stack || []),
      "final year project",
      "IEEE project",
      "college project source code",
      "project report download",
    ],
    openGraph: {
      title: `${project.title} | Seekh Se Shuruaat`,
      description: cleanDescription,
      images: project.screenshots?.[0] ? [project.screenshots[0]] : [],
      type: "article",
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = await getRelatedProjects(project.slug, project.category, 3);

  // Helper to ensure valid YouTube embed URL
  const getEmbedUrl = (url: string | null) => {
    if (!url) return null;
    if (url.includes("embed")) return url;
    if (url.includes("watch?v=")) {
      const videoId = url.split("watch?v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  const embedUrl = getEmbedUrl(project.demo_video_url);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />

      <main className="flex-1 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0B1D3A] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-[#0B1D3A] transition-colors">
              Projects
            </Link>
            <span>/</span>
            <span className="text-slate-400">{project.category}</span>
            <span>/</span>
            <span className="text-[#FF5A1F] font-medium truncate max-w-xs sm:max-w-md">
              {project.title}
            </span>
          </nav>

          {/* Project Title & Top Metadata Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold px-3 py-1 rounded-md bg-white text-[#FF5A1F] border border-slate-200">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified &amp; Tested on Python/Node
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1.5 ml-auto">
                <Calendar className="w-3.5 h-3.5" />
                Updated {new Date(project.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B1D3A] tracking-tight leading-tight">
              {project.title}
            </h1>

            {/* Ratings & Downloads bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-1 text-amber-400">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-[#0B1D3A] ml-1">{project.rating ?? 4.9}</span>
                <span className="text-slate-500">({project.reviews_count ?? 120} reviews)</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-slate-600">
                <Users className="w-4 h-4 text-[#FF5A1F]" />
                <span>{project.downloads_count ?? 650}+ Students Submitted</span>
              </div>
            </div>
          </div>

          {/* Main 2-Column Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Interactive Image Gallery */}
              <section>
                <ProjectGallery screenshots={project.screenshots} title={project.title} />
              </section>

              {/* YouTube Demo Video Embed */}
              {embedUrl && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-xl text-[#0B1D3A] flex items-center gap-2">
                      <Video className="w-5 h-5 text-[#FF5A1F]" />
                      Project Live Demonstration Video
                    </h3>
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Working Demo
                    </span>
                  </div>
                  
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-2xl">
                    <iframe
                      src={embedUrl}
                      title={`${project.title} video demonstration`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    Watch our senior engineers walkthrough the complete system setup, code explanation, and user interface demo.
                  </p>
                </section>
              )}

              {/* Detailed Description */}
              <section className="space-y-3 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading font-bold text-xl text-[#0B1D3A]">
                  Project Synopsis &amp; Architecture Overview
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </section>

              {/* Key Features List */}
              <section className="space-y-4 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading font-bold text-xl text-[#0B1D3A] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#FF5A1F]" />
                  Key Features &amp; System Capabilities
                </h3>
                <ul className="space-y-3">
                  {project.features?.map((feat, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tech Stack Breakdown */}
              <section className="space-y-4 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading font-bold text-xl text-[#0B1D3A] flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#FF5A1F]" />
                  Technologies &amp; Libraries Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech_stack?.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-[#0B1D3A] border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

            </div>

            {/* Right Sticky Purchase & Submission Kit Column */}
            <div className="lg:col-span-5">
              <ProjectPurchaseCard project={project} />
            </div>

          </div>

          {/* Related Projects Section */}
          {relatedProjects.length > 0 && (
            <section className="pt-16 border-t border-slate-200/60 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
                    Similar Topics
                  </span>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1D3A] mt-1">
                    Related Projects You May Like
                  </h3>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF5A1F] hover:text-[#ff9462]"
                >
                  View All Directory
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => {
                  const finalPrice = rel.discount_price ?? rel.price;
                  return (
                    <Link
                      key={rel.id}
                      href={`/projects/${rel.slug}`}
                      className="bg-white border border-slate-200 hover:border-[#FF5A1F]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group flex flex-col justify-between"
                    >
                      <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={rel.screenshots?.[0] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-85"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF9F6]/85 text-[#FF5A1F] border border-slate-200">
                            {rel.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <h4 className="font-heading font-bold text-sm text-[#0B1D3A] group-hover:text-[#FF5A1F] transition-colors line-clamp-2">
                          {rel.title}
                        </h4>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                          <div>
                            <span className="font-heading font-bold text-base text-[#0B1D3A]">
                              ₹{finalPrice}
                            </span>
                            {rel.discount_price && (
                              <span className="text-[11px] text-slate-400 line-through ml-1.5">
                                ₹{rel.price}
                              </span>
                            )}
                          </div>
                          <span className="text-[#FF5A1F] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-xs">
                            View Kit <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
