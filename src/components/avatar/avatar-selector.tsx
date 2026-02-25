"use client";

import { useState } from "react";
import { Avatar } from "@/types/avatar";
import { AVATARS } from "@/config/avatars";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AvatarSelectorProps {
  onSelect: (avatar: Avatar, customName?: string) => void;
}

export function AvatarSelector({ onSelect }: AvatarSelectorProps) {
  const [selectedAvatar, setSelectedAvatar] = useState<Avatar | null>(null);
  const [customName, setCustomName] = useState("");
  const [filter, setFilter] = useState<"all" | "male" | "female" | "neutral">(
    "all"
  );

  const filteredAvatars =
    filter === "all" ? AVATARS : AVATARS.filter(a => a.gender === filter);

  const handleSelect = () => {
    if (selectedAvatar) {
      onSelect(selectedAvatar, customName || undefined);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
            Choose Your AI Companion
          </h1>
          <p className="text-zinc-400 text-lg">
            Select a personality that matches your needs
          </p>
        </div>

        {/* Gender Filter */}
        <div className="flex justify-center gap-2 mb-6">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="rounded-full"
          >
            All
          </Button>
          <Button
            variant={filter === "male" ? "default" : "outline"}
            onClick={() => setFilter("male")}
            className="rounded-full"
          >
            👨 Male
          </Button>
          <Button
            variant={filter === "female" ? "default" : "outline"}
            onClick={() => setFilter("female")}
            className="rounded-full"
          >
            👩 Female
          </Button>
          <Button
            variant={filter === "neutral" ? "default" : "outline"}
            onClick={() => setFilter("neutral")}
            className="rounded-full"
          >
            🤖 Neutral
          </Button>
        </div>

        {/* Avatar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filteredAvatars.map(avatar => (
            <Card
              key={avatar.id}
              className={`p-6 cursor-pointer transition-all hover:scale-105 ${
                selectedAvatar?.id === avatar.id
                  ? "ring-2 ring-offset-2 ring-offset-black"
                  : "hover:bg-zinc-800/50"
              }`}
              style={{
                borderColor:
                  selectedAvatar?.id === avatar.id ? avatar.color : undefined,
              }}
              onClick={() => setSelectedAvatar(avatar)}
            >
              <div className="text-center">
                <div className="text-6xl mb-3">{avatar.image}</div>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: avatar.color }}
                >
                  {avatar.name}
                </h3>
                <p className="text-sm text-zinc-400 mb-3">
                  {avatar.description}
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {avatar.traits.slice(0, 3).map(trait => (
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

        {/* Custom Name Input */}
        {selectedAvatar && (
          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">
                Customize Name (Optional)
              </label>
              <Input
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder={`Default: ${selectedAvatar.name}`}
                className="bg-zinc-900 border-zinc-700"
              />
            </div>

            <Button
              onClick={handleSelect}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              size="lg"
            >
              Start Chatting with {customName || selectedAvatar.name}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
