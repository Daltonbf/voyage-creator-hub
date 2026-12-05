import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectManager from "./project-manager";
import type { Project } from "@/types/database";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/sign-in");
  }

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("updated_at", { ascending: false });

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

      {error ? (
        <p className="error">Unable to load projects: {error.message}</p>
      ) : (
        <ProjectManager initialProjects={(projects ?? []) as Project[]} />
      )}
    </main>
  );
}
