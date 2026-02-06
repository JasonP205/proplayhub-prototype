import { cn } from "@/lib/utils";
import type { IconName } from "@fortawesome/fontawesome-svg-core";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);

interface UserNavigationProps {
  className?: string;
}

const UserNavigation = ({ className }: UserNavigationProps) => {
  const { pathname } = useLocation();
  const data = {
    home: {
      icon: "home",
      label: "Home",
      href: "/user/home",
    },
    support: {
      icon: "headset",
      label: "Support",
      href: "/user/support",
    },
    store: {
      icon: "store",
      label: "Store",
      href: "/user/store",
    },
    history: {
      icon: "clock-rotate-left",
      label: "History",
      href: "/user/history",
    },
    profile: {
      icon: "user-astronaut",
      label: "Profile",
      href: "/user/profile",
    },
  };
  const navigate = useNavigate();
  const handleOpen = (href: string) => {
    navigate(href);
  };
  return (
    <div
      className={cn(
        "fixed bottom-0 border-t border-slate-200/50 dark:border-slate-800 w-full bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-center gap-4 backdrop-blur-md pb-[env(safe-area-inset-bottom)] pt-2 z-50",
        className,
      )}
    >
      {Object.values(data).map((item, key) => (
        <div
          onClick={() => handleOpen(item.href)}
          key={key}
          className={`flex flex-col items-center gap-1 dark:hover:bg-slate-800 w-15 cursor-pointer transition-smooth duration-300 ${pathname === item.href ? "text-rose-500" : "text-slate-500"} ${
            item.icon === "store" 
              ? "relative justify-center text-center shadow-lg -top-8 bg-rose-500 backdrop-blur-2xl rounded-full text-white w-15 h-15 dark:hover:bg-red-600" 
              : ""
          }`}
        >
          <div>
            <FontAwesomeIcon
              size={"xl"}
              icon={["fas", item.icon as IconName]}
            />
          </div>
          {item.icon !== "store" && (
            <span className="text-xs">{item.label}</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default UserNavigation;
