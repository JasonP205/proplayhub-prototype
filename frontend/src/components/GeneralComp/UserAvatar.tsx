import type { User } from "@/types/store";
import { cn } from "@/lib/utils";
interface UserAvatarProps {
  type: "ex-small"|"xx-small"|"small" | "medium" | "large";
  style: "circle" | "square";
  className?: string;
  user:
    | User
    | { id: string; username?: string; displayName: string; avatarUrl?: string };
}
const UserAvatar = ({ type, style, className, user }: UserAvatarProps) => {
  let size;
  switch (type) {
    case "ex-small":
      size = "w-6 h-6";
      break;
    case "xx-small":
      size = "w-8 h-8";
      break;
    case "small":
      size = "w-10 h-10";
      break;
    case "medium":
      size = "w-16 h-16";
      break;
    case "large":
      size = "w-32 h-32";
      break;
  }
  let shape;
  switch (style) {
    case "circle":
      shape = "rounded-full";
      break;
    case "square":
      shape = "rounded-md";
      break;
  }

  if (!user.avatarUrl) {
    return (
      <div
        className={cn(
          "bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500",
          size,
          shape,
          className,
        )}
      >
        <span className="text-sm">{user.username ? user.username.charAt(0).toUpperCase() : user.displayName.charAt(0).toUpperCase()}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "ring-2 ring-slate-100 dark:ring-slate-800 bg-slate-100 dark:bg-slate-800",
        size,
        shape,
        "overflow-hidden",
        className,
      )}
    >
      <img
        src={user.avatarUrl}
        alt={`${user.username ? user.username : user.displayName}'s avatar`}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default UserAvatar;
