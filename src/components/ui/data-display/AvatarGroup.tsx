import { Avatar } from "../feedback/Feedback";
import { cn } from "../../../lib/cn";

export type AvatarGroupUser = {
  id?: string;
  name: string;
  src?: string;
};

export type AvatarGroupProps = {
  users: AvatarGroupUser[];
  max?: number;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
};

const avatarSizes = {
  sm: { avatar: "size-7 text-xs", overflow: "size-7 text-xs", overlap: "-ml-2" },
  md: { avatar: "size-9 text-xs", overflow: "size-9 text-xs", overlap: "-ml-2.5" },
  lg: { avatar: "size-12 text-sm", overflow: "size-12 text-sm", overlap: "-ml-3" },
} as const;

export function AvatarGroup({
  users,
  max = 4,
  size = "md",
  label = "Team members",
  className,
}: AvatarGroupProps) {
  if (!users.length) return null;

  const visibleLimit = Number.isFinite(max) ? Math.max(0, Math.floor(max)) : 4;
  const visibleUsers = users.slice(0, visibleLimit);
  const remainingUsers = users.slice(visibleUsers.length);
  const remainingCount = remainingUsers.length;
  const sizeClasses = avatarSizes[size];

  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center pl-2", className)}>
      {visibleUsers.map((user, index) => (
        <Avatar
          key={user.id ?? `${user.name}-${index}`}
          name={user.name}
          src={user.src}
          size={size}
          className={cn("relative border-2 border-[var(--vds-m3-color-surface)] ring-0", sizeClasses.avatar, index > 0 && sizeClasses.overlap)}
        />
      ))}
      {remainingCount > 0 && (
        <span
          aria-label={`${remainingCount} more ${remainingCount === 1 ? "member" : "members"}`}
          title={remainingUsers.map((user) => user.name).join(", ")}
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--vds-m3-color-surface)] bg-[var(--vds-m3-color-surface-container)] font-semibold text-[var(--vds-m3-color-on-surface-variant)]",
            sizeClasses.overflow,
            (visibleUsers.length > 0 || remainingCount > 0) && sizeClasses.overlap,
          )}
        >
          +{remainingCount}
        </span>
      )}
    </div>
  );
}
