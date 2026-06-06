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
      <section className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl md:grid-cols-[1.05fr_0.95fr]">
        <div className="bg-slate-950 p-6 text-white md:p-8">
          <p className="text-xs font-black uppercase text-amber-300">Exam Planner Admin</p>
          <h1 className="mt-4 max-w-lg text-4xl font-black leading-none tracking-normal md:text-6xl">
            Lock in the day before the day starts.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-slate-300 md:text-base">
            PostgreSQL-backed progress for GATE ME, CAT, DA, JAM, gym, revision, mocks, backlog, notes, and daily scores.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-2 text-sm">
            <div className="border border-white/10 bg-white/5 p-3">
              <p className="text-2xl font-black">246</p>
              <p className="text-slate-400">days</p>
            </div>
            <div className="border border-white/10 bg-white/5 p-3">
              <p className="text-2xl font-black">9</p>
              <p className="text-slate-400">checks</p>
            </div>
            <div className="border border-white/10 bg-white/5 p-3">
              <p className="text-2xl font-black">DB</p>
              <p className="text-slate-400">saved</p>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs font-black uppercase text-emerald-700">Secure access</p>
          <h2 className="mt-3 text-3xl font-black leading-none text-slate-950">Sign in</h2>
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
        </div>
      </section>
    </main>
  );
}
