"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export interface EmailAccount {
  id: string;
  label: string;
  email: string;
}

export function EmailAccountManager({ accounts }: { accounts: EmailAccount[] }) {
  const [label, setLabel] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/settings/email-accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label, email }),
      });
      if (!res.ok) throw new Error();
      toast.success("Email account added");
      setLabel("");
      setEmail("");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/settings/email-accounts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Removed");
      router.refresh();
    } catch {
      toast.error("Could not remove account");
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-3">
        <div className="space-y-2">
          <Label htmlFor="label">Label</Label>
          <Input id="label" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Main inbox" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="studio@surifurnishing.com"
            required
          />
        </div>
        <Button type="submit" disabled={loading}>
          <Plus className="h-4 w-4" />
          Add account
        </Button>
      </form>

      <div className="space-y-2">
        {accounts.map((account) => (
          <Card key={account.id}>
            <CardContent className="flex items-center justify-between pt-6">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">{account.label}</p>
                  <p className="text-sm text-muted-foreground">{account.email}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(account.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
        {accounts.length === 0 && (
          <p className="text-muted-foreground">No monitored accounts yet.</p>
        )}
      </div>
    </div>
  );
}
