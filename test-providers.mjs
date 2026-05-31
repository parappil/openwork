import { Client } from '@opencode-ai/sdk/v2/client';

async function main() {
  const client = new Client({ baseUrl: 'http://127.0.0.1:4001' }); // Wait, is the port 4001 or 4002?
  try {
    const res = await client.provider.list({});
    console.log(JSON.stringify(res, null, 2));
  } catch (e) {
    console.error(e);
  }
}
main();
