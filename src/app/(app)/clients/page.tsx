import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ClientFormDialog } from "@/components/client-form-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    include: { projects: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Clients</h1>
          <p className="text-muted-foreground">Manage your client relationships.</p>
        </div>
        <ClientFormDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client) => (
          <Link key={client.id} href={`/clients/${client.id}`}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardContent className="space-y-2 pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{client.name}</h3>
                  <Badge variant="secondary">{client.projects.length} projects</Badge>
                </div>
                {client.company && <p className="text-sm text-muted-foreground">{client.company}</p>}
                {client.email && <p className="text-sm text-muted-foreground">{client.email}</p>}
              </CardContent>
            </Card>
          </Link>
        ))}
        {clients.length === 0 && (
          <p className="text-muted-foreground">No clients yet. Add your first one.</p>
        )}
      </div>
    </div>
  );
}
