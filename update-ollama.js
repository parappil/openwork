const fs = require('fs');
const path = require('path');
const os = require('os');

async function main() {
  try {
    const res = await fetch('http://127.0.0.1:11434/api/tags');
    const data = await res.json();
    const models = data.models || [];
    
    const modelsConfig = {};
    for (const model of models) {
      modelsConfig[model.name] = { name: model.name };
    }

    const configPath = path.join(os.homedir(), '.config', 'opencode', 'opencode.json');
    const configRaw = fs.readFileSync(configPath, 'utf8');
    const config = JSON.parse(configRaw);
    
    if (!config.provider) config.provider = {};
    
    config.provider.ollama = {
      npm: "@ai-sdk/openai-compatible",
      name: "Ollama",
      options: {
        baseURL: "http://127.0.0.1:11434/v1"
      },
      models: modelsConfig
    };

    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n');
    console.log("Successfully updated opencode.json with new Ollama models!");
  } catch (error) {
    console.error("Failed to update:", error);
  }
}
main();
