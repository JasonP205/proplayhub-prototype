import PlayBotAvatar from "./PlayBotAvatar";

const PlayBotHeader = () => {
  return (
    <div className="flex items-center gap-3">
      <PlayBotAvatar />
      <div className="flex flex-col">
        <h3 className="font-bold text-lg">ProPlay Bot</h3>
        <span className="text-xs text-gray-500">Automated Support</span>
      </div>
    </div>
  );
};

export default PlayBotHeader;
