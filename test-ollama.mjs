import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const ollama = createOpenAICompatible({
  name: 'ollama',
  baseURL: 'http://127.0.0.1:11434/v1',
});

async function main() {
  try {
    console.log("Testing Ollama connection...");
    const result = await generateText({
      model: ollama('codestral:22b-v0.1-q6_K'),
      prompt: 'Write a hello world in Python',
    });
    console.log("Success! Output:", result.text);
  } catch (error) {
    console.error("Error connecting to Ollama:", error);
  }
}

main();
