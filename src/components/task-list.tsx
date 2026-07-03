"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TaskFormDialog } from "@/components/task-form-dialog";
import { toast } from "sonner";

export interface TaskListItem {
  id: string;
  title: string;
  projectId: string;
  assignedTo: string | null;
  status: string;
  dueDate: Date | string | null;
  priority: string;
  notes: string | null;
  project?: { name: string; client?: { name: string } };
}

const priorityVariant: Record<string, "default" | "secondary" | "destructive"> = {
  LOW: "secondary",
  MEDIUM: "default",
  HIGH: "destructive",
};

export function TaskList({
  tasks,
  showProject = false,
  projects,
}: {
  tasks: TaskListItem[];
  showProject?: boolean;
  projects?: { id: string; name: string }[];
}) {
  const router = useRouter();

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      router.refresh();
    } catch {
      toast.error("Could not update task");
    }
  }

  async function deleteTask(id: string) {
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Task deleted");
      router.refresh();
    } catch {
      toast.error("Could not delete task");
    }
  }

  if (tasks.length === 0) {
    return <p className="text-muted-foreground">No tasks yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          {showProject && <TableHead>Project</TableHead>}
          <TableHead>Assigned to</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Due date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell className="font-medium">{task.title}</TableCell>
            {showProject && <TableCell>{task.project?.name}</TableCell>}
            <TableCell>{task.assignedTo || "—"}</TableCell>
            <TableCell>
              <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
            </TableCell>
            <TableCell>
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
            </TableCell>
            <TableCell>
              <Select value={task.status} onValueChange={(v) => v && updateStatus(task.id, v)}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TODO">To do</SelectItem>
                  <SelectItem value="IN_PROGRESS">In progress</SelectItem>
                  <SelectItem value="DONE">Done</SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell className="flex justify-end gap-1">
              <TaskFormDialog task={task} projects={projects} />
              <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
