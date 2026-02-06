import { ReelUrls } from "@/data/ReelUrl";
import { useRef, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ReelInfor from "./ReelInfor";
import UserAvatar from "../GeneralComp/UserAvatar";

const TrendingContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [heartList, setHeartList] = useState<number[]>([]);
  
  const heartVideo = (e: React.MouseEvent, index: number) => {
    e.stopPropagation(); // Ngăn event bubble lên parent
    const isHearted = heartList.includes(index);
    if (!isHearted) {
      setHeartList([...heartList, index]);
    } else {
      setHeartList(heartList.filter((i) => i !== index));
    }
  };

  useEffect(() => {
    const options = {
      root: containerRef.current,
      rootMargin: "0px",
      threshold: 0.7, // 70% visible để trigger
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        const index = videoRefs.current.indexOf(video);

        if (entry.isIntersecting) {
          setCurrentIndex(index);
          setIsPaused(false);
          video.currentTime = 0;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, options);

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  const handleVideoClick = (index: number) => {
    const video = videoRefs.current[index];
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
    >
      {ReelUrls.map((reel, index) => (
        <div
          key={reel.id}
          className="relative h-screen w-full snap-start snap-always bg-black"
          onClick={() => handleVideoClick(index)}
        >
          <video
            ref={(el) => {
              videoRefs.current[index] = el;
            }}
            src={reel.url}
            controls={false}
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Play icon overlay khi pause */}
          {isPaused && currentIndex === index && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-20 h-20 bg-black/50 rounded-full flex items-center justify-center">
                <FontAwesomeIcon
                  icon={["fas", "play"]}
                  className="text-white text-3xl ml-1"
                />
              </div>
            </div>
          )}
          <div className="absolute top-0 h-screen w-screen bg-linear-to-b from-transparent via-transparent to-black/80" />
          {/* Reel info */}
          <div className="absolute flex w-full min-h-40 justify-around bottom-25 left-1/2 -translate-x-1/2 right-16 text-white z-5">
            <ReelInfor
              className="self-end min-w-82.5"
              author={reel.author!}
              desc={reel.desc}
            />

            <div className="flex flex-col items-center justify-between gap-3">
              <div className="flex flex-col items-center justify-center gap-1">
                <div
                  className={`rounded-full w-12 h-12 flex backdrop-blur-sm items-center justify-center cursor-pointer transition-all duration-200 active:scale-125 active:rotate-12 ${heartList.includes(index) ? "bg-rose-500/10" : "bg-slate-500/10"}`}
                  onClick={(e) => heartVideo(e, index)}
                >
                  <FontAwesomeIcon
                    icon={["fas", "heart"]}
                    size={"lg"}
                    className={`transition-all duration-300 ${heartList.includes(index) ? "text-rose-500 scale-110" : "text-white scale-100"}`}
                  />
                </div>
                <span className="text-white text-sm font-semibold">
                  {reel.likeCount}
                </span>
              </div>
              <div className="">
                <UserAvatar
                  className="animate-spin duration-150"
                  type="small"
                  style="circle"
                  user={reel.author!}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrendingContent;
