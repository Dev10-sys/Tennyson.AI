"use client";

import { useState } from "react";
import { Avatar } from "@/types/avatar";
import { AVATARS } from "@/config/avatars";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AvatarSwitcherProps {
  currentAvatar: Avatar;
  onSwitch: (avatar: Avatar) => void;
}

export function AvatarSwitcher({
  currentAvatar,
  onSwitch,
}: AvatarSwitcherProps) {
  const [open, setOpen] = useState(false);

  const handleSwitch = (avatar: Avatar) => {
    onSwitch(avatar);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-lg">{currentAvatar.image}</span>
          Switch Avatar
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-zinc-900 border-zinc-700">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Switch Your AI Companion
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          {AVATARS.map(avatar => (
            <Card
              key={avatar.id}
              className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                currentAvatar.id === avatar.id
                  ? "ring-2 ring-offset-2 ring-offset-zinc-900"
                  : "hover:bg-zinc-800/50"
              }`}
              style={{
                borderColor:
                  currentAvatar.id === avatar.id ? avatar.color : undefined,
              }}
              onClick={() => handleSwitch(avatar)}
            >
              <div className="text-center">
                <div className="text-4xl mb-2">{avatar.image}</div>
                <h3
                  className="text-lg font-semibold mb-1"
                  style={{ color: avatar.color }}
                >
                  {avatar.name}
                </h3>
                <p className="text-xs text-zinc-400 mb-2">
                  {avatar.description}
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {avatar.traits.slice(0, 2).map(trait => (
                    <Badge
                      key={trait}
                      variant="outline"
                      className="text-xs"
                      style={{ borderColor: avatar.color, color: avatar.color }}
                    >
                      {trait}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
