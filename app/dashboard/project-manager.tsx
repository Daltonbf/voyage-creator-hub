"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Project, ProjectStatus } from "@/types/database";

type Props = {
  initialProjects: Project[];
};

const statusOptions: { value: ProjectStatus; label: string }[] = [
  { value: "idea", label: "Idea" },
  { value: "planning", label: "Planning" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

export default function ProjectManager({ initialProjects }: Props) {
  const [projects, setProjects] = useState(initialProjects);
  const [editing, setEditing] = useState<Project | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const sortedProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) =>
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      ),
    [projects]
  );

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error ?? "Unable to create project.");
      setBusy(false);
      return;
    }

    setProjects((current) => [result.project, ...current]);
    event.currentTarget.reset();
    setMessage("Project created.");
    setBusy(false);
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;

    setBusy(true);
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/projects/${editing.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        status: form.get("status"),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error ?? "Unable to update project.");
      setBusy(false);
      return;
    }

    setProjects((current) =>
      current.map((project) =>
        project.id === result.project.id ? result.project : project
      )
    );
    setEditing(null);
    setMessage("Project updated.");
    setBusy(false);
  }

  async function deleteProject(project: Project) {
    const confirmed = window.confirm(
      `Delete "${project.title}"? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusy(true);
    setMessage("");

    const response = await fetch(`/api/projects/${project.id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error ?? "Unable to delete project.");
      setBusy(false);
      return;
    }

    setProjects((current) =>
      current.filter((item) => item.id !== project.id)
    );
    if (editing?.id === project.id) setEditing(null);
    setMessage("Project deleted.");
    setBusy(false);
  }

  return (
    <div className="dashboard-grid">
      <section className="panel">
        <h2>Create project</h2>
        <form className="project-form" onSubmit={createProject}>
          <label>
            Project title
            <input name="title" maxLength={120} required />
          </label>

          <label>
            Description
            <textarea name="description" rows={4} />
          </label>

          <button disabled={busy} type="submit">
            {busy ? "Working..." : "Create project"}
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Workspace</p>
            <h2>Your projects</h2>
          </div>
          <span className="count-badge">{projects.length}</span>
        </div>

        {message && <p className="notice">{message}</p>}

        <div className="project-list">
          {sortedProjects.length ? (
            sortedProjects.map((project) => (
              <article className="project-card" key={project.id}>
                {editing?.id === project.id ? (
                  <form className="project-form" onSubmit={saveProject}>
                    <label>
                      Project title
                      <input
                        name="title"
                        defaultValue={project.title}
                        maxLength={120}
                        required
                      />
                    </label>

                    <label>
                      Description
                      <textarea
                        name="description"
                        rows={3}
                        defaultValue={project.description ?? ""}
                      />
                    </label>

                    <label>
                      Status
                      <select name="status" defaultValue={project.status}>
                        {statusOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="actions">
                      <button disabled={busy} type="submit">
                        Save
                      </button>
                      <button
                        className="secondary"
                        type="button"
                        onClick={() => setEditing(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="project-card-header">
                      <div>
                        <strong>{project.title}</strong>
                        <p>{project.description || "No description yet."}</p>
                      </div>
                      <span className="status-badge">
                        {project.status.replace("_", " ")}
                      </span>
                    </div>

                    <div className="actions">
                      <button
                        className="secondary"
                        type="button"
                        onClick={() => setEditing(project)}
                      >
                        Edit
                      </button>
                      <button
                        className="danger"
                        disabled={busy}
                        type="button"
                        onClick={() => deleteProject(project)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))
          ) : (
            <p className="empty-state">
              No projects yet. Create your first project to get started.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
