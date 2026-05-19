"use client";
import React, { useState, useEffect } from "react";
import { GitHubCalendar } from "react-github-calendar";
import {
  Calendar,
  Flame,
  Trophy,
  GitCommit,
  Github,
  Search,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Press_Start_2P, Zen_Dots } from "next/font/google";
import { useTheme } from "next-themes";

const pressStartFont = Press_Start_2P({ subsets: ["latin"], weight: "400" });
const zenDots = Zen_Dots({ subsets: ["latin"], weight: "400" });

const cache = {
  data: {},
  set: function(key, value, ttl = 15 * 60 * 1000) { 
    const now = new Date();
    const item = {
      value: value,
      expiry: now.getTime() + ttl,
    };
    this.data[key] = item;
    try {
      const storageKey = 'github-streak-cache';
      const existingCache = localStorage.getItem(storageKey);
      const parsedCache = existingCache ? JSON.parse(existingCache) : {};
      parsedCache[key] = item;
      localStorage.setItem(storageKey, JSON.stringify(parsedCache));
    } catch (e) {
      console.log("Could not store in localStorage", e);
    }
  },
  get: function(key) {
    const now = new Date();
    if (this.data[key] && this.data[key].expiry > now.getTime()) {
      return this.data[key].value;
    }
    try {
      const cached = localStorage.getItem('github-streak-cache');
      if (cached) {
        const parsedCache = JSON.parse(cached);
        if (parsedCache[key] && parsedCache[key].expiry > now.getTime()) {
          this.data[key] = parsedCache[key];
          return parsedCache[key].value;
        }
      }
    } catch (e) {
      console.log("Error reading from localStorage", e);
    }
    return null;
  }
};

