"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Project, ProjectTask, TaskPriority } from "@/types/database";

type Props = {
  projects: Project[];
  initialTasks: ProjectTask[];
};

const priorities: TaskPriority[] = ["low", "medium", "high"];

export default function TaskManager({ projects, initialTasks }: Props) {
  const [tasks, setTasks] = useState(initialTasks);
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const visibleTasks = useMemo(
    () => tasks.filter((task) => task.project_id === projectId),
    [tasks, projectId]
  );

  async function createTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!projectId) return;

    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);

    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        title: form.get("title"),
        description: form.get("description"),
        priority: form.get("priority"),
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error ?? "Unable to create task.");
      setBusy(false);
      return;
    }

    setTasks((current) => [...current, result.task]);
    event.currentTarget.reset();
    setMessage("Task created.");
    setBusy(false);
  }

  async function saveTask(
    event: FormEvent<HTMLFormElement>,
    task: ProjectTask
  ) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        priority: form.get("priority"),
        completed: form.get("completed") === "on",
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error ?? "Unable to update task.");
      setBusy(false);
      return;
    }

    setTasks((current) =>
      current.map((item) => (item.id === result.task.id ? result.task : item))
    );
    setEditingId(null);
    setMessage("Task updated.");
    setBusy(false);
  }

  async function toggleTask(task: ProjectTask) {
    setBusy(true);
    setMessage("");

    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...task,
        completed: !task.completed,
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error ?? "Unable to update task.");
      setBusy(false);
      return;
    }

    setTasks((current) =>
      current.map((item) => (item.id === result.task.id ? result.task : item))
    );
    setBusy(false);
  }

  async function deleteTask(task: ProjectTask) {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;

    setBusy(true);
    setMessage("");
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "DELETE",
    });
    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error ?? "Unable to delete task.");
      setBusy(false);
      return;
    }

    setTasks((current) => current.filter((item) => item.id !== task.id));
    setMessage("Task deleted.");
    setBusy(false);
  }

  if (!projects.length) {
    return (
      <section className="panel">
        <h2>Project tasks</h2>
        <p className="empty-state">Create a project before adding tasks.</p>
      </section>
    );
  }

  return (
    <section className="panel wide-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Task Management</p>
          <h2>Project tasks</h2>
        </div>
        <span className="count-badge">{visibleTasks.length}</span>
      </div>

      <label>
        Project
        <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>
      </label>

      <form className="project-form" onSubmit={createTask}>
        <label>
          Task title
          <input name="title" maxLength={160} required />
        </label>
        <label>
          Description
          <textarea name="description" rows={2} />
        </label>
        <label>
          Priority
          <select name="priority" defaultValue="medium">
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>
        <button disabled={busy} type="submit">
          Add task
        </button>
      </form>

      {message && <p className="notice">{message}</p>}

      <div className="task-list">
        {visibleTasks.length ? (
          visibleTasks.map((task) => (
            <article className={`task-card ${task.completed ? "complete" : ""}`} key={task.id}>
              {editingId === task.id ? (
                <form className="project-form" onSubmit={(e) => saveTask(e, task)}>
                  <label>
                    Task title
                    <input name="title" defaultValue={task.title} required />
                  </label>
                  <label>
                    Description
                    <textarea name="description" defaultValue={task.description ?? ""} />
                  </label>
                  <label>
                    Priority
                    <select name="priority" defaultValue={task.priority}>
                      {priorities.map((priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="checkbox-label">
                    <input name="completed" type="checkbox" defaultChecked={task.completed} />
                    Completed
                  </label>
                  <div className="actions">
                    <button disabled={busy} type="submit">Save</button>
                    <button className="secondary" type="button" onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="project-card-header">
                    <div>
                      <strong>{task.title}</strong>
                      <p>{task.description || "No description."}</p>
                    </div>
                    <span className="status-badge">{task.priority}</span>
                  </div>
                  <div className="actions">
                    <button className="secondary" disabled={busy} type="button" onClick={() => toggleTask(task)}>
                      {task.completed ? "Reopen" : "Complete"}
                    </button>
                    <button className="secondary" type="button" onClick={() => setEditingId(task.id)}>
                      Edit
                    </button>
                    <button className="danger" disabled={busy} type="button" onClick={() => deleteTask(task)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          ))
        ) : (
          <p className="empty-state">No tasks for this project yet.</p>
        )}
      </div>
    </section>
  );
}
