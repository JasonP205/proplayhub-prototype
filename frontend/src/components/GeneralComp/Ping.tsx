import {cn} from "@/lib/utils";

interface PingProps {
    color: "rose" | "green" | "blue" | "yellow";
    className?: string;
    isShowing?: boolean;
}
const Ping = ({ color, className, isShowing = true }: PingProps) => {
    let bgColor = "";
    switch(color) {
        case "rose":
            bgColor += " bg-rose-500 ";
            break;
        case "green":
            bgColor += " bg-green-500 ";
            break;
        case "blue":
            bgColor += " bg-blue-500 ";
            break;
        case "yellow":
            bgColor += " bg-yellow-500 ";
            break;
    }
  if (!isShowing) return null;
  return (
    <div className={cn("absolute rounded-full size-1.5 ring-3 ring-slate-100 dark:ring-slate-800", bgColor, className)}></div>
  )
}

export default Ping