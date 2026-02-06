import type { PollOption } from "@/types/handlePost";
import { useAuthStore } from "@/store/useAuthStore";
import { useSocialPageStore } from "@/store/useSocialPageStore";

interface PollOptionsProps {
  pollOptions: PollOption;
  totalVotes: number;
  pollId: string;
}

const PollOptions = ({ pollOptions, totalVotes, pollId }: PollOptionsProps) => {
    const votePercentage = totalVotes === 0 ? 0 : (pollOptions.votedBy ? (pollOptions.votedBy.length / totalVotes) * 100 : 0);
    const {loggedInUser : user} = useAuthStore();
    const hasVoted = pollOptions.votedBy?.some(vote => vote.userId === user?.id);
    const { voteInPoll } = useSocialPageStore();
    const handlePostVote = () => {
        voteInPoll(pollId, pollOptions.id);
    }
  return (
    <div className="relative mb-2 cursor-pointer">
      <div onClick={handlePostVote} className={`relative h-10 border rounded-md overflow-hidden ${hasVoted ? "border-rose-500/50": "border-gray-200 dark:border-slate-700"}`}>
        <div
          className={`absolute top-0 left-0 h-full ${hasVoted ? "bg-rose-500/40 dark:bg-rose-600/70":"bg-gray-200/70 dark:bg-slate-700"} transition-all duration-500`}
          style={{ width: `${votePercentage}%` }}
        ></div>
        <div className={`absolute inset-0 flex justify-between items-center px-4 ${hasVoted ? "text-rose-600 font-bold":""} text-gray-800 dark:text-gray-200`}>
          <span className="text-sm">{pollOptions.content}</span>
          <span className={`text-xs`}>{votePercentage.toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
};

export default PollOptions;
