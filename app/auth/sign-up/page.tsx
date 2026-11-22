"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Account created. Check your email if confirmation is enabled.");
    router.refresh();
  }

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Voyage Creator Hub</p>
        <h1>Create account</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input name="email" type="email" required />
          </label>

          <label>
            Password
            <input name="password" type="password" minLength={6} required />
          </label>

          {error && <p className="error">{error}</p>}
          {message && <p>{message}</p>}

          <button type="submit">Create account</button>
        </form>
      </section>
    </main>
  );
}
