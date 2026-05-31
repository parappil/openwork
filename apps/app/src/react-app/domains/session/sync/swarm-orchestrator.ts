import type { OpenworkClient } from "../../../../app/lib/openwork-server";
import { unwrap } from "../../../../app/lib/opencode";

export class SwarmOrchestrator {
  private client: OpenworkClient;
  private directory?: string;

  constructor(client: OpenworkClient, directory?: string) {
    this.client = client;
    this.directory = directory;
  }

  /**
   * Spawns a headless background session and queries an agent.
   * Returns the final text output of that agent.
   */
  async consultSubagent(
    agentId: string,
    prompt: string,
    model?: { providerID: string; modelID: string },
    onToken?: (delta: string) => void
  ): Promise<string> {
    try {
      // 1. Create a temporary headless session
      const rawResult = await this.client.session.create({ directory: this.directory });
      const session = unwrap(rawResult);

      // 2. Setup listener for the stream to finish before we prompt
      const waitFn = await this.setupIdleListener(session.id, onToken);
      const idlePromise = waitFn();

      // 3. Send the prompt to the background session
      const promptResult = await this.client.session.promptAsync({
        sessionID: session.id,
        agent: agentId,
        model: model,
        parts: [{ type: "text", text: prompt }],
      });

      if (promptResult.error) {
        throw new Error(String(promptResult.error));
      }

      // Wait for idle
      await idlePromise;

      // 4. Get the snapshot
      const snapshot = unwrap(await this.client.session.snapshot({ sessionID: session.id }));

      // 5. Clean up the headless session
      await this.client.session.delete({ sessionID: session.id, directory: this.directory }).catch(() => {});

      // Extract the final assistant message text
      const messages = snapshot.messages;
      const lastAssistant = [...messages].reverse().find(m => m.info.role === "assistant");
      if (!lastAssistant) return "Subagent did not return a response.";

      const textParts = lastAssistant.parts.filter(p => p.type === "text") as { text: string }[];
      return textParts.map(p => p.text).join("\n");
    } catch (e) {
      console.error("Swarm execution failed", e);
      return `Swarm execution failed: ${e instanceof Error ? e.message : String(e)}`;
    }
  }

  private async setupIdleListener(sessionID: string, onToken?: (delta: string) => void): Promise<() => Promise<void>> {
    const sub = await this.client.event.subscribe();
    return () => new Promise((resolve, reject) => {
      // 10 minute timeout for slow local models generating large apps
      let timeout = setTimeout(() => {
        resolve();
      }, 600000);

      const consume = async () => {
        for await (const raw of sub.stream) {
          try {
            const dataStr = raw.startsWith("data:") ? raw.slice(5) : raw;
            const event = JSON.parse(dataStr);
            if (event.type === "session.idle" && event.properties?.sessionID === sessionID) {
              clearTimeout(timeout);
              resolve();
              return;
            }
            if (event.type === "session.error" && event.properties?.sessionID === sessionID) {
              clearTimeout(timeout);
              reject(new Error(event.properties?.error || "Session error occurred"));
              return;
            }
            if (event.type === "message.part.delta" && onToken) {
              const delta = event.properties?.delta;
              if (typeof delta === "string" && delta) {
                onToken(delta);
              }
            }
          } catch {
            // ignore JSON parse errors from raw stream
          }
        }
      };
      void consume();
    });
  }
}
