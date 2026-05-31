import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { listAgents } from "./agents.js";
import { tmpdir } from "node:os";

describe("agents", () => {
  test("listAgents returns empty array when no agents directory exists", async () => {
    const workspaceRoot = join(tmpdir(), "openwork-test-agents-empty-" + Date.now());
    await mkdir(workspaceRoot, { recursive: true });
    
    try {
      const items = await listAgents(workspaceRoot);
      expect(items).toEqual([]);
    } finally {
      await rm(workspaceRoot, { recursive: true, force: true });
    }
  });

  test("listAgents returns custom agents and router", async () => {
    const workspaceRoot = join(tmpdir(), "openwork-test-agents-" + Date.now());
    const opencodeDir = join(workspaceRoot, ".opencode");
    const agentsDir = join(opencodeDir, "agents");
    const testNsDir = join(agentsDir, "test-ns");
    
    await mkdir(testNsDir, { recursive: true });
    
    // Create router
    await writeFile(join(opencodeDir, "opencode-router.md"), "# Router");
    
    // Create custom agent
    await writeFile(join(testNsDir, "my-agent.md"), "# Custom Agent");
    
    // Create non-agent file
    await writeFile(join(testNsDir, "not-an-agent.txt"), "hello");
    
    try {
      const items = await listAgents(workspaceRoot);
      expect(items).toHaveLength(2);
      
      const router = items.find(i => i.isRouter);
      expect(router).toBeDefined();
      expect(router?.name).toBe("Router");
      expect(router?.namespace).toBe("system");
      
      const custom = items.find(i => !i.isRouter);
      expect(custom).toBeDefined();
      expect(custom?.name).toBe("my-agent");
      expect(custom?.namespace).toBe("test-ns");
      expect(custom?.path).toBe(".opencode/agents/test-ns/my-agent.md");
    } finally {
      await rm(workspaceRoot, { recursive: true, force: true });
    }
  });
});
