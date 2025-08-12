import ClientDebugger from "./components/ClientDebugger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function Home() {
  const serverVariables = {
    message: "Hello from server",
    nowIso: new Date().toISOString(),
    randomNumber: Math.random(),
  } as const;

  // Server-side breakpoint example. Attach Node debugger to hit this.
  debugger;

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16, display: "grid", gap: 16 }}>
      <h1>Next.js minimal debugger demo</h1>
      <p>
        This page demonstrates hitting <code>debugger;</code> in both server and client code.
      </p>
      <section style={{ display: "grid", gap: 8 }}>
        <h2>Server variables (render time)</h2>
        <pre style={{ padding: 12, background: "#111", color: "#0ff", borderRadius: 8 }}>
          {JSON.stringify(serverVariables, null, 2)}
        </pre>
        <p>
          API route for server debugging: <a href="/api/ping" target="_blank" rel="noreferrer">/api/ping</a>
        </p>
      </section>
      <section style={{ display: "grid", gap: 8 }}>
        <h2>Client and server triggers</h2>
        <ClientDebugger />
      </section>
    </main>
  );
}
