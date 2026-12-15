"use client";

import React from "react";
import { TechLogo } from "./TechLogo";

interface CircularProgressProps {
  id?: string;
  name: string;
  proficiency?: number; // Float value between 0.0 and 1.0 (e.g. 0.75)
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
  size = 110,
  strokeWidth = 7,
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
      {/* Circle Container with SVG Progress Indicator */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          className="w-full h-full -rotate-90 transform"
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          {/* Background circle track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-[var(--border-strong)] opacity-40 dark:opacity-20"
          />
          {/* Active progress arc or dashed learning ring */}
          {isLearning ? (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="var(--accent)"
              strokeWidth={strokeWidth - 2}
              strokeDasharray="6 8"
              strokeLinecap="round"
              className="opacity-85"
            />
          ) : (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="var(--accent)"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          )}
        </svg>

        {/* Center inner dark badge circle with icon or abbreviation */}
        <div className="absolute inset-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center p-2.5 sm:p-3 shadow-inner group-hover:border-[var(--accent)] transition-colors overflow-hidden">
          <TechLogo
            id={id || name.toLowerCase().replace(/[^a-z0-9]/g, "-")}
            name={name}
            iconPath={iconPath}
            className="w-7 h-7 max-w-full max-h-full text-[var(--text-primary)]"
          />
        </div>
      </div>

      {/* Status / Percentage and Skill Name Label */}
      <div className="mt-3.5 space-y-0.5">
        {isLearning ? (
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-hover)] dark:text-[var(--accent)]">
            {statusLabel || "Learning"}
          </div>
        ) : (
          <div className="font-mono text-lg font-bold text-[var(--accent)] tracking-tight">
            {percentage}%
          </div>
        )}
        <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] line-clamp-1">
          {name}
        </div>
      </div>
    </div>
  );
}
