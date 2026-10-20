import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { 
  Grid2X2, 
  Grid3X3, 
  Rows, 
  Upload, 
  X, 
  Image as ImageIcon,
  Check, 
  Sparkles
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ProjectCard } from '@/Components/ui/project-card';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { projectsData, ProjectDetailData } from '@/data/projectsData';

export default function Projects({ auth }: PageProps) {
  const [projectsList, setProjectsList] = useState<ProjectDetailData[]>(projectsData);
  const [viewMode, setViewMode] = useState<"editorial" | "masonry" | "gallery">("masonry");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("DESIGN SYSTEM");
  const [newDescription, setNewDescription] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const categories = ["All", "TELEMETRY & MONITORING", "DESIGN SYSTEM", "ENTERPRISE PORTAL"];

  const filteredProjects = activeCategory === "All"
    ? projectsList
    : projectsList.filter((p) => p.category === activeCategory);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newProject: ProjectDetailData = {
      id: `custom-${Date.now()}`,
      category: newCategory,
      title: newTitle,
      subtitle: newDescription || "Custom showcased architectural piece.",
      description: newDescription || "High-precision web software showcase curated in the archive.",
      year: "2026",
      client: "Independent Architecture",
      role: "Lead Fullstack",
      url: "https://showcase.anderas.dev",
      coverImage: previewImage || newImageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      tags: ["React 18", "TypeScript", "Laravel 13", "Tailwind CSS"],
      stats: {
        label: "SHOWCASE",
        value: "Curated",
        sub: "Verified",
      },
      overview: [
        "A newly integrated architectural case study added to the personal visual archive."
      ],
      challenges: [
        "Curating high-craft visual assets with strict typography standards."
      ],
      solutions: [
        "Interactive masonry layout with real-time grid switching."
      ],
      stack: [
        { name: "React 18", description: "Interactive components and view mode switcher" },
        { name: "Tailwind CSS", description: "Modular grid spacing and responsive breakpoints" }
      ]
    };

    setProjectsList([newProject, ...projectsList]);
    setNewTitle("");
    setNewDescription("");
    setNewImageUrl("");
    setPreviewImage(null);
    setIsUploadOpen(false);
  };

  return (
    <>
      <Head title="Visual Archive & Works — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
                <ScrambleText text="Curated Archive" revealDuration={700} trigger="mount" />
              </p>
              <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-white">
                Visual <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">archive</span> & curated <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">works</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/60 font-light max-w-2xl leading-relaxed text-justify">
                A photographic and architectural index of software systems, component libraries, and client portals built with refined <span className="font-script text-2xl text-white/80 lowercase">craft</span>.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsUploadOpen(true)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-black" />
                <span>Upload <span className="font-script text-base text-black lowercase">photo</span></span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-10 border-y border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-white text-black font-medium"
                      : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  {cat === "All" ? "All Works" : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="font-sans text-xs text-white/40 mr-1 hidden sm:inline">
                Grid:
              </span>
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-label="Editorial View"
                title="Editorial 1-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "editorial"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Rows className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("masonry")}
                aria-label="Masonry 2-Column View"
                title="Dual 2-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "masonry"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Grid2X2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-label="Gallery 3-Column View"
                title="Gallery 3-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "gallery"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {viewMode === "editorial" && (
            <div className="space-y-12">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="browser" />
              ))}
            </div>
          )}

          {viewMode === "masonry" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="photo-card" />
              ))}
            </div>
          )}

          {viewMode === "gallery" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="compact" />
              ))}
            </div>
          )}

          <div className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <div>
              Curated by <strong className="font-normal text-white">Anderas Singgih</strong> <span className="font-script text-lg text-white/70 ml-1">craft</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <span className="tracking-widest uppercase text-[10px] text-white/35">
                UNDER VERACIOUS COMMUNITY
              </span>
              <Link
                href="/contact"
                className="text-white hover:underline underline-offset-4"
              >
                Start an engineering dialogue →
              </Link>
            </div>
          </div>
        </main>

        {isUploadOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-8">
            <div className="relative w-full max-w-xl rounded-2xl border border-white/[0.1] bg-[#0a0a0a] p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-6">
                <div>
                  <h2 className="font-sans text-xl font-normal text-white">
                    Add project <span className="font-script text-2xl text-white/80 lowercase">photo</span>
                  </h2>
                  <p className="text-xs text-white/50 font-light mt-0.5">
                    Upload a showcase photograph or prototype screen to the visual archive.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="rounded-lg p-1.5 text-white/50 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddProject} className="space-y-5">
                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-white/50 mb-2">
                    Project Photo
                  </label>
                  <div className="relative flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.15] bg-[#050505] p-6 text-center transition-colors hover:border-white/30">
                    {previewImage ? (
                      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                        <img
                          src={previewImage}
                          alt="Preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPreviewImage(null)}
                          className="absolute top-2 right-2 rounded-full bg-black/70 p-1 text-white hover:bg-black"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="size-10 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center mb-3">
                          <ImageIcon className="h-5 w-5 text-white/60" />
                        </div>
                        <p className="text-xs text-white/80 font-normal">
                          Click to select a photo from your computer
                        </p>
                        <p className="text-[11px] text-white/40 mt-1">
                          PNG, JPG, WebP supported
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-white/50 mb-1.5">
                    Or Photo Image URL
                  </label>
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5 text-xs text-white placeholder-white/30 outline-none focus:border-white/30 font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-sans uppercase tracking-wider text-white/50 mb-1.5">
                      Project Title
                    </label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Lumina Studio"
                      className="w-full rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5 text-xs text-white placeholder-white/30 outline-none focus:border-white/30 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans uppercase tracking-wider text-white/50 mb-1.5">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5 text-xs text-white outline-none focus:border-white/30 font-sans cursor-pointer"
                    >
                      <option value="DESIGN SYSTEM">DESIGN SYSTEM</option>
                      <option value="TELEMETRY & MONITORING">TELEMETRY & MONITORING</option>
                      <option value="ENTERPRISE PORTAL">ENTERPRISE PORTAL</option>
                      <option value="WEB APPLICATION">WEB APPLICATION</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-white/50 mb-1.5">
                    Short Narrative
                  </label>
                  <textarea
                    rows={2}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Brief description of the showcased interface and architecture..."
                    className="w-full rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5 text-xs text-white placeholder-white/30 outline-none focus:border-white/30 font-sans resize-none"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsUploadOpen(false)}
                    className="rounded-full border border-white/[0.08] bg-transparent px-5 py-2 text-xs font-sans text-white/60 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-2 text-xs font-sans font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5 text-black" />
                    <span>Publish to Grid</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
