"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

export interface BudgetEntryItem {
  id: string;
  concept: string;
  amount: number;
  type: string;
  date: Date | string;
  notes: string | null;
  project?: { name: string; currency?: string };
}

function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

export function BudgetTable({
  entries,
  showProject = false,
  currency = "USD",
}: {
  entries: BudgetEntryItem[];
  showProject?: boolean;
  currency?: string;
}) {
  const router = useRouter();

  async function deleteEntry(id: string) {
    try {
      const res = await fetch(`/api/budget/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Entry deleted");
      router.refresh();
    } catch {
      toast.error("Could not delete entry");
    }
  }

  const income = entries.filter((e) => e.type === "INCOME").reduce((s, e) => s + e.amount, 0);
  const expense = entries.filter((e) => e.type === "EXPENSE").reduce((s, e) => s + e.amount, 0);
  const balance = income - expense;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Income</p>
          <p className="text-xl font-semibold text-emerald-600">{formatCurrency(income, currency)}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Expenses</p>
          <p className="text-xl font-semibold text-red-600">{formatCurrency(expense, currency)}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Balance</p>
          <p className={`text-xl font-semibold ${balance < 0 ? "text-red-600" : "text-emerald-600"}`}>
            {formatCurrency(balance, currency)}
          </p>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="text-muted-foreground">No budget entries yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Concept</TableHead>
              {showProject && <TableHead>Project</TableHead>}
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">{entry.concept}</TableCell>
                {showProject && <TableCell>{entry.project?.name}</TableCell>}
                <TableCell>
                  <Badge variant={entry.type === "INCOME" ? "default" : "destructive"}>
                    {entry.type}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(entry.amount, entry.project?.currency ?? currency)}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => deleteEntry(entry.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
