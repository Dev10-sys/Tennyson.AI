import React from "react";
import { Badge } from "@/components/ui/badge";

export function VersionBadge() {
  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <Badge
        variant="outline"
        className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20 text-blue-400 text-xs"
      >
        v2.0.0
      </Badge>
      <span className="text-xs text-zinc-500">Tennyson.AI</span>
    </div>
  );
}
