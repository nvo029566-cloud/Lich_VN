"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { apiFetch, HostProfile, UserAccount } from "@/lib/api";

interface AppContextValue {
  profile: HostProfile;
  user: UserAccount | null;
  authenticated: boolean;
  loadingProfile: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (v: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (v: boolean) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  updateProfile: (patch: Partial<HostProfile>) => Promise<void>;
  refreshSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
}

const DEFAULT_PROFILE: HostProfile = {
  id: "default",
  ownerName: "Nguyễn Văn An",
  spouseName: "Trần Thị Bình",
  birthYear: 1991,
  gender: "MALE",
  region: "TRUNG",
  roleInFamily: "Gia chủ",
  address: "Phường Dịch Vọng, Quận Cầu Giấy, TP. Hà Nội",
  uiSkin: "traditional",
  fontScale: 1.0,
};

const AppContext = createContext<AppContextValue | null>(null);

function getTodayStr(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<HostProfile>(DEFAULT_PROFILE);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(getTodayStr);

  const applyVisualPrefs = useCallback((p: HostProfile) => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-ui-skin", p.uiSkin || "traditional");
      document.documentElement.style.setProperty("--base-scale", String(p.fontScale || 1));
    }
  }, []);

  const refreshSession = useCallback(async () => {
    setLoadingProfile(true);
    try {
      const data = await apiFetch<{
        authenticated: boolean;
        user: UserAccount | null;
        profile: HostProfile | null;
      }>("/auth/me");
      setAuthenticated(data.authenticated);
      setUser(data.user);
      if (data.profile) {
        setProfile(data.profile);
        applyVisualPrefs(data.profile);
      }
    } catch {
      // Keep default profile if API is temporarily unreachable
    } finally {
      setLoadingProfile(false);
    }
  }, [applyVisualPrefs]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const updateProfile = useCallback(
    async (patch: Partial<HostProfile>) => {
      const optimistic = { ...profile, ...patch };
      setProfile(optimistic);
      applyVisualPrefs(optimistic);
      try {
        const res = await apiFetch<{ profile: HostProfile }>("/auth/profile", {
          method: "PUT",
          body: JSON.stringify(patch),
        });
        if (res.profile) {
          setProfile(res.profile);
          applyVisualPrefs(res.profile);
        }
      } catch (e) {
        console.error("Failed to save profile:", e);
      }
    },
    [profile, applyVisualPrefs]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await apiFetch<{ token: string; user: UserAccount; profile: HostProfile }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem("lv_token", res.token);
      setUser(res.user);
      setAuthenticated(true);
      if (res.profile) {
        setProfile(res.profile);
        applyVisualPrefs(res.profile);
      }
      setAuthModalOpen(false);
    },
    [applyVisualPrefs]
  );

  const register = useCallback(
    async (email: string, password: string, fullName: string) => {
      const res = await apiFetch<{ token: string; user: UserAccount; profile: HostProfile }>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, fullName }),
      });
      localStorage.setItem("lv_token", res.token);
      setUser(res.user);
      setAuthenticated(true);
      if (res.profile) {
        setProfile(res.profile);
        applyVisualPrefs(res.profile);
      }
      setAuthModalOpen(false);
    },
    [applyVisualPrefs]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("lv_token");
    setUser(null);
    setAuthenticated(false);
    refreshSession();
  }, [refreshSession]);

  return (
    <AppContext.Provider
      value={{
        profile,
        user,
        authenticated,
        loadingProfile,
        drawerOpen,
        setDrawerOpen,
        settingsOpen,
        setSettingsOpen,
        authModalOpen,
        setAuthModalOpen,
        selectedDate,
        setSelectedDate,
        updateProfile,
        refreshSession,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
