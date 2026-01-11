import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check, Cloud, User, EyeOff, Plane, Smile, Briefcase, Zap, Shield, Key } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Rank } from "@shared/schema";

interface RankCardProps {
  rank: Rank;
  index: number;
}

const PERK_ICONS: Record<string, React.ElementType> = {
  weather: Cloud,
  nick: User,
  hide: EyeOff,
  fly: Plane,
  emoji: Smile,
  perks: Zap,
  size: Briefcase, // Just a placeholder
  vault: Key,
  kit: Shield,
};

function getIconForPerk(perk: string) {
  const lowerPerk = perk.toLowerCase();
  for (const [key, Icon] of Object.entries(PERK_ICONS)) {
    if (lowerPerk.includes(key)) return Icon;
  }
  return Check;
}

export function RankCard({ rank, index }: RankCardProps) {
  const isPopular = rank.name.toLowerCase().includes("rich"); // Middle tier usually popular
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className={`h-full flex flex-col relative border-2 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group ${
        isPopular 
          ? "border-accent bg-card/60 shadow-accent/10" 
          : "border-border/50 bg-card/40 hover:border-primary/50"
      }`}>
        {isPopular && (
          <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg font-display uppercase tracking-wider z-10">
            Most Popular
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <CardHeader className="text-center pt-8 pb-4 relative z-10">
          <CardTitle className={`text-4xl font-extrabold font-display tracking-widest ${
            isPopular ? "text-accent text-glow" : "text-foreground"
          }`}>
            {rank.name}
          </CardTitle>
          <div className="mt-2 flex items-baseline justify-center gap-1">
            <span className="text-3xl font-bold text-emerald-400">₹{rank.price}</span>
            <span className="text-sm text-muted-foreground">/ month</span>
          </div>
        </CardHeader>

        <CardContent className="flex-1 relative z-10 space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground bg-secondary/50 py-2 rounded-lg border border-white/5">
            <Key className="w-4 h-4 text-primary" />
            <span>{rank.vaults} Player Vaults</span>
          </div>

          <ul className="space-y-3 mt-4">
            {rank.perks.map((perk, i) => {
              const Icon = getIconForPerk(perk);
              return (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <div className="mt-0.5 p-1 rounded bg-primary/10 text-primary shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="leading-tight">{perk}</span>
                </li>
              );
            })}
          </ul>
        </CardContent>

        <CardFooter className="pt-6 pb-8 relative z-10">
          <Link href={`/buy/${rank.id}`} className="w-full">
            <Button 
              size="lg" 
              className={`w-full font-bold tracking-wide uppercase transition-all duration-300 ${
                isPopular 
                  ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20" 
                  : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
              }`}
            >
              Select {rank.name}
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
