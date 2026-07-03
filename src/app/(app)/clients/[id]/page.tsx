import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ClientFormDialog } from "@/components/client-form-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  ACTIVE: "default",
  PAUSED: "secondary",
  COMPLETED: "outline",
};

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = await prisma.client.findUnique({
    where: { id },
    include: {
      projects: { include: { tasks: true }, orderBy: { createdAt: "desc" } },
      emailLogs: { orderBy: { receivedAt: "desc" }, take: 5 },
    },
  });

  if (!client) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{client.name}</h1>
          {client.company && <p className="text-muted-foreground">{client.company}</p>}
        </div>
        <ClientFormDialog client={client} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Email</CardTitle>
          </CardHeader>
          <CardContent>{client.email || "—"}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Phone</CardTitle>
          </CardHeader>
          <CardContent>{client.phone || "—"}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Notes</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">{client.notes || "—"}</CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {client.projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardContent className="space-y-2 pt-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{project.name}</h3>
                    <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {project.tasks.length} task{project.tasks.length === 1 ? "" : "s"}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
          {client.projects.length === 0 && (
            <p className="text-muted-foreground">No projects yet for this client.</p>
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Recent Emails</h2>
        <div className="space-y-2">
          {client.emailLogs.map((email) => (
            <Card key={email.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{email.subject}</p>
                  <span className="text-xs text-muted-foreground">
                    {email.receivedAt.toLocaleDateString()}
                  </span>
                </div>
                {email.summary && <p className="mt-1 text-sm text-muted-foreground">{email.summary}</p>}
              </CardContent>
            </Card>
          ))}
          {client.emailLogs.length === 0 && (
            <p className="text-muted-foreground">No emails logged yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
