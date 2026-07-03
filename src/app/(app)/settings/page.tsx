import { prisma } from "@/lib/prisma";
import { EmailAccountManager } from "@/components/email-account-manager";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function SettingsPage() {
  const accounts = await prisma.monitoredEmailAccount.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage monitored email accounts.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monitored email accounts</CardTitle>
          <CardDescription>
            Add the inboxes you want to track. For now, email logs are added manually on each
            project. Once the Gmail MCP integration is connected, these accounts will be polled
            automatically and matching emails will be summarized and linked to the right
            client/project for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EmailAccountManager accounts={accounts} />
        </CardContent>
      </Card>
    </div>
  );
}