const Streaks = ({
  initialUsername = "kakerublaze",
  className = "",
}) => {
  const [username, setUsername] = useState(initialUsername);
  const [inputUsername, setInputUsername] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { theme } = useTheme();
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    totalContributions: 0,
    loading: true,
    lastUpdated: new Date(),
  });

  const getHeaders = () => {
    const headers = {
      'Accept': 'application/vnd.github.v3+json'
    };
    if (process.env.NEXT_PUBLIC_GITHUB_TOKEN) {
      headers['Authorization'] = `token ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`;
    }
    return headers;
  };

  const fetchGitHubData = async (user) => {
    const cacheKey = `github-streak-v2-${user}`;
    const cachedData = cache.get(cacheKey);
    
    if (cachedData) {
      setStreakData({
        ...cachedData,
        loading: false,
        lastUpdated: new Date(cachedData.timestamp)
      });
      return;
    }
    
    try {
      setStreakData((prev) => ({ ...prev, loading: true }));

      // Fetch user data for stars
      const userResponse = await fetch(`https://api.github.com/users/${user}`, {
        headers: getHeaders()
      });
      
      if (!userResponse.ok) {
        throw new Error(userResponse.status === 404 ? "User not found" : "API error");
      }
      
      // Fetch repos for stars calculation
      const reposResponse = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
        headers: getHeaders()
      });
      
      const reposData = await reposResponse.json();
      const totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);

      // Fetch events for streak calculation (simplified)
      const eventsResponse = await fetch(`https://api.github.com/users/${user}/events/public?per_page=100`, {
        headers: getHeaders()
      });
      const eventsData = await eventsResponse.json();
      
      const commitDates = new Set();
      eventsData.forEach((event) => {
        if (event.type === "PushEvent") {
          const dateString = new Date(event.created_at).toISOString().split('T')[0];
          commitDates.add(dateString);
        }
      });
      
      const sortedDates = Array.from(commitDates).sort();
      let currentStreak = 0;
      let longestStreak = 0;
      
      if (sortedDates.length > 0) {
        // Current streak
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        let checkDate = commitDates.has(today) ? today : (commitDates.has(yesterday) ? yesterday : null);
        
        if (checkDate) {
          let date = new Date(checkDate);
          while (commitDates.has(date.toISOString().split('T')[0])) {
            currentStreak++;
            date.setDate(date.getDate() - 1);
          }
        }

        // Longest streak
        let tempStreak = 1;
        for (let i = 1; i < sortedDates.length; i++) {
          const prev = new Date(sortedDates[i-1]);
          const curr = new Date(sortedDates[i]);
          const diff = (curr - prev) / (1000 * 60 * 60 * 24);
          if (diff === 1) {
            tempStreak++;
          } else {
            longestStreak = Math.max(longestStreak, tempStreak);
            tempStreak = 1;
          }
        }
        longestStreak = Math.max(longestStreak, tempStreak);
      }

      const result = {
        currentStreak,
        longestStreak,
        totalContributions: totalStars,
        loading: false,
        timestamp: new Date().getTime(),
        error: null
      };

      cache.set(cacheKey, result);
      setStreakData({ ...result, lastUpdated: new Date() });
    } catch (error) {
      console.error("Error fetching GitHub data:", error);
      setStreakData({ ...streakData, loading: false, error: error.message });
    }
  };

  useEffect(() => {
    fetchGitHubData(username);
  }, [username]);

  const handleUsernameSubmit = (e) => {
    e.preventDefault();
    if (inputUsername.trim()) {
      setUsername(inputUsername.trim());
      setIsDialogOpen(false);
    }
  };

  return (
    <div className={`${pressStartFont.className} relative m-auto w-full max-w-[calc(100vw-3rem)] md:max-w-4xl overflow-hidden border-4 border-black font-mono shadow-[4px_4px_0px_0px_rgba(128,128,128,0.8)] md:shadow-[8px_8px_0px_0px_rgba(128,128,128,0.8)] dark:border-white ${className} min-w-0`}>
      {/* Header */}
      <div className="relative z-0 border-b-4 border-black dark:border-white p-4 text-black dark:text-white">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <h2 className="flex items-center font-black uppercase tracking-tight text-sm md:text-base">
            <Calendar size={20} className="mr-2" />
            <span>YEARLY ACTIVITY</span>
          </h2>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className={`h-8 ${zenDots.className} border-2 border-black dark:border-white text-black dark:text-white`}>
                <Search size={14} className="mr-1" />
                <span>@{username}</span>
              </Button>
            </DialogTrigger>
            <DialogContent className={`border-4 border-black ${pressStartFont.className} dark:border-white text-black dark:text-white`}>
              <DialogHeader>
                <DialogTitle>GITHUB STATS</DialogTitle>
                <DialogDescription className="text-xs">Enter username to view yearly activity.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleUsernameSubmit} className="space-y-4 pt-4">
                <Input
                  placeholder="GitHub username"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  className="border-2 border-black dark:border-white text-xs"
                />
                <Button type="submit" className="w-full border-2 border-black dark:border-white">VIEW STATS</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {streakData.loading ? (
          <div className="flex h-48 items-center justify-center animate-pulse">LOADING...</div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="flex flex-col items-center border-2 border-black dark:border-white p-2">
                <Flame size={16} className="mb-1" />
                <span className="text-xl md:text-2xl font-black">{streakData.currentStreak}</span>
                <span className="text-[8px] md:text-[10px] uppercase">Streak</span>
              </div>
              <div className="flex flex-col items-center border-2 border-black dark:border-white p-2">
                <Trophy size={16} className="mb-1" />
                <span className="text-xl md:text-2xl font-black">{streakData.longestStreak}</span>
                <span className="text-[8px] md:text-[10px] uppercase">Best</span>
              </div>
              <div className="flex flex-col items-center border-2 border-black dark:border-white p-2">
                <GitCommit size={16} className="mb-1" />
                <span className="text-xl md:text-2xl font-black">{streakData.totalContributions}</span>
                <span className="text-[8px] md:text-[10px] uppercase">Stars</span>
              </div>
            </div>

            <div className="w-full max-w-full min-w-0 bg-white/5 dark:bg-black/20 p-4 border-2 border-black dark:border-white overflow-x-auto custom-scrollbar">
              <div className="min-w-[700px] flex justify-center">
                <GitHubCalendar 
                  username={username}
                  fontSize={12}
                  blockSize={12}
                  blockMargin={4}
                  colorScheme={theme === 'dark' ? 'dark' : 'light'}
                  theme={{
                    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
                    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t-4 border-black dark:border-white p-2 text-[8px] font-bold uppercase flex justify-between">
        <span>LAST UPDATED: {streakData.lastUpdated.toLocaleTimeString()}</span>
        <div className="flex items-center"><Github size={10} className="mr-1" /><span>STATS</span></div>
      </div>
    </div>
  );
};

export default Streaks;