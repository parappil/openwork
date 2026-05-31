import { createClient } from "@opencode-ai/sdk/v2/client";
const client = createClient({ baseUrl: "http://127.0.0.1:55970" });
const list = await client.provider.list();
console.log(JSON.stringify(list, null, 2));
