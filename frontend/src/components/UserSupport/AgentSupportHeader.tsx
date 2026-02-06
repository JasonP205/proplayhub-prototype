import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Ping from "../GeneralComp/Ping";
interface AgentSupportHeaderProps {
    name?: string;
}
const AgentSupportHeader = ({ name }: AgentSupportHeaderProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 relative">
        <FontAwesomeIcon
          icon={["fas", "headset"]}
          size={"lg"}
          className="w-6 h-6 text-blue-500"
        />
        <Ping color="green" className="absolute bottom-0.5 right-0.5"/>
      </div>
      <div className="flex flex-col">
        <h3 className="font-bold text-lg">{name} (Support)</h3>
        <span className="text-xs text-gray-500">Online</span>
      </div>
    </div>
  );
};

export default AgentSupportHeader;
