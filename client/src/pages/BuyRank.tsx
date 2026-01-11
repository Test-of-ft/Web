import { useRoute, useLocation } from "wouter";
import { useRank } from "@/hooks/use-ranks";
import { useCreateTransaction } from "@/hooks/use-transactions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTransactionSchema } from "@shared/schema";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ArrowLeft, QrCode, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

// Create a client-side schema that coerces amount/rankId
const purchaseSchema = insertTransactionSchema.extend({
  amount: z.coerce.number(),
  rankId: z.coerce.number(),
});

type PurchaseForm = z.infer<typeof purchaseSchema>;

export default function BuyRank() {
  const [match, params] = useRoute("/buy/:rankId");
  const [, setLocation] = useLocation();
  const rankId = Number(params?.rankId);
  const { data: rank, isLoading } = useRank(rankId);
  const createTransaction = useCreateTransaction();

  const form = useForm<PurchaseForm>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: {
      gamertag: "",
      upiTransactionId: "",
      rankId: rankId,
      amount: 0, // Will update when rank loads
    },
  });

  // Update amount when rank loads
  if (rank && form.getValues("amount") !== rank.price) {
    form.setValue("amount", rank.price);
    form.setValue("rankId", rankId);
  }

  function onSubmit(values: PurchaseForm) {
    createTransaction.mutate(values, {
      onSuccess: () => {
        setLocation("/purchase-success");
      },
    });
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!rank) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <h1 className="text-2xl font-bold">Rank not found</h1>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
      <Card className="w-full max-w-2xl border-white/10 bg-card/60 backdrop-blur-sm shadow-2xl">
        <CardHeader>
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-white/5">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <CardTitle className="text-2xl font-display uppercase tracking-wide">
                Purchase {rank.name}
              </CardTitle>
              <CardDescription>Complete your payment to receive your rank</CardDescription>
            </div>
          </div>
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 flex justify-between items-center">
            <span className="font-medium">Total Amount</span>
            <span className="text-2xl font-bold text-primary">₹{rank.price}</span>
          </div>
        </CardHeader>
        
        <CardContent className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl flex flex-col items-center gap-4 shadow-inner">
               {/* Using a placeholder for QR code visualization */}
               <div className="relative w-48 h-48 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden">
                 <QrCode className="w-24 h-24 text-white opacity-20" />
                 <div className="absolute inset-0 flex items-center justify-center text-center p-4">
                    <p className="text-xs text-gray-400 font-mono">
                      Scan to Pay<br/>
                      <span className="text-white font-bold text-sm block mt-1">9679289158-3@ybl</span>
                    </p>
                 </div>
               </div>
               <p className="text-xs text-gray-500 text-center font-medium uppercase tracking-wide">
                 Scan with any UPI App
               </p>
            </div>
            <div className="text-center text-sm text-muted-foreground">
              <p>Pay <strong>₹{rank.price}</strong> to the UPI ID above.</p>
              <p>After payment, enter the Transaction ID below.</p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="gamertag"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gamertag</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Minecraft Username" className="bg-background/50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="upiTransactionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>UPI Transaction ID</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 123456789012" className="bg-background/50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 font-bold"
                  size="lg"
                  disabled={createTransaction.isPending}
                >
                  {createTransaction.isPending ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</>
                  ) : (
                    <><CheckCircle2 className="w-4 h-4 mr-2" /> Verify Payment</>
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
