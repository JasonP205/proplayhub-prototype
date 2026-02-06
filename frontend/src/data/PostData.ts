import type { Post } from "@/types/handlePost";
import { avatarUrl } from "./UrlSource";

export const PostData: Post[] = [
  {
    id: "post-1",
    author: { id: "001", displayName: "Wyatt", avatarUrl: avatarUrl.wyatt },
    content: "Just hit an insane Valorant clutch 🔥",
    timestamp: new Date("2026-01-19T14:30:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/43527/43527-720.mp4",
    isReported: false,
    likes: [{ userId: "001" }, { userId: "002" }, { userId: "003" }],
    comments: [
      {
        id: "comment-1",
        author: {
          id: "002",
          displayName: "Olivia",
          avatarUrl: avatarUrl.olivia,
        },
        content: "Amazing clutch!",
        timestamp: new Date("2026-01-19T15:00:00Z"),
      },
      {
        id: "comment-2",
        author: {
          id: "003",
          displayName: "Noah",
          avatarUrl: avatarUrl.noah,
        },
        content: "Well played!",
        timestamp: new Date("2026-01-19T15:30:00Z"),
      },
      {
        id: "comment-3",
        author: {
          id: "004",
          displayName: "Ava",
          avatarUrl: avatarUrl.ava,
        },
        content: "Incredible skills!",
        timestamp: new Date("2026-01-19T16:00:00Z"),
      },
    ],
  },
  {
    id: "post-2",
    author: { id: "002", displayName: "Olivia", avatarUrl: avatarUrl.olivia },
    content:
      "🏆 The champions of December are here! Check out who's dominating the Valorant ladder this month. Gear up like a pro at our shop!",
    timestamp: new Date("2026-01-20T10:15:00Z"),
    isSponsored: true,
    sponsoredElement: `<div class="mt-3 border border-rose-500/30 rounded-md overflow-hidden bg-linear-to-br from-white to-blue-50 dark:from-slate-900 dark:to-slate-800 shadow-md relative group">
                          <div class="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 absolute top-0 right-0 rounded-bl-lg z-10 shadow-sm">SPONSORED</div>
                            <div class="p-4 border-b border-rose-500/10 relative overflow-hidden">
                                <div class="absolute -right-6 -top-6 w-24 h-24 bg-rose-500/10 rounded-full blur-xl"></div>
                                <h4 class="font-bold text-rose-500 uppercase text-xs tracking-wider mb-1 flex items-center gap-2"><i class="fas fa-trophy"></i> Monthly Leaderboard</h4>
                                <h3 class="font-bold text-lg text-gray-900 dark:text-white">Valorant - December</h3>
                            </div>
                          <div class="p-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                              
                          <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
                              <div class="flex items-center gap-3">
                                  <span class="text-xl">🥇</span>
                                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" class="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 dark:border-slate-600">
                                  <div>
                                      <p class="font-bold text-sm text-gray-800 dark:text-gray-200">Demon1</p>
                                      <p class="text-xs text-gray-500 dark:text-gray-400">Radiant #1</p>
                                  </div>
                              </div>
                              <span class="font-bold text-rose-500 text-sm">1250 RR</span>
                          </div>
                      
                          <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
                              <div class="flex items-center gap-3">
                                  <span class="text-xl">🥈</span>
                                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Zack" class="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 dark:border-slate-600">
                                  <div>
                                      <p class="font-bold text-sm text-gray-800 dark:text-gray-200">TenZ</p>
                                      <p class="text-xs text-gray-500 dark:text-gray-400">Radiant #2</p>
                                  </div>
                              </div>
                              <span class="font-bold text-rose-500 text-sm">1210 RR</span>
                          </div>
                      
                          <div class="flex items-center justify-between p-3 ">
                              <div class="flex items-center gap-3">
                                  <span class="text-xl">🥉</span>
                                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Christopher" class="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 dark:border-slate-600">
                                  <div>
                                      <p class="font-bold text-sm text-gray-800 dark:text-gray-200">Aspas</p>
                                      <p class="text-xs text-gray-500 dark:text-gray-400">Radiant #3</p>
                                  </div>
                              </div>
                              <span class="font-bold text-rose-500 text-sm">1190 RR</span>
                          </div>
                      
                          </div>
                          <div class="p-3 bg-rose-500/5 text-center border-t border-rose-500/10">
                              <button class="text-rose-500 text-xs font-bold hover:underline flex items-center justify-center gap-1 w-full py-1">
                                  View Full Rankings &amp; Shop Skins <i class="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
                              </button>
                          </div>
                      </div>`,
    imageUrls: "https://images.unsplash.com/photo-1606813909355-aa78c9a22f44",
    isReported: false,
    comments: [
      {
        id: "comment-101",
        author: {
          id: "100",
          displayName: "Liam",
          avatarUrl: avatarUrl.liam,
        },
        content:
          "That clutch was insane, perfect decision-making under pressure 🔥",
        timestamp: new Date("2026-01-20T10:05:00Z"),
      },
      {
        id: "comment-102",
        author: {
          id: "101",
          displayName: "Sophia",
          avatarUrl: avatarUrl.sophia,
        },
        content:
          "Your aim is so clean, definitely looks like a high-rank player!",
        timestamp: new Date("2026-01-20T10:12:00Z"),
      },
      {
        id: "comment-103",
        author: {
          id: "102",
          displayName: "James",
          avatarUrl: avatarUrl.james,
        },
        content: "Perfect timing on abilities, that play was smooth!",
        timestamp: new Date("2026-01-20T10:20:00Z"),
      },
      {
        id: "comment-104",
        author: {
          id: "103",
          displayName: "Isabella",
          avatarUrl: avatarUrl.isabella,
        },
        content:
          "Having a teammate like this makes ranking up so much easier 🎮",
        timestamp: new Date("2026-01-20T10:28:00Z"),
      },
      {
        id: "comment-105",
        author: {
          id: "104",
          displayName: "Benjamin",
          avatarUrl: avatarUrl.benjamin,
        },
        content: "This is pure gaming highlight material, well played!",
        timestamp: new Date("2026-01-20T10:35:00Z"),
      },
    ],
  },
  {
    id: "post-3",
    author: { id: "003", displayName: "Noah", avatarUrl: avatarUrl.noah },
    content: "CS2 feels so smooth after the latest update",
    timestamp: new Date("2026-01-21T09:00:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/5444/5444-720.mp4",
    isReported: false,
    likes: [{ userId: "001" }, { userId: "002" }],
  },
  {
    id: "post-4",
    author: { id: "004", displayName: "Ava", avatarUrl: avatarUrl.ava },
    content: "Which FPS game do you enjoy the most?",
    timestamp: new Date("2026-01-21T11:00:00Z"),
    Poll: {
      id: "poll-1",
      question: "Your favorite FPS game?",
      createdAt: new Date("2026-01-21"),
      options: [
        {
          id: "opt-1",
          content: "Valorant",
          votedBy: [{ userId: "001" }, { userId: "002" }, { userId: "003" }],
        },
        {
          id: "opt-2",
          content: "CS2",
          votedBy: [{ userId: "004" }, { userId: "005" }, { userId: "006" }],
        },
        {
          id: "opt-3",
          content: "PUBG",
          votedBy: [{ userId: "007" }, { userId: "008" }],
        },
      ],
    },
    isReported: false,
  },
  {
    id: "post-5",
    author: { id: "005", displayName: "Liam", avatarUrl: avatarUrl.liam },
    content: "Late night gaming session hits different 🌙",
    timestamp: new Date("2026-01-22T20:00:00Z"),
    imageUrls: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf",
    isReported: false,
  },
  {
    id: "post-6",
    author: { id: "006", displayName: "Sophia", avatarUrl: avatarUrl.sophia },
    content: "Sponsored: Discover the next-gen console experience",
    timestamp: new Date("2026-01-23T08:00:00Z"),
    isSponsored: true,
    videoUrls: "https://assets.mixkit.co/videos/47140/47140-720.mp4",
    isReported: false,
    sponsoredElement: `
    <div class="mt-3 border border-blue-500/30 rounded-md overflow-hidden bg-linear-to-br from-white to-cyan-50 dark:from-slate-900 dark:to-slate-800 shadow-md relative group">
    <div class="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 absolute top-0 right-0 rounded-bl-lg z-10 shadow-sm">SPONSORED</div>
    <div class="p-4 border-b border-blue-500/10 relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
        <h4 class="font-bold text-blue-500 uppercase text-xs tracking-wider mb-1 flex items-center gap-2"><i class="fas fa-gamepad"></i> Next-Gen Experience</h4>
        <h3 class="font-bold text-lg text-gray-900 dark:text-white">Project Phoenix Console</h3>
    </div>
    <div class="p-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">⚡</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                    <i class="fas fa-microchip text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">8K Ray Tracing</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Native 8K Support</p>
                </div>
            </div>
            <span class="font-bold text-blue-500 text-sm">120 FPS</span>
        </div>
    
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">🎮</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-green-400 to-blue-500 flex items-center justify-center">
                    <i class="fas fa-bolt text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">Adaptive Haptics</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Immerseive Feedback</p>
                </div>
            </div>
            <span class="font-bold text-blue-500 text-sm">Zero Latency</span>
        </div>
    
        <div class="flex items-center justify-between p-3 ">
            <div class="flex items-center gap-3">
                <span class="text-xl">🎯</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                    <i class="fas fa-infinity text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">Backward Compatible</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">All Generations</p>
                </div>
            </div>
            <span class="font-bold text-blue-500 text-sm">10K+ Games</span>
        </div>
    
    </div>
    <div class="p-3 bg-blue-500/5 text-center border-t border-blue-500/10">
        <button class="text-blue-500 text-xs font-bold hover:underline flex items-center justify-center gap-1 w-full py-1">
            Pre-order Now & Get Exclusive Skin <i class="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
        </button>
    </div>
</div>`,
  },
  {
    id: "post-7",
    author: { id: "007", displayName: "James", avatarUrl: avatarUrl.james },
    content: "That sniper shot was pure luck 🎯",
    timestamp: new Date("2026-01-23T13:00:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/43540/43540-720.mp4",
    isReported: false,
    likes: [{ userId: "004" }, { userId: "005" }, { userId: "006" }],
  },
  {
    id: "post-8",
    author: {
      id: "u8",
      displayName: "Isabella",
      avatarUrl: avatarUrl.isabella,
    },
    content: "Do you prefer PC or Console gaming?",
    timestamp: new Date("2026-01-24T09:00:00Z"),
    Poll: {
      id: "poll-2",
      question: "PC or Console?",
      createdAt: new Date("2026-01-24"),
      options: [
        { id: "opt-4", content: "PC" },
        { id: "opt-5", content: "Console" },
      ],
    },
    isReported: false,
  },
  {
    id: "post-9",
    author: {
      id: "u9",
      displayName: "Benjamin",
      avatarUrl: avatarUrl.benjamin,
    },
    content: "Gaming setup progress so far 👀",
    timestamp: new Date("2026-01-25T18:00:00Z"),
    imageUrls: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68",
    isReported: false,
  },
  {
    id: "post-10",
    author: { id: "008", displayName: "Mia", avatarUrl: avatarUrl.mia },
    content: "This gameplay clip is so satisfying to watch",
    timestamp: new Date("2026-01-26T14:00:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/51609/51609-720.mp4",
    isReported: false,
  },
  {
    id: "post-11",
    author: { id: "009", displayName: "Elijah", avatarUrl: avatarUrl.elijah },
    content: "Sponsored: Boost your FPS with this gaming laptop",
    timestamp: new Date("2026-01-27T10:00:00Z"),
    isSponsored: true,
    imageUrls: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    isReported: false,
    sponsoredElement: `<div class="mt-3 border border-emerald-500/30 rounded-md overflow-hidden bg-linear-to-br from-white to-emerald-50 dark:from-slate-900 dark:to-slate-800 shadow-md relative group">
    <div class="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 absolute top-0 right-0 rounded-bl-lg z-10 shadow-sm">SPONSORED</div>
    <div class="p-4 border-b border-emerald-500/10 relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
        <h4 class="font-bold text-emerald-500 uppercase text-xs tracking-wider mb-1 flex items-center gap-2"><i class="fas fa-rocket"></i> Performance Beast</h4>
        <h3 class="font-bold text-lg text-gray-900 dark:text-white">Nexus Pro Gaming Laptop</h3>
    </div>
    <div class="p-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">🔥</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-emerald-400 to-cyan-500 flex items-center justify-center">
                    <i class="fas fa-snowflake text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">RTX 4090 Mobile</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">16GB GDDR6</p>
                </div>
            </div>
            <span class="font-bold text-emerald-500 text-sm">4.5 GHz</span>
        </div>
    
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">💻</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-amber-400 to-orange-500 flex items-center justify-center">
                    <i class="fas fa-tachometer-alt text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">240Hz Display</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">QHD Resolution</p>
                </div>
            </div>
            <span class="font-bold text-emerald-500 text-sm">1ms Response</span>
        </div>
    
        <div class="flex items-center justify-between p-3 ">
            <div class="flex items-center gap-3">
                <span class="text-xl">⚡</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-red-400 to-pink-500 flex items-center justify-center">
                    <i class="fas fa-battery-full text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">All-Day Battery</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Fast Charge 90W</p>
                </div>
            </div>
            <span class="font-bold text-emerald-500 text-sm">8+ Hours</span>
        </div>
    
    </div>
    <div class="p-3 bg-emerald-500/5 text-center border-t border-emerald-500/10">
        <button class="text-emerald-500 text-xs font-bold hover:underline flex items-center justify-center gap-1 w-full py-1">
            Shop Now & Get Free Gaming Mouse <i class="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
        </button>
    </div>
</div>`,
  },
  {
    id: "post-12",
    author: {
      id: "010",
      displayName: "Charlotte",
      avatarUrl: avatarUrl.charlotte,
    },
    content: "Which genre do you play the most?",
    timestamp: new Date("2026-01-27T15:00:00Z"),
    Poll: {
      id: "poll-3",
      question: "Favorite game genre?",
      createdAt: new Date("2026-01-27"),
      options: [
        { id: "opt-6", content: "FPS" },
        { id: "opt-7", content: "RPG" },
        { id: "opt-8", content: "MOBA" },
      ],
    },
    isReported: false,
  },
  {
    id: "post-13",
    author: { id: "011", displayName: "Lucas", avatarUrl: avatarUrl.lucas },
    content: "Nothing beats a clean ace 😎",
    timestamp: new Date("2026-01-28T20:00:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/45735/45735-720.mp4",
    isReported: false,
  },
  {
    id: "post-14",
    author: { id: "u14", displayName: "Amelia", avatarUrl: avatarUrl.amelia },
    content: "Relaxing with some casual games after work",
    timestamp: new Date("2026-01-29T21:00:00Z"),
    imageUrls:
      "https://plus.unsplash.com/premium_photo-1687854992749-e15cba89631d?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    isReported: false,
  },
  {
    id: "post-15",
    author: { id: "012", displayName: "Mason", avatarUrl: avatarUrl.mason },
    content: "Sponsored: The ultimate gaming mouse is finally here",
    timestamp: new Date("2026-01-30T09:00:00Z"),
    isSponsored: true,
    imageUrls: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    isReported: false,
    sponsoredElement: `<div class="mt-3 border border-purple-500/30 rounded-md overflow-hidden bg-linear-to-br from-white to-violet-50 dark:from-slate-900 dark:to-slate-800 shadow-md relative group">
    <div class="bg-purple-500 text-white text-[10px] font-bold px-2 py-1 absolute top-0 right-0 rounded-bl-lg z-10 shadow-sm">SPONSORED</div>
    <div class="p-4 border-b border-purple-500/10 relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full blur-xl"></div>
        <h4 class="font-bold text-purple-500 uppercase text-xs tracking-wider mb-1 flex items-center gap-2"><i class="fas fa-crosshairs"></i> Precision Master</h4>
        <h3 class="font-bold text-lg text-gray-900 dark:text-white">Apex Pro Wireless Mouse</h3>
    </div>
    <div class="p-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">🎯</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-purple-400 to-indigo-500 flex items-center justify-center">
                    <i class="fas fa-bullseye text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">26K DPI Sensor</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Optical Precision</p>
                </div>
            </div>
            <span class="font-bold text-purple-500 text-sm">0% Accel</span>
        </div>
    
        <div class="flex items-center justify-between p-3 border-b border-gray-100 dark:border-slate-700">
            <div class="flex items-center gap-3">
                <span class="text-xl">⚡</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-violet-400 to-purple-500 flex items-center justify-center">
                    <i class="fas fa-bolt text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">0.2ms Response</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Wireless Tech</p>
                </div>
            </div>
            <span class="font-bold text-purple-500 text-sm">1000Hz Polling</span>
        </div>
    
        <div class="flex items-center justify-between p-3 ">
            <div class="flex items-center gap-3">
                <span class="text-xl">🔋</span>
                <div class="w-10 h-10 rounded-full bg-linear-to-r from-pink-400 to-rose-500 flex items-center justify-center">
                    <i class="fas fa-weight-hanging text-white text-sm"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-800 dark:text-gray-200">Ultra-Lightweight</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Modular Design</p>
                </div>
            </div>
            <span class="font-bold text-purple-500 text-sm">49g</span>
        </div>
    
    </div>
    <div class="p-3 bg-purple-500/5 text-center border-t border-purple-500/10">
        <button class="text-purple-500 text-xs font-bold hover:underline flex items-center justify-center gap-1 w-full py-1">
            Buy Now & Get Mousepad Free <i class="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
        </button>
    </div>
</div>`,
  },
  {
    id: "post-16",
    author: { id: "013", displayName: "Harper", avatarUrl: avatarUrl.harper },
    content: "This boss fight took me 3 hours 😭",
    timestamp: new Date("2026-01-31T22:00:00Z"),
    isReported: false,
  },
  {
    id: "post-17",
    author: { id: "u17", displayName: "Wyatt", avatarUrl: avatarUrl.wyatt },
    content: "Clean headshots compilation",
    timestamp: new Date("2026-02-01T08:00:00Z"),
    videoUrls: "https://assets.mixkit.co/videos/40460/40460-720.mp4",
    isReported: false,
  },
  {
    id: "post-18",
    author: { id: "u18", displayName: "Olivia", avatarUrl: avatarUrl.olivia },
    content: "Do graphics really matter in games?",
    timestamp: new Date("2026-02-02T12:00:00Z"),
    Poll: {
      id: "poll-4",
      question: "Graphics vs Gameplay?",
      createdAt: new Date("2026-02-02"),
      options: [
        {
          id: "opt-9",
          content: "Graphics",
          votedBy: [{ userId: "001" }, { userId: "002" }, { userId: "003" }],
        },
        {
          id: "opt-10",
          content: "Gameplay",
          votedBy: [{ userId: "004" }, { userId: "005" }, { userId: "006" }],
        },
      ],
    },
    isReported: false,
  },
  {
    id: "post-19",
    author: { id: "014", displayName: "Noah", avatarUrl: avatarUrl.noah },
    content: "Chill gameplay before bedtime",
    timestamp: new Date("2026-02-03T23:00:00Z"),
    videoUrls:
      "https://video-previews.elements.envatousercontent.com/8d5d10dc-cdc7-40e0-955f-41153bad904f/watermarked_preview/watermarked_preview.mp4",
    isReported: false,
    comments: [
      {
        id: "comment-101",
        author: {
          id: "100",
          displayName: "Liam",
          avatarUrl: avatarUrl.liam,
        },
        content:
          "That clutch was insane, perfect decision-making under pressure 🔥",
        timestamp: new Date("2026-01-20T10:05:00Z"),
      },
      {
        id: "comment-102",
        author: {
          id: "101",
          displayName: "Sophia",
          avatarUrl: avatarUrl.sophia,
        },
        content:
          "Your aim is so clean, definitely looks like a high-rank player!",
        timestamp: new Date("2026-01-20T10:12:00Z"),
      },
      {
        id: "comment-103",
        author: {
          id: "102",
          displayName: "James",
          avatarUrl: avatarUrl.james,
        },
        content: "Perfect timing on abilities, that play was smooth!",
        timestamp: new Date("2026-01-20T10:20:00Z"),
      },
      {
        id: "comment-104",
        author: {
          id: "103",
          displayName: "Isabella",
          avatarUrl: avatarUrl.isabella,
        },
        content:
          "Having a teammate like this makes ranking up so much easier 🎮",
        timestamp: new Date("2026-01-20T10:28:00Z"),
      },
      {
        id: "comment-105",
        author: {
          id: "104",
          displayName: "Benjamin",
          avatarUrl: avatarUrl.benjamin,
        },
        content: "This is pure gaming highlight material, well played!",
        timestamp: new Date("2026-01-20T10:35:00Z"),
      },
    ],
  },
  {
    id: "post-20",
    author: { id: "015", displayName: "Ava", avatarUrl: avatarUrl.ava },
    content: "Gaming weekend plans are set 🎮",
    timestamp: new Date("2026-02-04T18:00:00Z"),
    imageUrls: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52",
    isReported: false,
  },
];
