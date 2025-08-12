"use client";

import { useCallback, useState } from "react";

export default function ClientDebugger() {
  const [result, setResult] = useState<string>("");

  const handleClientDebug = useCallback(() => {
    const localVariables = {
      message: "Hello from client",
      nowIso: new Date().toISOString(),
      randomNumber: Math.random(),
    };

    // Client-side breakpoint example. Open DevTools to hit this.
    debugger;

    setResult(JSON.stringify(localVariables, null, 2));
  }, []);

  const callServer = useCallback(async () => {
    const param = Math.random().toString(36).slice(2, 8);
    const res = await fetch(`/api/ping?x=${param}`);
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  }, []);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={handleClientDebug}>Client: trigger debugger()</button>
        <button onClick={callServer}>Server: fetch /api/ping (debugger)</button>
      </div>
      <pre style={{ padding: 12, background: "#111", color: "#0f0", borderRadius: 8 }}>
        {result || "(result will appear here)"}
      </pre>
    </div>
  );
}


