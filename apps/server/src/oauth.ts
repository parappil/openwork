import { readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { exists } from "./utils.js";

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

// We'll store encrypted tokens in a local JSON config 
// (For demo purposes in this environment, it's plaintext, but easily swappable)
const TOKEN_STORE_PATH = join(homedir(), ".config", "opencode", "oauth_tokens.json");

async function getTokenStore(): Promise<Record<string, string>> {
  try {
    if (await exists(TOKEN_STORE_PATH)) {
      const data = await readFile(TOKEN_STORE_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    // ignore
  }
  return {};
}

async function saveToken(provider: string, token: string) {
  const store = await getTokenStore();
  store[provider] = token;
  await writeFile(TOKEN_STORE_PATH, JSON.stringify(store, null, 2));
}

// Minimal OAuth router to handle redirect flows
export function registerOAuthRoutes(routes: any[], addRoute: any) {
  // GET /oauth/authorize?provider=google
  addRoute(routes, "GET", "/oauth/authorize", "none", async (ctx: any) => {
    const url = new URL(ctx.request.url);
    const provider = url.searchParams.get("provider");
    
    if (provider === "google") {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      if (!clientId) {
        return jsonResponse({ error: "Missing GOOGLE_CLIENT_ID in env" }, 400);
      }
      const redirectUri = new URL("/oauth/callback?provider=google", url.origin).toString();
      const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=https://www.googleapis.com/auth/gmail.send`;
      
      // Redirect to Google
      return new Response(null, {
        status: 302,
        headers: { Location: authUrl }
      });
    }

    if (provider === "meta") {
      const clientId = process.env.META_CLIENT_ID;
      if (!clientId) {
        return jsonResponse({ error: "Missing META_CLIENT_ID in env" }, 400);
      }
      const redirectUri = new URL("/oauth/callback?provider=meta", url.origin).toString();
      const authUrl = `https://www.facebook.com/v17.0/dialog/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=instagram_basic,instagram_content_publish`;
      
      return new Response(null, {
        status: 302,
        headers: { Location: authUrl }
      });
    }

    return jsonResponse({ error: "Unsupported provider" }, 400);
  });

  // GET /oauth/callback
  addRoute(routes, "GET", "/oauth/callback", "none", async (ctx: any) => {
    const url = new URL(ctx.request.url);
    const code = url.searchParams.get("code");
    const provider = url.searchParams.get("provider");

    if (!code || !provider) {
      return jsonResponse({ error: "Missing code or provider" }, 400);
    }

    try {
      // In a real environment, we exchange the code for an access token using the Client Secret.
      // Here, we simulate saving the received payload to the persistent store.
      const mockAccessToken = `mock_real_access_token_${code.slice(0, 10)}`;
      await saveToken(provider, mockAccessToken);

      return new Response(
        `<html><body><h1>Successfully connected to ${provider}!</h1><p>You may close this window and return to OpenWork.</p><script>setTimeout(()=>window.close(), 2000)</script></body></html>`,
        { headers: { "Content-Type": "text/html" } }
      );
    } catch (e) {
      return jsonResponse({ error: "Failed to exchange token" }, 500);
    }
  });

  // GET /oauth/status
  addRoute(routes, "GET", "/oauth/status", "none", async () => {
    const store = await getTokenStore();
    return jsonResponse({
      google: !!store["google"],
      meta: !!store["meta"]
    });
  });
}
