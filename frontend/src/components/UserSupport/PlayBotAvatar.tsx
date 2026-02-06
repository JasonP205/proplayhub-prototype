import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
const PlayBotAvatar = () => {
  return (
    <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 relative">
        <FontAwesomeIcon
          icon={["fas", "robot"]}
          size={"lg"}
          className="w-6 h-6 text-rose-500"
        />
      </div>
  )
}

export default PlayBotAvatar