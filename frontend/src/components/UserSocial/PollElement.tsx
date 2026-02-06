import type { Poll } from "@/types/handlePost";
import PollOptions from "./PollOptions";

interface PollProps {
  poll: Poll;
}

const PollElement = ({ poll }: PollProps) => {
  let totalVotes = 0;
  poll.options.forEach(option => {
    if (option.votedBy) {
      totalVotes += option.votedBy.length;
    }
  });
  return (
    <div className="mt-3 p-4 border border-gray-100 dark:border-slate-800 rounded-md bg-white dark:bg-slate-900 shadow-sm">
        <p className="font-bold mb-3 text-sm">{poll.question}</p>
        <div>
          {poll.options.map((option) => (
            <PollOptions key={option.id} pollOptions={option} totalVotes={totalVotes} pollId={poll.id} />
          ))}
        </div>
    </div>
  );
};

export default PollElement;
