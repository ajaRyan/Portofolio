"use client";

import React, { useState } from "react";
import Image from "next/image";

interface TechLogoProps {
  id: string;
  name: string;
  className?: string;
  iconPath?: string;
}

// Built-in mapping from skill IDs to local icons provided in /icons
const LOCAL_ICON_MAP: Record<string, string> = {
  csharp: "/icons/csharp.png",
  "c#": "/icons/csharp.png",
  html: "/icons/HTML.png",
  css: "/icons/CSS.png",
  javascript: "/icons/JS.png",
  js: "/icons/JS.png",
  tailwind: "/icons/Tailwind.png",
  aspnet: "/icons/ASPNET.png",
  "asp-net": "/icons/ASPNET.png",
  "dotnet-framework": "/icons/Net.png",
  dotnet: "/icons/Net.png",
  net: "/icons/Net.png",
  php: "/icons/PHP.png",
  laravel: "/icons/Laravel.png",
  "jetpack-compose": "/icons/JetpackCompose.png",
  jetpackcompose: "/icons/JetpackCompose.png",
  kotlin: "/icons/Kotlin.png",
  "kotlin-multiplatform": "/icons/Kotlin.png",
};

export function TechLogo({ id, name, className = "w-5 h-5", iconPath }: TechLogoProps) {
  const [imgError, setImgError] = useState(false);

  // Resolve icon path from props or built-in registry
  const normalizedId = id.toLowerCase().trim();
  const targetIcon = !imgError ? (iconPath || LOCAL_ICON_MAP[normalizedId]) : undefined;

  // 1. Render custom image icon if provided or mapped
  if (targetIcon) {
    return (
      <Image
        src={targetIcon}
        alt={name}
        width={48}
        height={48}
        className={`${className} max-w-full max-h-full object-contain shrink-0 select-none`}
        onError={() => setImgError(true)}
      />
    );
  }

  // 2. High-fidelity standard vector SVG tech logos by id
  switch (id) {
    case "react-native":
    case "react":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none">
          <circle cx="0" cy="0" r="2.05" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 180 180" className={className} fill="none">
          <mask id="mask-next" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
            <circle cx="90" cy="90" r="90" fill="#fff" />
          </mask>
          <g mask="url(#mask-next)">
            <circle cx="90" cy="90" r="90" fill="currentColor" />
            <path
              d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.512 160.165 149.508 157.52Z"
              fill="var(--bg-base)"
            />
            <path d="M115 54H127V126H115V54Z" fill="var(--bg-base)" />
          </g>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <rect width="128" height="128" rx="16" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M56.4 56.6v8.9H44v41.7H32.6V65.5H20.2v-8.9h36.2zm17.6 22.8c0-3.3 1.1-6.1 3.3-8.2 2.2-2.1 5.3-3.2 9.2-3.2 2.7 0 5.2.5 7.4 1.5 2.2 1 4 2.5 5.3 4.4l-7.4 5.4c-1.3-1.6-3-2.4-5.2-2.4-1.3 0-2.3.3-3.1.9-.8.6-1.2 1.4-1.2 2.5 0 .9.4 1.7 1.2 2.2.8.6 2.2 1.1 4.2 1.8 3.5 1.1 6.3 2.5 8.3 4.1 2 1.6 3 3.9 3 6.9 0 3.7-1.3 6.7-3.8 8.9-2.5 2.2-6 3.3-10.4 3.3-3.6 0-6.8-.7-9.5-2.2-2.7-1.5-4.7-3.6-6-6.4l7.6-5.2c1.7 2.4 3.9 3.6 6.7 3.6 1.5 0 2.7-.4 3.6-1.1.9-.7 1.3-1.7 1.3-2.8 0-1-.4-1.8-1.2-2.4-.8-.6-2.2-1.2-4.2-1.9-3.4-1.2-6-2.6-7.8-4.2-1.8-1.6-2.8-3.9-2.8-6.9z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M4.5 17.5L8.2 3.5l3.8 6.5-7.5 7.5z" fill="#FFA000" />
          <path d="M4.5 17.5l9.5-14.2 2.5 4.7-12 9.5z" fill="#F57C00" />
          <path d="M12 21.5l7.5-4-3-13.5L12 21.5z" fill="#FFCA28" />
          <path d="M4.5 17.5l7.5 4 7.5-4L12 14l-7.5 3.5z" fill="#FFA000" />
        </svg>
      );
    case "go":
    case "golang":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M2.5 12c0-5 3.5-8.5 9.5-8.5 4 0 7 1.5 8.5 4.5l-3 2c-1-2-2.5-3-5.5-3-4 0-6 2.5-6 5s2 5 6 5c2 0 3.5-.8 4.5-2h-4.5v-3.5h8v7c-2 2.5-5 3.5-8 3.5-6 0-9.5-3.5-9.5-8.5z"
            fill="#00ADD8"
          />
        </svg>
      );
    case "sql-server":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#CC2927" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M21.62 11.11 12.89 2.38a1.29 1.29 0 0 0-1.82 0L9.26 4.19l2.29 2.29a1.53 1.53 0 0 1 1.94 1.95l2.21 2.21a1.53 1.53 0 1 1-.92.86l-2.06-2.06v5.42a1.53 1.53 0 1 1-1.26-.04V9.34a1.53 1.53 0 0 1-.83-2.01L8.38 5.08 2.38 11.08a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.69-8.69a1.29 1.29 0 0 0 0-1.83z"
            fill="#F05032"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5c-3.5 0-5.5-2-5.5-4.5 0-2 1.5-3.5 3.5-3.5h2v-1.5c0-1.5-1-2-2.5-2-1 0-2 .5-2.5 1.2l-1.5-1.5C7.5 5.5 9.5 4.5 12 4.5c3 0 5 1.5 5 4.5v7.5h-2v-1.2c-.7.8-1.8 1.2-3 1.2z"
            fill="#336791"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#2496ED">
          <path d="M4 10h2v2H4zm3 0h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm-3-3h2v2h-2zm3 0h2v2h-2zm-6 0h2v2H7zm14.5 4.5c-.3-.2-1.2-.4-2-.2-.2-.8-.7-1.6-1.5-2.1l-.8.6c.6.5.9 1.1 1 1.7-.8.5-2 .5-2.2.5H2v1.5c0 3.6 2.9 6.5 6.5 6.5 4.4 0 8.1-2.9 9.3-7 .9.1 1.8-.4 2.2-1l-.5-.5z" />
        </svg>
      );
    case "grpc":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="9" stroke="#244B5A" strokeWidth="2" />
          <path d="M7 12h10M12 7v10" stroke="#00A2D6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" fill="#244B5A" />
        </svg>
      );
    case "kafka":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="6" cy="12" r="3" fill="currentColor" />
          <circle cx="18" cy="6" r="3" fill="currentColor" />
          <circle cx="18" cy="18" r="3" fill="currentColor" />
          <path d="M6 12l12-6M6 12l12 6" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#F38020">
          <path d="M18.5 10c-.3-2.6-2.5-4.5-5.2-4.5-2.2 0-4.1 1.3-4.9 3.2C8 8.3 7.5 8 7 8 5.3 8 4 9.3 4 11c-.5.4-.8 1-.8 1.7 0 1.3 1 2.3 2.3 2.3h13c1.9 0 3.5-1.6 3.5-3.5 0-1.8-1.5-3.3-3.5-3.5v-1.5z" />
        </svg>
      );
    case "kubernetes":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#326CE5">
          <path d="M12 2l8.5 4.9v9.8L12 21.5 3.5 16.7V6.9L12 2zm0 2.3L5.5 8v8l6.5 3.7 6.5-3.7V8L12 4.3z" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M11.9 2c-3.1 0-4.9.4-4.9 2.5v2.5h5v.8H5.2c-2.3 0-3.2 1.3-3.2 3.6 0 2.2.8 3.6 2.5 3.6h1.5v-2c0-1.5 1.3-2.7 2.7-2.7h5.2c1.4 0 2.5-1.1 2.5-2.5V4.5C16.4 2.4 14.9 2 11.9 2zm-1.8 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c3.1 0 4.9-.4 4.9-2.5V17h-5v-.8h6.8c2.3 0 3.2-1.3 3.2-3.6 0-2.2-.8-3.6-2.5-3.6h-1.5v2c0 1.5-1.3 2.7-2.7 2.7H10c-1.4 0-2.5 1.1-2.5 2.5v2.8c0 2.1 1.5 2.5 4.6 2.5zm1.8-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "rust":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm3.5 14.5l-1.5-.8v-2.2c0-1.2-.8-2-2-2h-2v5h-2V7.5h4c2.5 0 4 1.5 4 3.8 0 1.5-.7 2.6-1.8 3.2l2.3 2.5-1 1z" />
        </svg>
      );
    case "framer-motion":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M4 2h16v10H4zM4 12h8l-8 10zM12 12h8v10z" />
        </svg>
      );
    case "wcag":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="4" r="2" />
          <path d="m4.5 9.5 7.5 1.5 7.5-1.5" />
          <path d="M12 11v10" />
          <path d="m7.5 21 4.5-5 4.5 5" />
        </svg>
      );
    case "state-machines":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="12" r="3" />
          <path d="M9 10a5 5 0 0 1 6 0" />
          <path d="M15 14a5 5 0 0 1-6 0" />
          <path d="M14 8l2 2-2 2" />
          <path d="M10 16l-2-2 2-2" />
        </svg>
      );
    case "observability":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
          <circle cx="19" cy="9" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <span className={`inline-flex items-center justify-center font-mono text-[10px] font-bold border border-[var(--border-subtle)] rounded bg-[var(--bg-subtle)] ${className}`}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
