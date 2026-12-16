"use client";

import React from "react";
import { TechLogo } from "./TechLogo";

interface CircularProgressProps {
  id?: string;
  name: string;
  proficiency?: number;
  iconPath?: string;
  size?: number;
  strokeWidth?: number;
  variant?: "proficiency" | "learning";
  statusLabel?: string;
}

export function CircularProgress({
  id,
  name,
  proficiency = 0,
  iconPath,
  size = 104,
  strokeWidth = 5,
  variant = "proficiency",
  statusLabel,
}: CircularProgressProps) {
  const isLearning = variant === "learning";
  const percentage = Math.round(Math.max(0, Math.min(1, proficiency)) * 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center group">
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          className="w-full h-full -rotate-90 transform"
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="var(--border-subtle)"
            strokeWidth={strokeWidth}
          />
          {isLearning ? (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="var(--text-primary)"
              strokeWidth={strokeWidth - 1}
              strokeDasharray="5 7"
              strokeLinecap="round"
              className="opacity-75"
            />
          ) : (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="var(--text-primary)"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          )}
        </svg>

        <div className="absolute inset-2.5 rounded-full bg-white dark:bg-[#F4F4F4] flex items-center justify-center p-2.5 overflow-hidden">
          <TechLogo
            id={id || name.toLowerCase().replace(/[^a-z0-9]/g, "-")}
            name={name}
            iconPath={iconPath}
            className="w-7 h-7 max-w-full max-h-full text-black"
          />
        </div>
      </div>

      <div className="mt-3 space-y-0.5">
        {isLearning ? (
          <div className="text-xs font-medium text-[var(--text-muted)]">
            {statusLabel || "Learning"}
          </div>
        ) : (
          <div className="text-base font-medium text-[var(--text-primary)] tracking-[-0.01em]">
            {percentage}%
          </div>
        )}
        <div className="text-xs sm:text-sm font-normal text-[var(--text-secondary)] line-clamp-1">
          {name}
        </div>
      </div>
    </div>
  );
}
