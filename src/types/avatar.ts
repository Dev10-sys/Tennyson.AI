// Avatar system types

export type AvatarGender = "male" | "female" | "neutral";

export type AvatarPersonality = 
  | "hinata"
  | "naruto"
  | "gojo"
  | "luffy"
  | "zoro"
  | "light"
  | "senku"
  | "loki"
  | "shanks"
  | "nami"
  | "robin"
  | "goku"
  | "jarvis";

export interface Avatar {
  id: string;
  name: string;
  personality: AvatarPersonality;
  gender: AvatarGender;
  image: string;
  color: string;
  description: string;
  systemPrompt: string;
  traits: string[];
  greeting: string;
}

export interface UserAvatarSettings {
  selectedAvatarId: string;
  customName?: string;
  customPersonality?: string;
  voiceEnabled: boolean;
  emotionalLevel: number; // 1-10
}
