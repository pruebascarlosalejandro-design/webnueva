import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectFormDialog } from "@/components/project-form-dialog";
import { TaskFormDialog } from "@/components/task-form-dialog";
import { TaskList } from "@/components/task-list";
import { BudgetFormDialog } from "@/components/budget-form-dialog";
import { BudgetTable } from "@/components/budget-table";
import { EmailFormDialog } from "@/components/email-form-dialog";
import { EmailList } from "@/components/email-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  ACTIVE: "default",
  PAUSED: "secondary",
  COMPLETED: "outline",
};

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [project, clients] = await Promise.all([
    prisma.project.findUnique({
      where: { id },
      include: {
        client: true,
        tasks: { orderBy: { dueDate: "asc" } },
        budgetEntries: { orderBy: { date: "desc" } },
        emailLogs: { orderBy: { receivedAt: "desc" } },
      },
    }),
    prisma.client.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  if (!project) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
            <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
          </div>
          <Link href={`/clients/${project.client.id}`} className="text-muted-foreground hover:underline">
            {project.client.name}
          </Link>
        </div>
        <ProjectFormDialog clients={clients} project={project} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="emails">Emails</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Timeline</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                {project.startDate ? new Date(project.startDate).toLocaleDateString() : "No start date"}
                {" → "}
                {project.endDate ? new Date(project.endDate).toLocaleDateString() : "Ongoing"}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Total Budget</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                {project.totalBudget != null
                  ? new Intl.NumberFormat("en-US", { style: "currency", currency: project.currency }).format(
                      project.totalBudget
                    )
                  : "—"}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Open Tasks</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                {project.tasks.filter((t) => t.status !== "DONE").length} of {project.tasks.length}
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Description</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">{project.description || "No description yet."}</CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <div className="flex justify-end">
            <TaskFormDialog projectId={project.id} />
          </div>
          <TaskList tasks={project.tasks} />
        </TabsContent>

        <TabsContent value="budget" className="space-y-4">
          <div className="flex justify-end">
            <BudgetFormDialog projectId={project.id} />
          </div>
          <BudgetTable entries={project.budgetEntries} currency={project.currency} />
        </TabsContent>

        <TabsContent value="emails" className="space-y-4">
          <div className="flex justify-end">
            <EmailFormDialog projectId={project.id} clientId={project.client.id} clients={clients} />
          </div>
          <EmailList emails={project.emailLogs} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
