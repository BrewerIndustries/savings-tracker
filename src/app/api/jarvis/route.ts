import { NextResponse } from "next/server";

// GET /api/jarvis — the ops Jarvis's `apps` tool may run against this app.
// Contract: jarvis-dashboard/NEW-PROJECT.md "Platform contract" + jarvis/tools/apps.py.
// Reading goals and logging one deposit only. Allocation, goal edits and deletes
// stay in the UI on purpose.
export function GET() {
  return NextResponse.json({
    app: "Savings Goals",
    ops: [
      { name: "list_goals", method: "GET", path: "/api/goals", tier: "read",
        description: "Every goal with target, deadline, saved amount (cents) and its contributions." },
      { name: "log_contribution", method: "POST", path: "/api/goals/{id}/contributions", tier: "write",
        description: "Log a deposit (positive cents) or withdrawal (negative cents) on one goal.",
        params: { id: "goal id (required)", cents: "integer (required)", note: "string" } },
    ],
  });
}
