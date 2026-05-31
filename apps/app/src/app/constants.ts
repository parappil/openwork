import type { ModelRef, SuggestedPlugin } from "./types";
import { t } from "../i18n";
import { readDenBootstrapConfig } from "./lib/den";

export const MODEL_PREF_KEY = "openwork.defaultModel";
export const SESSION_MODEL_PREF_KEY = "openwork.sessionModels";
export const THINKING_PREF_KEY = "openwork.showThinking";
export const VARIANT_PREF_KEY = "openwork.modelVariant";
export const LANGUAGE_PREF_KEY = "openwork.language";
export const HIDE_TITLEBAR_PREF_KEY = "openwork.hideTitlebar";

export const DEFAULT_MODEL: ModelRef = {
  providerID: "opencode",
  modelID: "big-pickle",
};

export const SUGGESTED_PLUGINS: SuggestedPlugin[] = [];

export type ExtensionKind = "mcp" | "plugin" | "skill" | "ui-control";

export type McpDirectoryInfo = {
  id?: string;
  /** Display name shown in the UI. */
  name: string;
  /** Safe server name for opencode.jsonc (alphanumeric, - and _ only). Auto-derived from name if omitted. */
  serverName?: string;
  description: string;
  url?: string;
  type?: "remote" | "local";
  command?: string[];
  oauth: boolean;
  /** Extension category for UI grouping. Defaults to "mcp". */
  kind?: ExtensionKind;
  /** Simple Icons slug for brand icon (e.g. "notion", "stripe", "figma"). */
  iconSlug?: string;
  /** Direct icon URL (e.g. local SVG). Takes priority over iconSlug. */
  iconSrc?: string;
  /** Custom environment variables to override when launching the MCP */
  environment?: Record<string, string>;
  /** Required environment variables for local launch. Will be prompted in the UI */
  envKeys?: string[];
};

/** Derive a safe MCP server name from a display name or explicit serverName. */
export function getMcpServerName(entry: McpDirectoryInfo): string {
  if (entry.serverName) return entry.serverName;
  return entry.name
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "mcp";
}

export const MCP_QUICK_CONNECT: McpDirectoryInfo[] = [
  {
    get name() { return t("mcp.quick_connect_notion_title"); },
    serverName: "notion",
    get description() { return t("mcp.quick_connect_notion_desc"); },
    url: "https://mcp.notion.com/mcp",
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "notion",
  },
  {
    get name() { return t("mcp.quick_connect_linear_title"); },
    serverName: "linear",
    get description() { return t("mcp.quick_connect_linear_desc"); },
    url: "https://mcp.linear.app/mcp",
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "linear",
  },
  {
    get name() { return t("mcp.quick_connect_sentry_title"); },
    serverName: "sentry",
    get description() { return t("mcp.quick_connect_sentry_desc"); },
    url: "https://mcp.sentry.dev/mcp",
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "sentry",
  },
  {
    get name() { return t("mcp.quick_connect_stripe_title"); },
    serverName: "stripe",
    get description() { return t("mcp.quick_connect_stripe_desc"); },
    url: "https://mcp.stripe.com",
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "stripe",
  },
  {
    get name() { return t("mcp.quick_connect_context7_title"); },
    serverName: "context7",
    get description() { return t("mcp.quick_connect_context7_desc"); },
    url: "https://mcp.context7.com/mcp",
    type: "remote",
    oauth: false,
    kind: "mcp",
    iconSlug: "semanticscholar",
  },
  {
    get name() { return t("mcp.quick_connect_openwork_cloud_title"); },
    serverName: "openwork-cloud",
    get description() { return t("mcp.quick_connect_openwork_cloud_desc"); },
    get url() {
      try {
        return `${readDenBootstrapConfig().baseUrl.replace(/\/+$/, "")}/mcp`;
      } catch {
        return "https://app.openworklabs.com/mcp";
      }
    },
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSrc: "/openwork-mark.svg",
  },
  {
    get name() { return t("mcp.quick_connect_openwork_ui_title"); },
    serverName: "openwork-ui",
    get description() { return t("mcp.quick_connect_openwork_ui_desc"); },
    type: "local",
    // Dev builds replace this with the local checkout path before writing config.
    command: ["npx", "-y", "openwork-ui-mcp"],
    oauth: false,
    kind: "ui-control",
    iconSrc: "/openwork-mark.svg",
  },
  {
    get name() { return "Gmail"; },
    serverName: "gmail",
    get description() { return "Access emails, drafts, and labels in your Gmail account."; },
    url: "https://mcp.gmail.com/mcp",
    command: ["npx", "-y", "@modelcontextprotocol/server-google-gmail"],
    envKeys: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "gmail",
  },
  {
    get name() { return "Yahoo Mail"; },
    serverName: "yahoo",
    get description() { return "Access and manage emails in your Yahoo account."; },
    url: "https://mcp.yahoo.com/mcp",
    command: ["npx", "-y", "@modelcontextprotocol/server-yahoo-mail"],
    envKeys: ["YAHOO_CLIENT_ID", "YAHOO_CLIENT_SECRET"],
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "yahoo",
  },
  {
    get name() { return "Outlook"; },
    serverName: "outlook",
    get description() { return "Connect to your Microsoft Outlook email and calendar."; },
    url: "https://mcp.outlook.com/mcp",
    command: ["npx", "-y", "@modelcontextprotocol/server-outlook"],
    envKeys: ["OUTLOOK_CLIENT_ID", "OUTLOOK_CLIENT_SECRET"],
    type: "remote",
    oauth: true,
    kind: "mcp",
    iconSlug: "microsoftoutlook",
  },
];
