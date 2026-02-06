import { useState } from "react";
import Header from "@/components/systems/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import Ping from "@/components/GeneralComp/Ping";
import FollowContent from "@/components/UserSocial/FollowContent";
import TrendingContent from "@/components/UserSocial/TrendingContent";
library.add(fas, far, fab);

const userHomePage = () => {
  const [activeTab, setActiveTab] = useState<"following" | "trending">(
    "following",
  );
  const tabs = [
    { label: "Following", value: "following" },
    { label: "Trending", value: "trending" },
  ];
  return (
    <div className="min-h-screen overflow-y-auto relative">
      <Header className={activeTab === "trending" ? "bg-transparent border-transparent dark:bg-transparent dark:border-transparent backdrop-blur-sm" : ""}>
        <button className=" text-rose-500 cursor-pointer w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 transition-smooth duration-300 flex items-center justify-center">
          <div className="relative">
            <FontAwesomeIcon icon={["fas", "bell"]} />
            <Ping isShowing={true} color="rose" className="top-0.5 right-0.5" />
          </div>
        </button>
        <div className="font-bold absolute left-1/2 -translate-x-1/2 flex gap-4 text-md">
          {/* <div className=""> */}
          {Object.values(tabs).map((tab) => (
            <button
              key={tab.value}
              onClick={() =>
                setActiveTab(tab.value as "following" | "trending")
              }
              className={`transition-smooth pb-1 duration-300 ${activeTab === tab.value ? "text-rose-500 border-b-2 border-rose-500" : "text-slate-500"}`}
            >
              {tab.label}
            </button>
          ))}
          {/* </div> */}
        </div>
      </Header>
      
      <div className="h-full">
        {activeTab === "following" ? <FollowContent /> : <TrendingContent />}
      </div>
      
    </div>
  );
};

export default userHomePage;
