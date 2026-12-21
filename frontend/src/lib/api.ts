import { localApiFetch } from "./localApi";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";
const USE_REMOTE_API = process.env.NEXT_PUBLIC_USE_REMOTE_API === "true" && Boolean(API_BASE);

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("lv_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    let guestKey = localStorage.getItem("lv_guest_key");
    if (!guestKey) {
      guestKey = "default-guest";
      localStorage.setItem("lv_guest_key", guestKey);
    }
    headers["x-guest-key"] = guestKey;
  }
  return headers;
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  // 100% Standalone / Offline Mobile Engine (runs locally on Phone APK, PWA & Web with 0ms latency)
  if (!USE_REMOTE_API) {
    return localApiFetch<T>(path, options);
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...(options.headers || {}),
      },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Lỗi máy chủ (${res.status})`);
    }
    return data as T;
  } catch {
    // Seamless offline fallback if remote server is unreachable
    return localApiFetch<T>(path, options);
  }
}

export interface HostProfile {
  id: string;
  ownerName: string;
  spouseName: string;
  birthYear: number;
  gender: "MALE" | "FEMALE";
  region: "BAC" | "TRUNG" | "NAM";
  roleInFamily: string;
  address: string;
  uiSkin: "traditional" | "youth-jade" | "royal-hue";
  fontScale: number;
}

export interface UserAccount {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export interface FullDayCalendarInfo {
  solar: {
    date: string;
    day: number;
    month: number;
    year: number;
    weekdayIndex: number;
    weekdayName: string;
  };
  lunar: {
    day: number;
    month: number;
    year: number;
    isLeap: boolean;
    dayName: string;
    monthName: string;
    yearName: string;
    dayChi: string;
    dayChiHan: string;
    dayAnimal: string;
    napAm: { name: string; element: string };
  };
  currentHour: {
    timeStr: string;
    canChi: string;
    starName: string;
    isHoangDao: boolean;
  };
  dayStatus: {
    isHoangDao: boolean;
    starName: string;
    label: string;
  };
  tietKhi: {
    name: string;
    season: string;
    desc: string;
    advice: string;
  };
  gioHoangDao: Array<{ chiIndex: number; canChi: string; timeRange: string }>;
  truc: {
    name: string;
    hanNom?: string;
    quality: string;
    summary?: string;
    origin?: string;
    categories?: {
      work: string;
      love: string;
      travel: string;
      avoid: string;
    };
    good: string;
    bad: string;
    advice?: string;
    poem?: string;
    poemExplain?: string;
  };
  sao: {
    name: string;
    fullName?: string;
    quality: string;
    element: string;
    good: string;
    bad: string;
    exception?: string;
    poem?: string;
  };
  directions: { hyThan: string; taiThan: string };
  khongMinh: { name: string; quality: string; desc: string };
  lyThuanPhong: Array<{ slot: string; name: string; quality: string; desc: string }>;
  proverb: { quote: string; source: string };
  holidays: string[];
}
