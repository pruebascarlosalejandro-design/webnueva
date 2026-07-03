"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";

export function DailyBriefing() {
  const [briefing, setBriefing] = useState<string | null>(null);
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch("/api/briefing", { method: "POST" });
      if (!res.ok) throw new Error("Failed to generate briefing");
      const data = await res.json();
      setBriefing(data.briefing);
      setGeneratedAt(data.generatedAt);
    } catch {
      toast.error("Could not generate briefing. Check your Anthropic API key.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Daily Briefing
          </CardTitle>
          <CardDescription>
            {generatedAt
              ? `Generated ${new Date(generatedAt).toLocaleString()}`
              : "AI summary of this week's priorities, risks, and suggested actions."}
          </CardDescription>
        </div>
        <Button onClick={generate} disabled={loading} size="sm">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? "Generating..." : "Generate Today's Briefing"}
        </Button>
      </CardHeader>
      {briefing && (
        <CardContent>
          <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-sm">
            {briefing}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
