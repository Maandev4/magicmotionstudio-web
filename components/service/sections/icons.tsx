import "server-only";
import {
  BookOpen, Clapperboard, ClipboardList, Clock, Drama, FileText, Film, Gamepad2, Globe, Image, Mic, Music, Palette,
  PenTool, Rocket, ShieldCheck, Smartphone, Sparkles, Star, Trophy, Tv, Users, Video, Wand2, Zap,
  Laptop, Landmark, Hospital, Building2, House, GraduationCap, Link2, HardHat, ShoppingBag, Bot, Waves, Pickaxe, Satellite, Building, Scale, CreditCard, Dna, TrainFront, UtensilsCrossed,
} from "lucide-react";

/**
 * Live copy uses an emoji where the design uses an icon (owner, 2026-11-25). The emoji is decoration, never content:
 * it is swapped for the site's icon set, drawn at the same weight as every other icon on the page.
 */
const MAP: Record<string, typeof BookOpen> = {
  "📚": BookOpen, "📖": BookOpen, "📱": Smartphone, "🎮": Gamepad2, "📺": Tv, "🎭": Drama, "🎤": Mic, "🎵": Music,
  "🎶": Music, "🎨": Palette, "📋": ClipboardList, "🏆": Trophy, "📄": FileText, "🌎": Globe, "🌍": Globe, "🌏": Globe,
  "🎬": Clapperboard, "🎞️": Film, "🎞": Film, "📹": Video, "🖼️": Image, "🖼": Image, "✏️": PenTool, "✍️": PenTool,
  "⏱️": Clock, "⏰": Clock, "🛡️": ShieldCheck, "✨": Sparkles, "⭐": Star, "🚀": Rocket, "👥": Users, "⚡": Zap, "🪄": Wand2,
  "💻": Laptop, "🏦": Landmark, "🏥": Hospital, "🏢": Building2, "🏠": House, "🎓": GraduationCap, "⛓️": Link2, "⛓": Link2,
  "🏗️": HardHat, "🏗": HardHat, "🛍️": ShoppingBag, "🛍": ShoppingBag, "🤖": Bot, "🏛️": Landmark, "🏛": Landmark, "🌊": Waves,
  "⛏️": Pickaxe, "⛏": Pickaxe, "🛸": Satellite, "🏙️": Building, "🏙": Building, "⚖️": Scale, "⚖": Scale, "💳": CreditCard,
  "🔗": Link2, "🧬": Dna, "🚂": TrainFront, "🍔": UtensilsCrossed,
};

/** The icon for a live emoji, or null when the emoji has no match and the character itself is kept. */
export function EmojiIcon({ glyph, className = "size-5" }: { glyph: string; className?: string }) {
  const key = [...glyph.trim()][0] ?? "";
  const Icon = MAP[glyph.trim()] ?? MAP[key];
  if (!Icon) return <span aria-hidden>{glyph}</span>;
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}

export const hasIcon = (glyph: string) => {
  const t = glyph.trim();
  return Boolean(MAP[t] ?? MAP[[...t][0] ?? ""]);
};
