import type { User } from "@/types/store";
import UserAvatar from "../GeneralComp/UserAvatar";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);
import SelectImage from "./SelectImage";
import SelectVideo from "./SelectVideo";
import { useHandlePostStore } from "@/store/useHandlePostStore";
import { pltoast } from "@/lib/pl-toast";
import { v4 as uuidv4 } from "uuid";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import CreatePoll from "./CreatePoll";
import { videosUrl } from "@/data/UrlSource";
import type { AuthorPost, Post } from "@/types/handlePost";
import { useSocialPageStore } from "@/store/useSocialPageStore";
//import { useSarahStore } from "@/store/useSarahStore";

interface CreatePostProps {
  user: User | null;
}

const CreatePost = ({ user }: CreatePostProps) => {
  const [openDrawerPhoto, setOpenDrawerPhoto] = useState(false);
  const [openDrawerVideo, setOpenDrawerVideo] = useState(false);
  const [openDrawerPoll, setOpenDrawerPoll] = useState(false);

  // const { onCall } = useSarahStore();

  const {
    postContent,
    setPostContent,
    selectedImgIndex,
    selectedImgUrl,
    selectedVideoIndex,
    resetSelections,
    Poll,
    setPoll,
  } = useHandlePostStore();
  const { createPost } = useSocialPageStore();
  const [selectTab, setSelectTab] = useState<
    "photos" | "videos" | "poll" | null
  >(null);

  const handlePostChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPostContent(e.target.value);
  };

  const handleUploadPost = async () => {
    if (postContent.trim() === "") {
      pltoast.error("Create some content first!!");
      return;
    }
    const author: AuthorPost = {
      id: user!.id,
      username: user!.username,
      displayName: user!.displayName,
      avatarUrl: user!.avatarUrl,
    };
    let newPost: Post;
    if (selectedImgIndex !== null) {
      newPost = {
        id: uuidv4() as string,
        content: postContent,
        author,
        timestamp: new Date(),
        imageUrls: selectedImgUrl,
        isReported: false,
      };
    } else if (selectedVideoIndex !== null) {
      newPost = {
        id: uuidv4() as string,
        content: postContent,
        author,
        timestamp: new Date(),
        videoUrls: Object.values(videosUrl)[selectedVideoIndex],
        isReported: false,
      };
    } else if (Poll !== null) {
      newPost = {
        id: uuidv4() as string,
        content: postContent,
        author,
        timestamp: new Date(),
        Poll,
        isReported: false,
      };
    } else {
      newPost = {
        id: uuidv4() as string,
        content: postContent,
        author,
        timestamp: new Date(),
        isReported: false,
      };
    }
    // Here, you would typically send `newPost` to your backend or update your state/store.
    console.log("New Post Created:", newPost);
    createPost(newPost);
    pltoast.success("Post uploaded successfully!");

    // await onCall(postContent);

    // Reset the form
    setPostContent("");
    resetSelections();
    setPoll(null);
  };

  const handlePollRemoval = () => {
    setPoll(null);
  };

  return (
    <>
      <div className="w-full p-4 mb-2 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex gap-3">
          <UserAvatar
            type="small"
            style="circle"
            user={user!}
            className="inline-block"
          />
          <div className="flex-1">
            <textarea
              onChange={handlePostChange}
              id="new-post-content"
              rows={2}
              placeholder="What's on your mind, gamer?"
              className="w-full bg-transparent border-none ring-0 text-sm resize-none pt-2 placeholder-slate-400 dark:text-white"
              value={postContent}
            ></textarea>

            {selectedImgIndex !== null && (
              <div className="mt-2 relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                <img
                  className="w-full h-full object-cover"
                  src={selectedImgUrl}
                  alt="selected-media"
                />
                <FontAwesomeIcon
                  icon={["fas", "times"]}
                  size={"sm"}
                  className="text-white w-6.25 h-6.25 p-1 rounded-full backdrop-blur-md absolute top-2 right-2 cursor-pointer"
                  onClick={() => {
                    resetSelections();
                  }}
                />
              </div>
            )}

            {selectedVideoIndex !== null && (
              <div className="mt-2 relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                <video
                  src={Object.values(videosUrl)[selectedVideoIndex]}
                  className="w-full h-full object-cover video-control-hidden"
                  controls
                  autoPlay
                  loop
                />
                <FontAwesomeIcon
                  icon={["fas", "times"]}
                  size={"sm"}
                  className="text-white w-6.25 h-6.25 p-1 rounded-full backdrop-blur-md absolute top-2 right-2 cursor-pointer"
                  onClick={() => {
                    resetSelections();
                  }}
                />
              </div>
            )}

            {Poll && (
              <div className="mt-2 p-3 border border-slate-200 dark:border-white/10 rounded-lg bg-slate-50 dark:bg-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-rose-600">
                    POLL
                  </span>
                  <button
                    onClick={handlePollRemoval}
                    className="text-xs text-rose-500 hover:text-rose-700 font-bold"
                  >
                    <FontAwesomeIcon size={"lg"} icon={["fas", "times"]} />
                  </button>
                </div>
                <div>
                  <div className="font-bold text-sm mb-2 dark:text-white">
                    {Poll.question}
                  </div>
                  <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 ml-4 list-disc">
                    {Poll.options.map((option) => (
                      <li key={option.id}>{option.content}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="text-slate-400 items-center justify-center  flex gap-4">
            {/* Photo */}
            <Drawer
              open={openDrawerPhoto}
              onOpenChange={(open) => {
                setOpenDrawerPhoto(open);
                if (!open) {
                  setSelectTab(null);
                } // 👈 click ra ngoài là reset
              }}
            >
              <DrawerTrigger
                onClick={() => {
                  setSelectTab("photos");
                  setOpenDrawerPhoto(true);
                }}
              >
                <FontAwesomeIcon
                  size={"lg"}
                  icon={["fas", "image"]}
                  className={`cursor-pointer hover:text-rose-500 transition-smooth duration-300 ${selectTab === "photos" ? "text-rose-500" : ""}`}
                />
              </DrawerTrigger>
              <DrawerContent>
                <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                  <DrawerTitle className="font-bold text-lg dark:text-white">
                    Select Media
                  </DrawerTitle>
                  <DrawerClose>
                    <FontAwesomeIcon
                      size={"lg"}
                      className="text-slate-500 cursor-pointer"
                      icon={["fas", "times"]}
                      onClick={() => {
                        setSelectTab(null);
                      }}
                    />
                  </DrawerClose>
                </div>
                <div className="p-4 flex gap-2 w-full">
                  <button
                    className={`font-bold flex-1 text-sm rounded-md py-2 transition-smooth duration-300 ${selectTab === "photos" ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-slate-800"}`}
                    onClick={() => {
                      setSelectTab("photos");
                      resetSelections();
                    }}
                  >
                    Photos
                  </button>
                  <button
                    className={`font-bold flex-1 text-sm rounded-md py-2 transition-smooth duration-300 ${selectTab === "videos" ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-slate-800"}`}
                    onClick={() => {
                      setSelectTab("videos");
                      resetSelections();
                    }}
                  >
                    Videos
                  </button>
                </div>
                {selectTab === "photos" && <SelectImage />}
                {selectTab === "videos" && <SelectVideo />}
              </DrawerContent>
            </Drawer>
            {/* Video */}
            <Drawer
              open={openDrawerVideo}
              onOpenChange={(open) => {
                setOpenDrawerVideo(open);
                if (!open) {
                  setSelectTab(null);
                } // 👈 click ra ngoài là reset
              }}
            >
              <DrawerTrigger
                onClick={() => {
                  setSelectTab("videos");
                  setOpenDrawerVideo(true);
                }}
              >
                <FontAwesomeIcon
                  size={"lg"}
                  icon={["fas", "video"]}
                  className={`cursor-pointer hover:text-rose-500 transition-smooth duration-300 ${selectTab === "videos" ? "text-rose-500" : ""}`}
                />
              </DrawerTrigger>
              <DrawerContent>
                <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                  <DrawerTitle className="font-bold text-lg dark:text-white">
                    Select Media
                  </DrawerTitle>
                  <DrawerClose>
                    <FontAwesomeIcon
                      size={"lg"}
                      className="text-slate-500 cursor-pointer"
                      icon={["fas", "times"]}
                      onClick={() => {
                        setSelectTab(null);
                      }}
                    />
                  </DrawerClose>
                </div>
                <div className="p-4 flex gap-2 w-full">
                  <button
                    className={`font-bold flex-1 text-sm rounded-md py-2 transition-smooth duration-300 ${selectTab === "photos" ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-slate-800"}`}
                    onClick={() => {
                      setSelectTab("photos");
                      resetSelections();
                    }}
                  >
                    Photos
                  </button>
                  <button
                    className={`font-bold flex-1 text-sm rounded-md py-2 transition-smooth duration-300 ${selectTab === "videos" ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-slate-800"}`}
                    onClick={() => {
                      setSelectTab("videos");
                      resetSelections();
                    }}
                  >
                    Videos
                  </button>
                </div>
                {selectTab === "photos" && <SelectImage />}
                {selectTab === "videos" && <SelectVideo />}
              </DrawerContent>
            </Drawer>
            {/* Poll */}
            <Drawer
              open={openDrawerPoll}
              onOpenChange={(open) => {
                setOpenDrawerPoll(open);
                if (!open) {
                  setSelectTab(null);
                }
              }}
            >
              <DrawerTrigger
                onClick={() => {
                  setSelectTab("poll");
                  setOpenDrawerPoll(true);
                }}
              >
                <FontAwesomeIcon
                  size={"lg"}
                  icon={["fas", "chart-bar"]}
                  className={`cursor-pointer hover:text-rose-500 transition-smooth duration-300 ${selectTab === "poll" ? "text-rose-500" : ""}`}
                />
              </DrawerTrigger>
              <DrawerContent>
                <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                  <DrawerTitle className="font-bold text-lg dark:text-white">
                    Create Poll
                  </DrawerTitle>
                  <DrawerClose>
                    <FontAwesomeIcon
                      size={"lg"}
                      className="text-slate-500 cursor-pointer"
                      icon={["fas", "times"]}
                      onClick={() => {
                        setSelectTab(null);
                        resetSelections();
                      }}
                    />
                  </DrawerClose>
                </div>
                <CreatePoll />
              </DrawerContent>
            </Drawer>
          </div>
          <div>
            <button
              onClick={handleUploadPost}
              className="bg-rose-500 text-white text-xs font-bold px-4 py-2 rounded-full hover:brightness-110 transition-all shadow-lg shadow-rose-500/20"
            >
            Post
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreatePost;
