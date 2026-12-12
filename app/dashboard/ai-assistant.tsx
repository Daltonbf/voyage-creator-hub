"use client";

import { FormEvent, useState } from "react";

export default function AiAssistant() {
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSuggestion("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ concept: form.get("concept") }),
    });

    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Unable to generate suggestions.");
      setBusy(false);
      return;
    }

    setSuggestion(result.suggestion);
    setBusy(false);
  }

  return (
    <section className="panel wide-panel">
      <p className="eyebrow">AI Creator Assistant</p>
      <h2>Develop an idea</h2>
      <form className="project-form" onSubmit={generate}>
        <label>
          Game or world concept
          <textarea
            name="concept"
            rows={5}
            minLength={10}
            maxLength={3000}
            placeholder="Describe the world, story, or game idea you want help developing..."
            required
          />
        </label>
        <button disabled={busy} type="submit">
          {busy ? "Generating..." : "Generate ideas"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {suggestion && <pre className="ai-output">{suggestion}</pre>}
    </section>
  );
}
