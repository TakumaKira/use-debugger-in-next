Minimal project to learn debugger workflow in Next.js 14 (server and client).

### Scripts

```bash
npm run dev          # normal dev
npm run dev:inspect  # dev with Node inspector on 9229
```

### VSCode debugging

Launch configs in `.vscode/launch.json`:
- Run server under debugger: "Run: Next.js dev (debug)" (launches `npm run dev` with VSCode debugger)
- Launch Chrome: "Launch Chrome to http://localhost:3000"
- Compound: "Debug: Run Server + Browser" (starts both)

Alternative (attach): use `npm run dev:inspect` then "Attach: Next.js dev server".

### How to hit breakpoints

- Server (Node):
  1) Run `npm run dev:inspect`
  2) Start VSCode config: Attach: Next.js dev server
  3) Navigate to `/` or `/api/ping` and execution will pause on `debugger;`

- Client (Browser):
  1) Run `npm run dev` (or keep `dev:inspect` running)
  2) Open page and DevTools (Sources tab)
  3) Click "Client: trigger debugger()" button to pause on `debugger;`
  4) Click "Server: fetch /api/ping" to hit server `debugger;` via API

### Files of interest

- `src/app/page.tsx`: server component with `debugger;` and rendered variables
- `src/app/components/ClientDebugger.tsx`: client component with `debugger;` and API call
- `src/app/api/ping/route.ts`: API route that hits `debugger;`

### Copy‑paste setup for any Next.js app (VSCode)

Put this in `/.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Run: Next.js dev (debug)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "autoAttachChildProcesses": true,
      "restart": true,
      "skipFiles": ["<node_internals>/**", "**/node_modules/**"]
    },
    {
      "name": "Attach: Next.js dev server",
      "type": "node",
      "request": "attach",
      "port": 9229,
      "restart": true,
      "skipFiles": ["<node_internals>/**", "**/node_modules/**"]
    },
    {
      "name": "Launch Chrome to http://localhost:3000",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}"
    }
  ],
  "compounds": [
    {
      "name": "Debug: Run Server + Browser",
      "configurations": [
        "Run: Next.js dev (debug)",
        "Launch Chrome to http://localhost:3000"
      ]
    }
  ]
}
```

Notes:
- The "Run" config launches `npm run dev` under the debugger and auto‑attaches to child processes that Next spawns.
- The compound starts the server and opens the browser in one click.
- If you prefer attach mode, run your dev server with `node --inspect` (e.g., add `dev:inspect`) and use the "Attach" config.
- Server code must run on Node to hit `debugger;`. In the App Router you can pin it per file:
  - In server components or route handlers add: `export const runtime = "nodejs";`
  - If content is statically pre‑rendered and you want to debug on each request, add: `export const dynamic = "force-dynamic";`
