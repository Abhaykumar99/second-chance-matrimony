"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Profile, SearchFilters, User } from "@/types";
import { currentUserProfile } from "@/data/profiles";

interface AppState {
  // Auth
  user: User | null;
  isLoggedIn: boolean;
  currentProfile: Profile;

  // UI
  sidebarOpen: boolean;
  searchFilters: SearchFilters;
  shortlistedIds: string[];
  viewedProfileIds: string[];

  // Actions
  login: (user: User) => void;
  logout: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetSearchFilters: () => void;
  toggleShortlist: (profileId: string) => void;
  isShortlisted: (profileId: string) => boolean;
}

const defaultSearchFilters: SearchFilters = {
  lookingFor: "female",
  ageMin: 25,
  ageMax: 45,
  religion: "",
  caste: "",
  maritalStatus: "",
  hasChildren: "",
  education: "",
  occupation: "",
  location: "",
  heightMin: "",
  heightMax: "",
  diet: "",
  withPhoto: false,
  verifiedOnly: false,
};

const defaultUser: User = {
  id: "u1",
  name: "Rahul Sharma",
  email: "rahul.sharma@gmail.com",
  mobile: "+91 98765 43210",
  profileId: "current",
  plan: "basic",
  avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
  isLoggedIn: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      currentProfile: currentUserProfile,
      sidebarOpen: true,
      searchFilters: defaultSearchFilters,
      shortlistedIds: [],
      viewedProfileIds: [],

      login: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),

      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      setSearchFilters: (filters) =>
        set((state) => ({ searchFilters: { ...state.searchFilters, ...filters } })),
      resetSearchFilters: () => set({ searchFilters: defaultSearchFilters }),

      toggleShortlist: (profileId) =>
        set((state) => ({
          shortlistedIds: state.shortlistedIds.includes(profileId)
            ? state.shortlistedIds.filter((id) => id !== profileId)
            : [...state.shortlistedIds, profileId],
        })),

      isShortlisted: (profileId) => get().shortlistedIds.includes(profileId),
    }),
    {
      name: "scm-app-store",
      partialize: (state) => ({
        shortlistedIds: state.shortlistedIds,
        searchFilters: state.searchFilters,
      }),
    }
  )
);
