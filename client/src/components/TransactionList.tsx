import { useTransactions, useApproveTransaction, useRejectTransaction } from "@/hooks/use-transactions";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, X, Clock, Loader2 } from "lucide-react";
import { format } from "date-fns";

export function TransactionList() {
  const { data: transactions, isLoading } = useTransactions();
  const approve = useApproveTransaction();
  const reject = useRejectTransaction();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground bg-card/50 rounded-xl border border-dashed border-border">
        No transactions found
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card/50 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-white/10">
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Gamertag</TableHead>
            <TableHead>Rank</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Transaction ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.id} className="hover:bg-white/5 border-white/5">
              <TableCell className="font-mono text-xs text-muted-foreground">#{tx.id}</TableCell>
              <TableCell className="font-medium text-white">{tx.gamertag}</TableCell>
              <TableCell>
                <Badge variant="outline" className="border-primary/50 text-primary bg-primary/5">
                  {tx.rankName}
                </Badge>
              </TableCell>
              <TableCell className="font-mono">₹{tx.amount}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{tx.upiTransactionId}</TableCell>
              <TableCell>
                {tx.status === "pending" && (
                  <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                    <Clock className="w-3 h-3 mr-1" /> Pending
                  </Badge>
                )}
                {tx.status === "approved" && (
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                    <Check className="w-3 h-3 mr-1" /> Approved
                  </Badge>
                )}
                {tx.status === "rejected" && (
                  <Badge variant="secondary" className="bg-red-500/10 text-red-500 border-red-500/20">
                    <X className="w-3 h-3 mr-1" /> Rejected
                  </Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                {tx.status === "pending" && (
                  <div className="flex justify-end gap-2">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-8 w-8 p-0 hover:bg-emerald-500/20 hover:text-emerald-500"
                      onClick={() => approve.mutate(tx.id)}
                      disabled={approve.isPending}
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-8 w-8 p-0 hover:bg-red-500/20 hover:text-red-500"
                      onClick={() => reject.mutate(tx.id)}
                      disabled={reject.isPending}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
