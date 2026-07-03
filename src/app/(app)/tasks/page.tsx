import { prisma } from "@/lib/prisma";
import { TaskFormDialog } from "@/components/task-form-dialog";
import { TaskList } from "@/components/task-list";
import { TaskFilters } from "@/components/task-filters";
import type { Prisma } from "@prisma/client";

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string; status?: string; priority?: string }>;
}) {
  const { projectId, status, priority } = await searchParams;

  const where: Prisma.TaskWhereInput = {};
  if (projectId) where.projectId = projectId;
  if (status) where.status = status as Prisma.TaskWhereInput["status"];
  if (priority) where.priority = priority as Prisma.TaskWhereInput["priority"];

  const [tasks, projects] = await Promise.all([
    prisma.task.findMany({
      where,
      include: { project: { include: { client: true } } },
      orderBy: { dueDate: "asc" },
    }),
    prisma.project.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">All tasks across every project.</p>
        </div>
        <TaskFormDialog projects={projects} />
      </div>

      <TaskFilters projects={projects} />

      <TaskList tasks={tasks} showProject projects={projects} />
    </div>
  );
}
