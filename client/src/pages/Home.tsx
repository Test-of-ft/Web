import { useRanks } from "@/hooks/use-ranks";
import { RankCard } from "@/components/RankCard";
import { Loader2, ShieldCheck, Crown, Zap } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { data: ranks, isLoading, error } = useRanks();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 text-shadow">
              Faltu Skyblock
            </h1>
            <p className="mt-4 text-xl text-muted-foreground font-light tracking-wide">
              Elevate your gameplay. Dominate the islands.
            </p>
          </motion.div>

          <div className="flex justify-center gap-8 pt-8">
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Secure Payments</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                <Crown className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Instant Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-500">
                <Zap className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Exclusive Perks</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ranks Grid */}
      <section className="flex-1 container mx-auto px-4 pb-24">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20 text-destructive">
            Failed to load ranks. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {ranks?.map((rank, idx) => (
              <RankCard key={rank.id} rank={rank} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/20 py-8 text-center">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Faltu Skyblock. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Admin Access
            </Link>
            <span className="text-sm text-muted-foreground">
              Support: help@faltuskyblock.com
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
