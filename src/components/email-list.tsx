"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export interface EmailLogItem {
  id: string;
  subject: string;
  body: string | null;
  summary: string | null;
  receivedAt: Date | string;
  sourceAccount: string | null;
  project?: { name: string } | null;
  client?: { name: string } | null;
}

export function EmailList({ emails, showMeta = false }: { emails: EmailLogItem[]; showMeta?: boolean }) {
  const router = useRouter();

  async function deleteEmail(id: string) {
    try {
      const res = await fetch(`/api/emails/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Email log deleted");
      router.refresh();
    } catch {
      toast.error("Could not delete email log");
    }
  }

  if (emails.length === 0) {
    return <p className="text-muted-foreground">No emails logged yet.</p>;
  }

  return (
    <div className="space-y-2">
      {emails.map((email) => (
        <Card key={email.id}>
          <CardContent className="space-y-1 pt-6">
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium">{email.subject}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {new Date(email.receivedAt).toLocaleDateString()}
                </span>
                <Button variant="ghost" size="icon" onClick={() => deleteEmail(email.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {showMeta && (
              <p className="text-xs text-muted-foreground">
                {email.client?.name ?? "Unassigned client"} · {email.project?.name ?? "Unassigned project"}
              </p>
            )}
            {email.summary && <p className="text-sm text-muted-foreground">{email.summary}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
