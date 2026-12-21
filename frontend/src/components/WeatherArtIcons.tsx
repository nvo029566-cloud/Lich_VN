"use client";

import React from "react";

export function WeatherArtIcon({
  icon,
  size = 32,
  className = "",
}: {
  icon: string;
  size?: number;
  className?: string;
}) {
  // Thunderstorm
  if (icon === "⛈️") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="lvStormCloud" x1="10" y1="10" x2="36" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E2E8F0" />
            <stop offset="1" stopColor="#64748B" />
          </linearGradient>
        </defs>
        <path
          d="M14 31H35C39.4 31 43 27.6 43 23.4C43 19.6 40 16.4 36.2 16C34.8 10.8 30 7 24.2 7C17.8 7 12.6 11.7 12 17.8C8.6 18.6 6 21.6 6 25.2C6 28.4 8.6 31 14 31Z"
          fill="url(#lvStormCloud)"
        />
        <path
          d="M25.5 26L20 35H25L22.5 43L31 32.5H25.8L28.5 26H25.5Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path d="M14 35L12.5 39M34 35L32.5 39" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  // Heavy / Regular Rain
  if (icon === "🌧️") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="lvRainCloud" x1="10" y1="8" x2="36" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8FAFC" />
            <stop offset="1" stopColor="#94A3B8" />
          </linearGradient>
        </defs>
        <path
          d="M14 30H35C39.4 30 43 26.6 43 22.4C43 18.6 40 15.4 36.2 15C34.8 9.8 30 6 24.2 6C17.8 6 12.6 10.7 12 16.8C8.6 17.6 6 20.6 6 24.2C6 27.4 8.6 30 14 30Z"
          fill="url(#lvRainCloud)"
        />
        <path
          d="M16 34L14 40M23.5 34L21.5 41.5M31 34L29 40"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Light Drizzle / Sun-Rain
  if (icon === "🌦️") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="17" cy="15" r="7" fill="#FBBF24" />
        <path
          d="M17 4V6.5M9 7L10.8 8.8M6 15H8.5M25 7L23.2 8.8"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15 31H35C39 31 42 28 42 24.2C42 20.8 39.4 18 36 17.6C34.6 13.2 30.6 10 25.8 10C20.4 10 16 14 15.4 19.2C12.4 19.9 10 22.4 10 25.5C10 28.6 12.2 31 15 31Z"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <path
          d="M18 35L16.5 39.5M25 35L23.5 40.5M32 35L30.5 39.5"
          stroke="#38BDF8"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Fog / Mist
  if (icon === "🌫️") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M13 26H35C38.8 26 42 23 42 19.2C42 15.8 39.4 13 36 12.6C34.6 8.2 30.6 5 25.8 5C20.4 5 16 9 15.4 14.2C12 14.9 9 17.4 9 20.8C9 23.8 10.8 26 13 26Z"
          fill="#E2E8F0"
        />
        <path
          d="M10 31.5H38M13 36.5H35M17 41.5H31"
          stroke="#94A3B8"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Overcast Clouds
  if (icon === "☁️") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="lvCloudMain" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <path
          d="M17 24H37C40.5 24 43 21.4 43 18.2C43 15.2 40.6 12.8 37.6 12.5C36.4 8.8 33 6 28.8 6C24.2 6 20.5 9.2 19.9 13.6C17.2 14.2 15 16.4 15 19.2C15 21.9 15.8 24 17 24Z"
          fill="#94A3B8"
          opacity="0.55"
        />
        <path
          d="M13 37H35C39.4 37 43 33.6 43 29.4C43 25.6 40 22.4 36.2 22C34.8 16.8 30 13 24.2 13C17.8 13 12.6 17.7 12 23.8C8.6 24.6 6 27.6 6 31.2C6 34.4 8.6 37 13 37Z"
          fill="url(#lvCloudMain)"
          stroke="#E2E8F0"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  // Clear Night Moon
  if (icon === "🌙") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M34.5 29.5C27 29.5 21 23.5 21 16C21 13.2 21.8 10.6 23.2 8.5C15.8 9.4 10 15.7 10 23.4C10 31.7 16.7 38.4 25 38.4C31.6 38.4 37.2 34.1 39.2 28.2C37.7 29 36.2 29.5 34.5 29.5Z"
          fill="#FDE047"
          stroke="#F59E0B"
          strokeWidth="1.2"
        />
        <circle cx="33" cy="13" r="1.8" fill="#FEF08A" />
        <circle cx="38" cy="19" r="1.3" fill="#FEF08A" />
      </svg>
    );
  }

  // Partly Cloudy
  if (icon === "⛅") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="lvPartSun" x1="10" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDE047" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="lvPartCloud" x1="12" y1="18" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="17" r="8" fill="url(#lvPartSun)" />
        <path
          d="M18 5V7.5M9.5 8.5L11.4 10.4M6 17H8.5M26.5 8.5L24.6 10.4"
          stroke="#FBBF24"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M15 37H35C39 37 42 34 42 30.2C42 26.8 39.4 24 36 23.6C34.6 19.2 30.6 16 25.8 16C20.4 16 16 20 15.4 25.2C12.4 25.9 10 28.4 10 31.5C10 34.6 12.2 37 15 37Z"
          fill="url(#lvPartCloud)"
          stroke="#E2E8F0"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  // Clear Sunny (default)
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="lvSunCore" cx="50%" cy="45%" r="55%">
          <stop stopColor="#FEF08A" />
          <stop offset="0.6" stopColor="#FBBF24" />
          <stop offset="1" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="10.5" fill="url(#lvSunCore)" />
      <path
        d="M24 5V9M24 39V43M5 24H9M39 24H43M10.6 10.6L13.5 13.5M34.5 34.5L37.4 37.4M37.4 10.6L34.5 13.5M13.5 34.5L10.6 37.4"
        stroke="#FDE047"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function parseMinutes(hhmm: string, fallback: number): number {
  const [h, m] = hhmm.split(":").map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return fallback;
  return h * 60 + m;
}

export function DaylightArcSvg({
  sunrise,
  sunset,
  observedAt,
}: {
  sunrise: string;
  sunset: string;
  observedAt?: string;
}) {
  const srMin = parseMinutes(sunrise, 380);
  const ssMin = parseMinutes(sunset, 1040);
  const nowMin = observedAt
    ? parseMinutes(observedAt, new Date().getHours() * 60 + new Date().getMinutes())
    : new Date().getHours() * 60 + new Date().getMinutes();

  const isDaytime = nowMin >= srMin && nowMin <= ssMin;
  const rawProgress = (nowMin - srMin) / Math.max(1, ssMin - srMin);
  const t = Math.max(0, Math.min(1, rawProgress));

  // Quadratic Bezier P0(14, 52), P1(70, 2), P2(126, 52)
  const x = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 70 + t * t * 126;
  const y = (1 - t) * (1 - t) * 52 + 2 * (1 - t) * t * 2 + t * t * 52;

  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="62" viewBox="0 0 140 62" fill="none" aria-hidden="true">
        <line x1="8" y1="52" x2="132" y2="52" stroke="rgba(253, 230, 138, 0.32)" strokeWidth="1" />
        <path
          d="M14 52 Q70 2 126 52"
          stroke="rgba(253, 230, 138, 0.35)"
          strokeWidth="1.8"
          strokeDasharray="3 3"
          fill="none"
        />
        {isDaytime && (
          <>
            <circle cx={x} cy={y} r="7.5" fill="rgba(253, 224, 71, 0.25)" />
            <circle cx={x} cy={y} r="4.2" fill="#FDE047" stroke="#FFFBEB" strokeWidth="1.2" />
          </>
        )}
        <circle cx="14" cy="52" r="2.2" fill="#F59E0B" />
        <circle cx="126" cy="52" r="2.2" fill="#F97316" />
      </svg>
      <div className="-mt-1 flex w-[136px] items-center justify-between text-[10px] font-bold text-[#FDE68A]/90">
        <span>Mọc {sunrise}</span>
        <span>Lặn {sunset}</span>
      </div>
    </div>
  );
}

export function WindCompassBadge({ windDir }: { windDir: string }) {
  const dirAngles: Record<string, number> = {
    "Gió Bắc": 0,
    "Gió Đông Bắc": 45,
    "Gió Đông": 90,
    "Gió Đông Nam": 135,
    "Gió Nam": 180,
    "Gió Tây Nam": 225,
    "Gió Tây": 270,
    "Gió Tây Bắc": 315,
  };
  const deg = dirAngles[windDir] ?? 0;
  return (
    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#FEF3C7]/90">
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        style={{ transform: `rotate(${deg}deg)` }}
        aria-hidden="true"
      >
        <path d="M8 2L11.5 13L8 10.6L4.5 13L8 2Z" fill="#FDE047" />
      </svg>
      <span>{windDir}</span>
    </span>
  );
}
