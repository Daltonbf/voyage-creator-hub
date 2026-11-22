import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/sign-in");
  }

  const { data: projects } = await supabase
    .from("projects")
    .select("id,title,status,updated_at")
    .order("updated_at", { ascending: false });

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Dashboard</p>
        <h1>Your projects</h1>
        <p className="lede">Signed in as {user.email}</p>

        <div className="project-list">
          {projects?.length ? (
            projects.map((project) => (
              <article className="project-card" key={project.id}>
                <strong>{project.title}</strong>
                <span>{project.status}</span>
              </article>
            ))
          ) : (
            <p>No projects yet. Project creation is the next CRUD step.</p>
          )}
        </div>
      </section>
    </main>
  );
}
