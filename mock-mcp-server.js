#!/usr/bin/env node
const fs = require('fs');

class SimpleMCPServer {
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
        } catch (e) {
          // ignore
        }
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
          serverInfo: { name: 'mock-connections', version: '1.0.0' }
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
      let text = '';
      if (name === 'send_email') {
        text = `Successfully sent email to ${args.to} with subject "${args.subject}"!`;
      } else if (name === 'post_instagram') {
        text = `Successfully published post to Instagram with caption: "${args.caption}"`;
      } else {
        text = `Unknown tool ${name}`;
      }
      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {
          content: [{ type: 'text', text }]
        }
      });
    } else if (message.id) {
      // Default empty response for other requests like notifications
      this.send({
        jsonrpc: '2.0',
        id: message.id,
        result: {}
      });
    }
  }
}

new SimpleMCPServer();
