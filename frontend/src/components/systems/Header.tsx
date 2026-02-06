import { cn } from "@/lib/utils";

interface HeaderProps {
  children?: React.ReactNode;
  className?: string;
}

const Header = ({ children, className }: HeaderProps) => {
  return (
    <div
      className={cn(
        "fixed top-0 py-3 px-4 border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md w-full bg-slate-50/50 dark:bg-slate-950/50 flex items-center transition-smooth duration-300 gap-4 z-20",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Header;
