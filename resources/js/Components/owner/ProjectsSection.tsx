import { Link, router } from '@inertiajs/react';
import { Plus, Eye, EyeOff, Edit3, Trash2, ExternalLink } from 'lucide-react';
import { ProjectDetailData } from '@/types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectDetailData[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const handleToggleVisibility = (slug: string, currentlyHidden: boolean) => {
    router.post(
      `/owner/projects/${slug}/toggle-visibility`,
      { is_hidden: !currentlyHidden },
      { preserveScroll: true }
    );
  };

  const handleDelete = (slug: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    router.delete(`/owner/projects/${slug}`, { preserveScroll: true });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="studio-section-label mb-0">Case Studies ({projects.length})</p>
        <Link href="/owner/projects/create" className="studio-btn-primary h-9 px-4">
          <Plus className="h-3.5 w-3.5" />
          <span>New Project</span>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="studio-card p-10 text-center">
          <p className="font-sans text-sm text-white/50">No projects in database yet.</p>
        </div>
      ) : (
        <div className="studio-card divide-y divide-white/[0.06] overflow-hidden">
          {projects.map((project) => {
            const slug = project.slug || project.id;
            const isHidden = Boolean(project.is_hidden);
            return (
              <div key={slug} className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="size-11 rounded-xl border border-white/10 object-cover shrink-0 bg-black"
                    />
                  ) : (
                    <div className="size-11 rounded-xl border border-white/10 bg-black shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="font-sans text-sm font-medium text-white truncate">
                      {project.title}
                    </p>
                    <p className="font-sans text-xs text-white/45 truncate">
                      {project.category} · {project.year} {isHidden ? '· Hidden' : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <Link
                    href={`/projects/${slug}`}
                    title="View live"
                    className="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.06]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(slug, isHidden)}
                    title={isHidden ? 'Show project' : 'Hide project'}
                    className="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                  >
                    {isHidden ? <EyeOff className="h-4 w-4 text-white/35" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <Link
                    href={`/owner/projects/${slug}/edit`}
                    title="Edit project"
                    className="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.06]"
                  >
                    <Edit3 className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(slug, project.title)}
                    title="Delete project"
                    className="p-2 rounded-lg text-white/45 hover:text-red-400 hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
