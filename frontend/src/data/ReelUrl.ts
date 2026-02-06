import type { ReelUrlType } from "@/types/socialPage";
import { avatarUrl } from "./UrlSource";

export const ReelUrls: ReelUrlType[] = [
    {
        id: "reel1",
        url:"https://cdn.coverr.co/videos/coverr-waves-crashing-near-the-coast-4158/720p.mp4",
        desc: "Relaxing ocean waves crashing against the shore.",
        author: {
            id: "author1",
            displayName: "Ocean Lover",
            avatarUrl: avatarUrl.olivia
        },
        likeCount: "10K"
    },
    {
        id: "reel2",
        url:"https://cdn.coverr.co/videos/coverr-a-girl-searching-on-the-nft-marketplace-using-her-smartphone-and-laptop-1246/720p.mp4",
        author: {
            id: "author3",
            displayName: "Richard Kim",
            avatarUrl: avatarUrl.james
        },
        likeCount: "5K",
        desc: "Exploring the world of NFTs on mobile and laptop."
    },
    {
        id: "reel3",
        url: "https://cdn.coverr.co/videos/coverr-bubbles-on-the-street-3812/720p.mp4",
        author: {
            id: "author3",
            displayName: "Norchard Studio",
            avatarUrl: avatarUrl.lucas
        },
        desc: "Colorful bubbles floating through the city streets.",
        likeCount: "20K"
    },
    {
        id: "reel4",
        url: "https://cdn.coverr.co/videos/coverr-cars-on-the-highway-2993/720p.mp4",
        author: {
            id: "author4",
            displayName: "Isabella Green",
            avatarUrl: avatarUrl.isabella
        },
        likeCount: "12K",
        desc: "Fast-moving cars on a busy highway."
    },
    {
        id: "reel5",
        url: "https://cdn.coverr.co/videos/coverr-canoeing-in-the-lake-4550/720p.mp4",
        author: {
            id: "author5",
            displayName: "Liam Johnson",
            avatarUrl: avatarUrl.liam
        },
        likeCount: "8K",
        desc: "Peaceful canoeing on a serene lake."
    },
    {
        id: "reel6",
        url: "https://cdn.coverr.co/videos/user-ai-generation-SIuuYjGTjkNb/720p.mp4",
        author: {
            id: "author6",
            displayName: "Mia Wong",
            avatarUrl: avatarUrl.mia
        },
        likeCount: "15K",
        desc: "Stunning AI-generated visuals."
    }
]