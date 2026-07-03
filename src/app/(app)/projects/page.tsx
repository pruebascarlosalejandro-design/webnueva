import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProjectFormDialog } from "@/components/project-form-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const columns = [
  { status: "ACTIVE" as const, label: "Active" },
  { status: "PAUSED" as const, label: "Paused" },
  { status: "COMPLETED" as const, label: "Completed" },
];

export default async function ProjectsPage() {
  const [projects, clients] = await Promise.all([
    prisma.project.findMany({
      include: { client: true, tasks: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.client.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Track every project by status.</p>
        </div>
        <ProjectFormDialog clients={clients} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => {
          const colProjects = projects.filter((p) => p.status === col.status);
          return (
            <div key={col.status} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-muted-foreground">{col.label}</h2>
                <Badge variant="secondary">{colProjects.length}</Badge>
              </div>
              <div className="space-y-3">
                {colProjects.map((project) => {
                  const openTasks = project.tasks.filter((t) => t.status !== "DONE").length;
                  return (
                    <Link key={project.id} href={`/projects/${project.id}`}>
                      <Card className="transition-colors hover:bg-muted/50">
                        <CardContent className="space-y-2 pt-6">
                          <h3 className="font-semibold">{project.name}</h3>
                          <p className="text-sm text-muted-foreground">{project.client.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {openTasks} open task{openTasks === 1 ? "" : "s"}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
                {colProjects.length === 0 && (
                  <p className="text-sm text-muted-foreground">No projects.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
