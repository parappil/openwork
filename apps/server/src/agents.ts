import { join } from "node:path";
import { readdir } from "node:fs/promises";
import { exists } from "./utils.js";

export type AgentItem = {
  name: string;
  namespace: string;
  description: string;
  path: string;
  isRouter: boolean;
};

export async function listAgents(workspaceRoot: string): Promise<AgentItem[]> {
  const agentsDir = join(workspaceRoot, ".opencode", "agents");
  const items: AgentItem[] = [];

  // Add the main router agent if it exists
  const routerPath = join(workspaceRoot, ".opencode", "opencode-router.md");
  if (await exists(routerPath)) {
    items.push({
      name: "Router",
      namespace: "system",
      description: "Main workspace routing agent",
      path: ".opencode/opencode-router.md",
      isRouter: true,
    });
  }

  if (await exists(agentsDir)) {
    try {
      const namespaces = await readdir(agentsDir, { withFileTypes: true });
      for (const nsEntry of namespaces) {
        if (!nsEntry.isDirectory()) continue;
        const nsDir = join(agentsDir, nsEntry.name);
        const agents = await readdir(nsDir, { withFileTypes: true });
        for (const agentEntry of agents) {
          if (!agentEntry.isFile() || !agentEntry.name.endsWith(".md")) continue;
          const name = agentEntry.name.slice(0, -3); // remove .md
          items.push({
            name,
            namespace: nsEntry.name,
            description: "Custom agent", // Ideally parsed from frontmatter, but we keep it simple here
            path: `.opencode/agents/${nsEntry.name}/${agentEntry.name}`,
            isRouter: false,
          });
        }
      }
    } catch (err) {
      // Ignore read errors
    }
  }

  return items;
}
