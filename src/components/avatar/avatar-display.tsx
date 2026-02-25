"use client";

import { Avatar } from "@/types/avatar";

interface AvatarDisplayProps {
  avatar: Avatar;
  customName?: string;
  size?: "sm" | "md" | "lg";
}

export function AvatarDisplay({
  avatar,
  customName,
  size = "md",
}: AvatarDisplayProps) {
  const sizeClasses = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  };

  const containerSizes = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${containerSizes[size]} rounded-full flex items-center justify-center`}
        style={{
          backgroundColor: `${avatar.color}20`,
          border: `2px solid ${avatar.color}`,
        }}
      >
        <span className={sizeClasses[size]}>{avatar.image}</span>
      </div>
      <div>
        <div className="font-semibold" style={{ color: avatar.color }}>
          {customName || avatar.name}
        </div>
        <div className="text-xs text-zinc-500">{avatar.description}</div>
      </div>
    </div>
  );
}
