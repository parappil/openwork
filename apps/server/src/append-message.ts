import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import Database from "better-sqlite3";
import { resolveOpencodeDbPath } from "./opencode-db.js";

function randomBase62(length: number): string {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const bytes = randomBytes(length);
  let output = "";
  for (let index = 0; index < length; index += 1) {
    output += chars[bytes[index]! % 62];
  }
  return output;
}

function ascendingId(prefix: "msg" | "prt", timestamp: number, counter: number): string {
  const now = BigInt(timestamp) * 0x1000n + BigInt(counter);
  const bytes = Buffer.alloc(6);
  for (let index = 0; index < 6; index += 1) {
    bytes[index] = Number((now >> BigInt(40 - 8 * index)) & 0xffn);
  }
  return `${prefix}_${bytes.toString("hex")}${randomBase62(14)}`;
}

export function appendOpencodeSessionMessage(input: {
  sessionId: string;
  workspaceRoot: string;
  messages: Array<{ role: "assistant" | "user"; text: string }>;
  modelID: string;
  dbPath?: string;
  now?: number;
}): { inserted: number } {
  const sessionId = input.sessionId.trim();
  if (!sessionId) throw new Error("sessionId is required");
  const messages = input.messages.filter((item) => item.text.trim());
  if (!messages.length) return { inserted: 0 };

  const dbPath = input.dbPath?.trim() || resolveOpencodeDbPath();
  if (!existsSync(dbPath)) throw new Error(`OpenCode database not found at ${dbPath}`);

  const db = new Database(dbPath);
  db.exec("PRAGMA foreign_keys = ON");

  try {
    const run = db.transaction(() => {
      const session = db.prepare("select id from session where id = ?1").get(sessionId);
      if (!session) throw new Error(`OpenCode session not found: ${sessionId}`);

      const lastMsg = db.prepare("select id from message where session_id = ?1 order by time_created desc limit 1").get(sessionId) as { id: string } | undefined;

      const insertMessage = db.prepare(
        "insert into message (id, session_id, time_created, time_updated, data) values (?1, ?2, ?3, ?4, ?5)",
      );
      const insertPart = db.prepare(
        "insert into part (id, message_id, session_id, time_created, time_updated, data) values (?1, ?2, ?3, ?4, ?5, ?6)",
      );
      const updateSession = db.prepare("update session set time_updated = ?2 where id = ?1");

      const startedAt = input.now ?? Date.now();
      let counter = 0;
      let lastUserId: string | null = lastMsg?.id ?? null;

      messages.forEach((item, index) => {
        const createdAt = startedAt + index;
        counter += 1;
        const messageId = ascendingId("msg", createdAt, counter);
        counter += 1;
        const partId = ascendingId("prt", createdAt, counter);

        const messageData =
          item.role === "user"
            ? {
                role: "user",
                time: { created: createdAt },
                summary: { diffs: [] },
                agent: "openwork",
                model: { providerID: "ollama", modelID: input.modelID },
              }
            : {
                role: "assistant",
                time: { created: createdAt, completed: createdAt },
                parentID: lastUserId ?? messageId,
                modelID: input.modelID,
                providerID: "ollama",
                mode: "openwork",
                agent: "openwork",
                path: { cwd: input.workspaceRoot, root: input.workspaceRoot },
                cost: 0,
                tokens: { input: 0, output: 0, reasoning: 0, cache: { read: 0, write: 0 } },
              };

        insertMessage.run(messageId, sessionId, createdAt, createdAt, JSON.stringify(messageData));
        insertPart.run(
          partId,
          messageId,
          sessionId,
          createdAt,
          createdAt,
          JSON.stringify({ type: "text", text: item.text.trim() }),
        );

        if (item.role === "user") lastUserId = messageId;
      });

      updateSession.run(sessionId, startedAt + messages.length);
      return { inserted: messages.length };
    });

    return run();
  } finally {
    db.close();
  }
}
