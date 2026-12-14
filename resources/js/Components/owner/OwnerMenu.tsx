import { Link, router } from '@inertiajs/react';
import { AuthorAvatar } from '@/Components/ui/author-avatar';
import {
  ChevronRight,
  MessageSquare,
  FolderKanban,
  Tag,
  User,
  Sparkles,
  BookOpen,
  Sliders,
  Server,
  Globe,
  Plus,
  LogOut,
  ExternalLink,
} from 'lucide-react';

export type StudioSectionId =
  | 'stream'
  | 'projects'
  | 'categories'
  | 'identity'
  | 'hero'
  | 'about'
  | 'appearance'
  | 'system';

interface OwnerMenuProps {
  activeSection: StudioSectionId | null;
  onSelect: (section: StudioSectionId) => void;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  counts: {
    threads: number;
    projects: number;
    categories: number;
  };
}

export function OwnerMenu({
  activeSection,
  onSelect,
  authorName,
  authorRole,
  authorAvatar,
  counts,
}: OwnerMenuProps) {
  const groups: {
    label: string;
    items: {
      id: StudioSectionId;
      title: string;
      subtitle: string;
      icon: React.ReactNode;
    }[];
  }[] = [
    {
      label: 'Content',
      items: [
        {
          id: 'stream',
          title: 'Stream',
          subtitle: `${counts.threads} posts published`,
          icon: <MessageSquare className="h-4 w-4 text-white/75" />,
        },
        {
          id: 'projects',
          title: 'Projects',
          subtitle: `${counts.projects} case studies`,
          icon: <FolderKanban className="h-4 w-4 text-white/75" />,
        },
        {
          id: 'categories',
          title: 'Categories',
          subtitle: `${counts.categories} archive filters`,
          icon: <Tag className="h-4 w-4 text-white/75" />,
        },
      ],
    },
    {
      label: 'Profile & Portfolio',
      items: [
        {
          id: 'identity',
          title: 'Identity & Socials',
          subtitle: 'Name, bio, contact & links',
          icon: <User className="h-4 w-4 text-white/75" />,
        },
        {
          id: 'hero',
          title: 'Hero & Metrics',
          subtitle: 'Headline, KPIs & capabilities',
          icon: <Sparkles className="h-4 w-4 text-white/75" />,
        },
        {
          id: 'about',
          title: 'About & Experience',
          subtitle: 'Philosophy, career & photos',
          icon: <BookOpen className="h-4 w-4 text-white/75" />,
        },
      ],
    },
    {
      label: 'Studio & System',
      items: [
        {
          id: 'appearance',
          title: 'Footer & Preloader',
          subtitle: 'Footer text & 3D star loader',
          icon: <Sliders className="h-4 w-4 text-white/75" />,
        },
        {
          id: 'system',
          title: 'System Info',
          subtitle: 'Runtime & environment',
          icon: <Server className="h-4 w-4 text-white/75" />,
        },
      ],
    },
  ];

  const handleLogout = () => {
    router.post('/logout');
  };

  return (
    <div className="space-y-6">
      <div className="studio-card p-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => onSelect('identity')}
            title="Edit profile photo"
            className="shrink-0 cursor-pointer"
          >
            <AuthorAvatar src={authorAvatar} name={authorName} sizeClass="size-12" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="font-sans text-sm font-semibold text-white truncate">
              {authorName}
            </p>
            <p className="font-sans text-xs text-white/45 truncate">
              {authorRole || 'Owner Studio'}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onSelect('stream')}
            className="studio-btn-primary w-full"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Post</span>
          </button>
          <Link href="/owner/projects/create" className="studio-btn-secondary w-full">
            <Plus className="h-3.5 w-3.5" />
            <span>Project</span>
          </Link>
        </div>

        <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-xs text-white/75 hover:text-white transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>View Public Site</span>
          </Link>
          <div className="flex items-center gap-3 font-sans text-xs text-white/45">
            <Link href="/stream" className="inline-flex items-center gap-1 hover:text-white transition-colors">
              <span>Stream</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <Link href="/projects" className="inline-flex items-center gap-1 hover:text-white transition-colors">
              <span>Projects</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {groups.map((group) => (
        <div key={group.label}>
          <p className="studio-section-label">{group.label}</p>
          <div className="studio-card divide-y divide-white/[0.06] overflow-hidden">
            {group.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`studio-row ${isActive ? 'bg-white/[0.07]' : ''}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex size-9 items-center justify-center rounded-xl border border-white/[0.08] bg-black shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-medium text-white truncate">
                        {item.title}
                      </p>
                      <p className="font-sans text-xs text-white/45 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/30 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="studio-card overflow-hidden">
        <button
          type="button"
          onClick={handleLogout}
          className="studio-row text-red-400 hover:bg-red-500/[0.06]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex size-9 items-center justify-center rounded-xl border border-red-400/20 bg-black">
              <LogOut className="h-4 w-4 text-red-400" />
            </div>
            <span className="font-sans text-sm font-medium text-red-400">
              Sign Out
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
