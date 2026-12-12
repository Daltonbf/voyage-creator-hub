import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectManager from "./project-manager";
import TaskManager from "./task-manager";
import AiAssistant from "./ai-assistant";
import type { Project, ProjectTask } from "@/types/database";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/sign-in");
  }

  const [{ data: projects, error: projectError }, { data: tasks, error: taskError }] =
    await Promise.all([
      supabase
        .from("projects")
        .select("*")
        .order("updated_at", { ascending: false }),
      supabase
        .from("project_tasks")
        .select("*")
        .order("created_at", { ascending: true }),
    ]);

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Voyage Creator Hub</p>
          <h1>Creator Dashboard</h1>
          <p className="lede">Signed in as {user.email}</p>
        </div>

        <form action="/auth/sign-out" method="post">
          <button className="secondary" type="submit">
            Sign out
          </button>
        </form>
      </header>

      {projectError || taskError ? (
        <p className="error">
          Unable to load workspace: {projectError?.message || taskError?.message}
        </p>
      ) : (
        <>
          <ProjectManager initialProjects={(projects ?? []) as Project[]} />
          <div className="dashboard-section">
            <TaskManager
              projects={(projects ?? []) as Project[]}
              initialTasks={(tasks ?? []) as ProjectTask[]}
            />
          </div>
          <div className="dashboard-section">
            <AiAssistant />
          </div>
        </>
      )}
    </main>
  );
}
