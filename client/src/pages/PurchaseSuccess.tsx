import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function PurchaseSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-card border border-emerald-500/30 rounded-2xl p-8 text-center shadow-2xl shadow-emerald-900/20"
      >
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        
        <h1 className="text-2xl font-bold font-display uppercase tracking-wide mb-2 text-foreground">
          Payment Submitted!
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Your transaction has been recorded and is pending approval by an admin. 
          Once verified, your rank will be added to your account in-game.
        </p>

        <Link href="/">
          <Button size="lg" className="w-full font-bold gap-2">
            <Home className="w-4 h-4" /> Return Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
