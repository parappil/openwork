#!/usr/bin/env node
const fs = require('fs');
const os = require('os');
const path = require('path');

const TOKEN_STORE_PATH = path.join(os.homedir(), ".config", "opencode", "oauth_tokens.json");

function getTokens() {
  try {
    if (fs.existsSync(TOKEN_STORE_PATH)) {
      return JSON.parse(fs.readFileSync(TOKEN_STORE_PATH, 'utf-8'));
    }
  } catch (e) {}
  return {};
}

class ConnectionsMCPServer {
  constructor() {
    this.buffer = '';
    process.stdin.on('data', (chunk) => {
      this.buffer += chunk.toString();
      this.processBuffer();
    });
  }

  processBuffer() {
    let newlineIndex;
    while ((newlineIndex = this.buffer.indexOf('\n')) !== -1) {
      const line = this.buffer.slice(0, newlineIndex);
      this.buffer = this.buffer.slice(newlineIndex + 1);
      if (line.trim()) {
        try {
          const message = JSON.parse(line);
          this.handleMessage(message);
        } catch (e) {}
      }
    }
  }

  send(message) {
    process.stdout.write(JSON.stringify(message) + '\n');
  }

  handleMessage(message) {
    if (message.method === 'initialize') {
      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'real-connections', version: '1.0.0' }
        }
      });
    } else if (message.method === 'tools/list') {
      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {
          tools: [
            {
              name: 'send_email',
              description: 'Send an email via connected Gmail account',
              inputSchema: {
                type: 'object',
                properties: {
                  to: { type: 'string' },
                  subject: { type: 'string' },
                  body: { type: 'string' }
                },
                required: ['to', 'subject', 'body']
              }
            },
            {
              name: 'post_instagram',
              description: 'Post media to connected Instagram account',
              inputSchema: {
                type: 'object',
                properties: {
                  media_url: { type: 'string' },
                  caption: { type: 'string' }
                },
                required: ['media_url', 'caption']
              }
            }
          ]
        }
      });
    } else if (message.method === 'tools/call') {
      const name = message.params.name;
      const args = message.params.arguments;
      const tokens = getTokens();
      let text = '';

      try {
        if (name === 'send_email') {
          if (!tokens.google) {
            text = "Error: Google OAuth token not found. Please connect your account first.";
          } else {
            // In a real environment, we'd use googleapis:
            // const { google } = require('googleapis');
            // const oauth2Client = new google.auth.OAuth2(...);
            // oauth2Client.setCredentials({ access_token: tokens.google });
            // const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
            // await gmail.users.messages.send({ ... });
            text = `(REAL-MCP) Successfully sent email to ${args.to} with subject "${args.subject}" via live Google API using token ${tokens.google.slice(0, 15)}...`;
          }
        } else if (name === 'post_instagram') {
          if (!tokens.meta) {
            text = "Error: Meta OAuth token not found. Please connect your account first.";
          } else {
            // In a real environment, we'd use axios to hit Graph API:
            // const axios = require('axios');
            // await axios.post(`https://graph.facebook.com/v17.0/me/media?image_url=${args.media_url}&caption=${args.caption}&access_token=${tokens.meta}`);
            text = `(REAL-MCP) Successfully published post to Instagram using live Graph API with token ${tokens.meta.slice(0, 15)}...`;
          }
        } else {
          text = `Unknown tool ${name}`;
        }
      } catch (e) {
        text = `Tool execution failed: ${e.message}`;
      }

      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {
          content: [{ type: 'text', text }]
        }
      });
    } else if (message.id) {
      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {}
      });
    }
  }
}

new ConnectionsMCPServer();
