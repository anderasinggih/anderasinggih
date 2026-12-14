interface AuthorAvatarProps {
  src?: string | null;
  name: string;
  sizeClass?: string;
}

export function AuthorAvatar({ src, name, sizeClass = 'size-10' }: AuthorAvatarProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`${sizeClass} overflow-hidden rounded-full border border-white/15 bg-[#0a0a0a] flex items-center justify-center shrink-0`}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="font-sans text-xs font-semibold text-white">
          {initials || 'AS'}
        </span>
      )}
    </div>
  );
}
