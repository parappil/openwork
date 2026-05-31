import { Client } from './node_modules/.pnpm/@opencode-ai+sdk@1.14.38/node_modules/@opencode-ai/sdk/dist/v2/client.js';

async function main() {
  const client = new Client({ baseUrl: 'http://127.0.0.1:51928' });
  try {
    const res = await client.provider.list({});
    console.log(JSON.stringify(res, null, 2));
  } catch (e) {
    console.error(e);
  }
}
main();
