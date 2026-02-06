import type { AuthorPost } from "@/types/handlePost";
import UserAvatar from "@/components/GeneralComp/UserAvatar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface ReelInforProps {
  author: AuthorPost;
  className?: string;
  desc: string;
}
const ReelInfor = ({ author, desc, className }: ReelInforProps) => {
  return (
    <div className={className}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2 items-center">
          <UserAvatar type="small" style="circle" user={author} />
          <div className="font-bold text-sm drop-shadow-md">
            {author.displayName}
          </div>
        </div>
        <p className="text-sm mt-2 text-white drop-shadow-md">{desc}</p>
        <div className="flex items-center gap-2 mt-4 opacity-80">
          <FontAwesomeIcon icon={["fas", "music"]} />
          <span className="text-xs overflow-hidden whitespace-nowrap w-40">
            {" "}
            Original Sound - ProPlayer
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReelInfor;
