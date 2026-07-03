import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyBriefing } from "@/components/daily-briefing";
import { Briefcase, ListTodo, AlertTriangle } from "lucide-react";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    amount
  );
}

export default async function DashboardPage() {
  const [activeProjects, openTasks, projects] = await Promise.all([
    prisma.project.count({ where: { status: "ACTIVE" } }),
    prisma.task.count({ where: { status: { not: "DONE" } } }),
    prisma.project.findMany({
      where: { status: "ACTIVE" },
      include: { budgetEntries: true },
    }),
  ]);

  const budgetAtRisk = projects.reduce((sum, p) => {
    const income = p.budgetEntries.filter((b) => b.type === "INCOME").reduce((s, b) => s + b.amount, 0);
    const expense = p.budgetEntries.filter((b) => b.type === "EXPENSE").reduce((s, b) => s + b.amount, 0);
    const balance = income - expense;
    return balance < 0 ? sum + Math.abs(balance) : sum;
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Here&apos;s what&apos;s happening across your projects.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open Tasks</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{openTasks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Budget at Risk</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(budgetAtRisk)}</div>
          </CardContent>
        </Card>
      </div>

      <DailyBriefing />
    </div>
  );
}
