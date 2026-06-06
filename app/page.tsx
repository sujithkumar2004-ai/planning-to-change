"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    setIsLoading(false);

    if (!response.ok) {
      setError("Invalid admin credentials");
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-8">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-2xl">
        <p className="text-xs font-black uppercase text-emerald-700">Exam Planner Admin</p>
        <h1 className="mt-3 text-4xl font-black leading-none text-slate-950">Sign in to your planner</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Progress, notes, scores, and seeded planner days are stored in PostgreSQL.
        </p>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-black text-slate-800">
            Username
            <input
              className="min-h-11 rounded-md border border-slate-300 px-3 outline-none ring-emerald-500 focus:ring-2"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label className="grid gap-2 text-sm font-black text-slate-800">
            Password
            <input
              className="min-h-11 rounded-md border border-slate-300 px-3 outline-none ring-emerald-500 focus:ring-2"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}
          <button
            className="min-h-11 rounded-md bg-slate-950 px-4 font-black text-white disabled:opacity-50"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Signing in..." : "Open dashboard"}
          </button>
        </form>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Defaults for local setup are `admin` / `planner-2026`. Change them with `ADMIN_USERNAME` and
          `ADMIN_PASSWORD`.
        </p>
      </section>
    </main>
  );
}
