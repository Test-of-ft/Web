import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { TransactionList } from "@/components/TransactionList";
import { CreateRankForm } from "@/components/CreateRankForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard, ListOrdered } from "lucide-react";
import { useRanks, useDeleteRank } from "@/hooks/use-ranks";
import { Loader2, Trash2 } from "lucide-react";

export default function AdminDashboard() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/api/login");
    }
  }, [user, authLoading, setLocation]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/5 bg-card/30 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-lg tracking-wide">Admin Console</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img 
                src={user.profileImageUrl || "https://github.com/shadcn.png"} 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-white/10"
              />
              <span className="text-sm font-medium hidden sm:block">{user.firstName}</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => logout()} className="gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-8">Dashboard Overview</h1>

        <Tabs defaultValue="transactions" className="space-y-8">
          <TabsList className="bg-card/50 border border-white/5 p-1">
            <TabsTrigger value="transactions" className="gap-2">
              <ListOrdered className="w-4 h-4" /> Transactions
            </TabsTrigger>
            <TabsTrigger value="ranks" className="gap-2">
              <LayoutDashboard className="w-4 h-4" /> Manage Ranks
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <Card className="border-white/10 bg-card/30">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Verify and approve player payments</CardDescription>
              </CardHeader>
              <CardContent>
                <TransactionList />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ranks" className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <ExistingRanksList />
              </div>
              <div>
                <CreateRankForm />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function ExistingRanksList() {
  const { data: ranks, isLoading } = useRanks();
  const deleteRank = useDeleteRank();

  if (isLoading) return <Loader2 className="w-6 h-6 animate-spin" />;

  return (
    <Card className="border-white/10 bg-card/30 h-full">
      <CardHeader>
        <CardTitle>Active Ranks</CardTitle>
        <CardDescription>Current ranks available for purchase</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {ranks?.map(rank => (
          <div key={rank.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-white/5">
            <div>
              <h4 className="font-bold text-lg">{rank.name}</h4>
              <p className="text-sm text-muted-foreground">₹{rank.price} • {rank.vaults} Vaults</p>
            </div>
            <Button 
              variant="destructive" 
              size="icon"
              onClick={() => {
                if(confirm("Are you sure you want to delete this rank?")) {
                  deleteRank.mutate(rank.id);
                }
              }}
              disabled={deleteRank.isPending}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {(!ranks || ranks.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">No ranks defined</div>
        )}
      </CardContent>
    </Card>
  );
}
