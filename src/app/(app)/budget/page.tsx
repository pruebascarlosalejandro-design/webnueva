import { prisma } from "@/lib/prisma";
import { BudgetFormDialog } from "@/components/budget-form-dialog";
import { BudgetTable } from "@/components/budget-table";

export default async function BudgetPage() {
  const [entries, projects] = await Promise.all([
    prisma.budgetEntry.findMany({
      include: { project: { include: { client: true } } },
      orderBy: { date: "desc" },
    }),
    prisma.project.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Budget</h1>
          <p className="text-muted-foreground">Income vs. expenses across all projects.</p>
        </div>
        <BudgetFormDialog projects={projects} />
      </div>

      <BudgetTable entries={entries} showProject />
    </div>
  );
}
