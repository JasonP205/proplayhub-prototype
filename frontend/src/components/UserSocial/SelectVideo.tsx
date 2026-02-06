import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { videosUrl } from "@/data/UrlSource";
import { useHandlePostStore } from "@/store/useHandlePostStore";
const SelectVideo = () => {
  const { selectedVideoIndex, setSelectedVideoIndex } = useHandlePostStore();

  return (
    <div className="grid grid-cols-3 gap-3 p-3 min-h-103 max-h-120 overflow-y-auto">
      {Object.values(videosUrl).map((src, i) => {
        const isActive = selectedVideoIndex === i;
        return (
          <div
            key={i}
            className={`relative aspect-square rounded-xl overflow-hidden bg-black cursor-pointer group ${selectedVideoIndex === i ? "ring-2 ring-rose-500" : ""}`}
            onClick={() => setSelectedVideoIndex(i)}
          >
            <video
              src={src}
              muted
              preload="metadata"
              playsInline
              className="w-full h-full object-cover"
              onLoadedMetadata={(e) => {
                e.currentTarget.currentTime = 0;
                e.currentTarget.pause();
              }}
            />
            {/* Check icon */}
            {isActive && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                <FontAwesomeIcon icon={["fas", "check"]} />
              </div>
            )}
            {/* overlay play */}
            <div className="absolute inset-0 flex items-center justify-center transition-smooth duration-300">
              <div className="size-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-xl">
                <FontAwesomeIcon
                  className="text-white"
                  icon={["fas", "play"]}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SelectVideo;
