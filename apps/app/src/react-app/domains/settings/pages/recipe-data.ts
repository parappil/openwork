export type RecipeField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  isModelSelector?: boolean;
};

export type RecipeItem = {
  id: string;
  name: string;
  description: string;
  agents: string[];
  status: "idle" | "running" | "scheduled";
  icon?: string;
  fields: RecipeField[];
  promptTemplate: (data: Record<string, string>) => string;
};

export const RECIPES: RecipeItem[] = [
  // Existing Recipes
  {
    id: "rec-1",
    name: "Social Media Auto-Publisher",
    description: "Drafts a post with WriterAgent, reviews it with EditorAgent, and posts via Meta MCP.",
    agents: ["writer", "editor"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/instagram",
    fields: [
      { name: "topic", label: "Post Topic", type: "text", placeholder: "Our new AI features" },
      { name: "tone", label: "Tone", type: "select", options: ["Professional", "Casual", "Hype", "Educational"] },
      { name: "platforms", label: "Platforms", type: "select", options: ["Twitter/X", "LinkedIn", "Instagram", "All Platforms"] },
      { name: "connector", label: "Social Media Connector", type: "select", options: ["Auto (Best Available)", "Buffer MCP", "Hootsuite", "Direct API"] },
      { name: "api_key", label: "Connector API Key / Token", type: "text", placeholder: "Optional: Provide token to connect instantly" }
    ],
    promptTemplate: (data) => `You are a social media expert. Draft a ${data.tone} social media post about "${data.topic}" suitable for ${data.platforms}. Make it engaging and include relevant hashtags. Then review and polish it for grammar, tone, and engagement. Finally, prepare to post it using the ${data.connector} integration.${data.api_key ? ` Use the following API key to connect: ${data.api_key}` : ""}`
  },
  {
    id: "rec-2",
    name: "Daily Inbox Summarizer",
    description: "Reads Gmail via MCP, extracts important items, and drafts summaries.",
    agents: ["researcher"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/gmail",
    fields: [
      { name: "count", label: "Number of emails", type: "select", options: ["3 most urgent", "Top 5", "All unread"] }
    ],
    promptTemplate: (data) => `Check my unread emails via Gmail MCP and summarize the ${data.count} ones. Extract key action items and deadlines from each email.`
  },
  {
    id: "rec-3",
    name: "Customer Support Triage",
    description: "Reads latest Zendesk tickets, categorizes severity, and drafts replies.",
    agents: ["classifier", "support_agent"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/zendesk",
    fields: [
      { name: "product", label: "Product Context", type: "text", placeholder: "e.g. OpenWork Pro" },
      { name: "count", label: "Ticket Count", type: "select", options: ["5 latest", "10 latest"] }
    ],
    promptTemplate: (data) => `Read the ${data.count} Zendesk tickets for ${data.product}. For each ticket: categorize severity (Critical/High/Medium/Low), identify the core issue, and draft an appropriate automated reply.`
  },
  {
    id: "rec-4",
    name: "Competitor Analysis Monitor",
    description: "Scrapes competitor websites daily to summarize changes and alert via Slack.",
    agents: ["scraper", "analyst"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/apple",
    fields: [
      { name: "competitor", label: "Competitor URL", type: "text", placeholder: "e.g. apple.com" },
      { name: "focus", label: "Focus Area", type: "text", placeholder: "e.g. iPhone specs, pricing" }
    ],
    promptTemplate: (data) => `Analyze the competitor website ${data.competitor}. Focus on ${data.focus}. Summarize any recent updates, pricing changes, and new product announcements. Present findings in a structured report.`
  },
  {
    id: "rec-5",
    name: "Weekly Newsletter Generator",
    description: "Curates top news from HackerNews/Twitter and drafts a personalized newsletter.",
    agents: ["curator", "writer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/ycombinator",
    fields: [
      { name: "topic", label: "Newsletter Topic", type: "text", placeholder: "e.g. AI trends, Startups" },
      { name: "length", label: "Length", type: "select", options: ["Short (3 paragraphs)", "Medium (5 paragraphs)", "Long (full article)"] }
    ],
    promptTemplate: (data) => `Search for the top recent news about "${data.topic}". Then write a ${data.length} newsletter draft. Include an engaging subject line, brief summaries of each story, and links where possible.`
  },
  {
    id: "rec-6",
    name: "Meeting Action Extractor",
    description: "Analyzes meeting transcripts to extract action items, owners, and deadlines.",
    agents: ["analyzer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/googlemeet",
    fields: [
      { name: "transcript", label: "Transcript Source", type: "text", placeholder: "Paste URL or text snippet" }
    ],
    promptTemplate: (data) => `Analyze the following meeting transcript and extract all action items, owners, and deadlines. Present them in a clear table format:\n\n${data.transcript}`
  },
  {
    id: "rec-7",
    name: "Automated Code Reviewer",
    description: "Reviews the latest commit, suggests optimizations, and generates a README update.",
    agents: ["senior_dev", "tech_writer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/github",
    fields: [
      { name: "branch", label: "Branch or Commit", type: "text", placeholder: "main or commit hash" }
    ],
    promptTemplate: (data) => `Review the latest commit on branch "${data.branch}". Suggest code optimizations, identify potential bugs, and then generate an updated README section reflecting the changes.`
  },
  
  // Application Development Recipes
  {
    id: "rec-8",
    name: "Web Application Builder",
    description: "Scaffolds a complete web app with frontend UI, routing, and backend integration.",
    agents: ["architect", "frontend_dev", "backend_dev"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/react",
    fields: [
      { name: "type", label: "App Type", type: "select", options: ["Dashboard", "E-commerce", "Blog", "SaaS Tool", "Portfolio", "Landing Page", "CRM", "Project Management"] },
      { name: "stack", label: "Tech Stack", type: "select", options: ["React + Vite", "Next.js", "Vue", "SolidJS", "Svelte", "HTML + CSS + JS"] },
      { name: "features", label: "Key Features", type: "textarea", placeholder: "e.g. User auth, Stripe payments, Dark mode, Admin panel" }
    ],
    promptTemplate: (data) => `Build a complete ${data.stack} ${data.type} web application with the following features: ${data.features}.\n\nPlease:\n1. Create the project architecture plan\n2. Implement the full frontend UI with responsive design\n3. Set up routing and navigation\n4. Create mock backend APIs where needed\n5. Include proper error handling and loading states`
  },
  {
    id: "rec-9",
    name: "Music Generator",
    description: "Composes original background tracks or full songs using connected audio AI models.",
    agents: ["composer", "audio_engineer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/spotify",
    fields: [
      { name: "genre", label: "Genre", type: "select", options: ["Lo-Fi Chill", "Epic Orchestral", "Synthwave", "Corporate Ambient", "Jazz", "Hip Hop Beat", "Classical Piano", "Electronic/EDM"] },
      { name: "mood", label: "Mood", type: "text", placeholder: "e.g. Uplifting, Melancholic, Energetic" },
      { name: "duration", label: "Duration (seconds)", type: "text", placeholder: "e.g. 60" },
      { name: "instruments", label: "Key Instruments", type: "text", placeholder: "e.g. Piano, Guitar, Synth pads" }
    ],
    promptTemplate: (data) => `Generate a ${data.duration}-second ${data.genre} music track with a ${data.mood} mood.\n\nKey instruments: ${data.instruments || "Default for genre"}\n\nPlease:\n1. Create a detailed musical composition plan (structure, tempo, key)\n2. Write the MIDI note sequence or notation\n3. Describe the mixing and mastering approach\n4. Generate the audio file if audio generation tools are available`
  },
  {
    id: "rec-10",
    name: "Video Generator",
    description: "Creates promotional videos or explainer clips combining script generation and video synthesis.",
    agents: ["scriptwriter", "video_director"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/youtube",
    fields: [
      { name: "topic", label: "Video Topic", type: "text", placeholder: "Product launch for new sneakers" },
      { name: "style", label: "Visual Style", type: "select", options: ["Photorealistic", "3D Animation", "Whiteboard", "Anime", "Motion Graphics", "Cinematic", "Flat Design"] },
      { name: "duration", label: "Duration", type: "select", options: ["15s (Social Clip)", "30s (Ad)", "60s (Explainer)", "2min (Short Film)"] },
      { name: "voiceover", label: "Voiceover Tone", type: "select", options: ["Professional Male", "Energetic Female", "Calm Narrator", "No Voiceover"] }
    ],
    promptTemplate: (data) => `Create a ${data.duration} promotional video about "${data.topic}".\n\nVisual style: ${data.style}\nVoiceover: ${data.voiceover}\n\nPlease:\n1. Write the full video script with scene-by-scene breakdowns\n2. Create a detailed storyboard with visual descriptions\n3. Specify camera angles, transitions, and effects\n4. Write the voiceover narration (if applicable)\n5. Generate or synthesize the video if video generation tools are available`
  },
  {
    id: "rec-11",
    name: "Image & Animation Creator",
    description: "Designs high-quality images or short looping animations for marketing assets.",
    agents: ["art_director", "illustrator"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/figma",
    fields: [
      { name: "prompt", label: "Visual Prompt", type: "textarea", placeholder: "A futuristic cyberpunk city skyline at sunset" },
      { name: "format", label: "Format", type: "select", options: ["Static Image", "Looping GIF (Animation)", "Icon Set", "Social Media Banner", "App Screenshot Mockup"] },
      { name: "resolution", label: "Resolution", type: "select", options: ["1024x1024 (Square)", "1920x1080 (Landscape)", "1080x1920 (Portrait)", "800x600 (Web)"] },
      { name: "style", label: "Art Style", type: "select", options: ["Photorealistic", "Illustration", "Watercolor", "Pixel Art", "Minimalist", "3D Render"] },
      { name: "quality", label: "Quality/Detail Level", type: "select", options: ["Standard", "High Definition (HD)", "Ultra/4K"] },
      { name: "imageModel", label: "Generation Model", type: "select", options: ["Auto (Best Available)", "DALL-E 3", "Midjourney v6", "Stable Diffusion 3", "Flux.1", "Adobe Firefly"], isModelSelector: true }
    ],
    promptTemplate: (data) => `Generate a ${data.quality} ${data.resolution} ${data.format} in ${data.style} style based on this prompt: "${data.prompt}".\n\nPlease:\n1. Develop the art direction and color palette\n2. Create the visual composition plan\n3. Generate the image/animation with high fidelity using the ${data.imageModel} model.\n4. Provide variations if possible.`
  },
  {
    id: "rec-12",
    name: "Movie Creation Studio",
    description: "An entire virtual film studio that writes a screenplay, creates storyboards, and renders scenes.",
    agents: ["screenwriter", "storyboarder", "animator", "sound_designer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/netflix",
    fields: [
      { name: "concept", label: "Core Concept", type: "textarea", placeholder: "A space detective solves a murder on Mars" },
      { name: "genre", label: "Movie Genre", type: "select", options: ["Sci-Fi", "Fantasy", "Thriller", "Comedy", "Drama", "Horror", "Action", "Romance"] },
      { name: "length", label: "Scene Length", type: "select", options: ["Teaser Trailer (30s)", "Short Film (2m)", "Full Scene (5m)"] },
      { name: "tone", label: "Tone", type: "select", options: ["Dark & Gritty", "Light & Fun", "Epic & Grand", "Intimate & Personal"] }
    ],
    promptTemplate: (data) => `Produce a ${data.length} ${data.genre} movie scene with a ${data.tone} tone based on: "${data.concept}".\n\nPlease:\n1. Write the complete screenplay with dialogue and stage directions\n2. Create detailed storyboard descriptions for each shot\n3. Design the visual style, lighting, and color grading\n4. Plan the sound design including music cues and sound effects\n5. If animation/video tools are available, render the scene`
  },

  // Additional Popular Recipes
  {
    id: "rec-13",
    name: "Mobile App Prototype",
    description: "Designs and prototypes a mobile app with screens, navigation, and interactions.",
    agents: ["designer", "mobile_dev"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/swift",
    fields: [
      { name: "appName", label: "App Name", type: "text", placeholder: "e.g. FitTrack" },
      { name: "platform", label: "Platform", type: "select", options: ["iOS", "Android", "Cross-platform (React Native)", "Flutter"] },
      { name: "category", label: "App Category", type: "select", options: ["Fitness", "Social", "Productivity", "Finance", "Food Delivery", "Travel", "Education", "Healthcare"] },
      { name: "screens", label: "Key Screens", type: "textarea", placeholder: "e.g. Login, Home feed, Profile, Settings, Checkout" }
    ],
    promptTemplate: (data) => `Design and prototype a ${data.platform} mobile app called "${data.appName}" in the ${data.category} category.\n\nKey screens: ${data.screens}\n\nPlease:\n1. Create a detailed UI/UX design spec with wireframes\n2. Design the navigation flow and user journey\n3. Implement the key screens with production-quality styling\n4. Include micro-interactions and animations\n5. Set up state management and API integration patterns`
  },
  {
    id: "rec-14",
    name: "API Builder & Documentation",
    description: "Designs, implements, and documents a REST or GraphQL API from scratch.",
    agents: ["api_architect"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/postman",
    fields: [
      { name: "apiName", label: "API Name", type: "text", placeholder: "e.g. User Management API" },
      { name: "type", label: "API Type", type: "select", options: ["REST", "GraphQL", "gRPC"] },
      { name: "resources", label: "Resources/Entities", type: "textarea", placeholder: "e.g. Users, Products, Orders, Payments" },
      { name: "auth", label: "Authentication", type: "select", options: ["JWT", "OAuth 2.0", "API Key", "None"] }
    ],
    promptTemplate: (data) => `Design and implement a ${data.type} API called "${data.apiName}" with ${data.auth} authentication.\n\nResources: ${data.resources}\n\nPlease:\n1. Design the API schema and endpoint structure\n2. Implement all CRUD operations\n3. Add authentication and authorization\n4. Generate comprehensive API documentation (OpenAPI/Swagger)\n5. Create example requests and responses`
  },
  {
    id: "rec-15",
    name: "Data Pipeline Builder",
    description: "Creates ETL pipelines that extract, transform, and load data between sources.",
    agents: ["data_engineer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/apacheairflow",
    fields: [
      { name: "source", label: "Data Source", type: "select", options: ["CSV/Excel Files", "PostgreSQL", "MongoDB", "REST API", "S3 Bucket", "Google Sheets"] },
      { name: "destination", label: "Destination", type: "select", options: ["PostgreSQL", "BigQuery", "Snowflake", "CSV Export", "Dashboard"] },
      { name: "transforms", label: "Transformations Needed", type: "textarea", placeholder: "e.g. Clean nulls, aggregate by month, join with user table" },
      { name: "schedule", label: "Schedule", type: "select", options: ["One-time", "Hourly", "Daily", "Weekly"] }
    ],
    promptTemplate: (data) => `Build a data pipeline that extracts data from ${data.source}, transforms it, and loads into ${data.destination}.\n\nTransformations: ${data.transforms}\nSchedule: ${data.schedule}\n\nPlease:\n1. Design the pipeline architecture\n2. Implement the extraction step with error handling\n3. Build the transformation logic\n4. Set up the loading/destination connector\n5. Add logging, monitoring, and retry logic`
  },
  {
    id: "rec-16",
    name: "Presentation Generator",
    description: "Creates professional slide decks with content, visuals, and speaker notes.",
    agents: ["content_creator"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/googleslides",
    fields: [
      { name: "topic", label: "Presentation Topic", type: "text", placeholder: "e.g. Q3 Business Review" },
      { name: "audience", label: "Target Audience", type: "select", options: ["Executive Team", "Investors", "Engineering Team", "Clients", "Conference Attendees", "Students"] },
      { name: "slides", label: "Number of Slides", type: "select", options: ["5-8 (Lightning Talk)", "10-15 (Standard)", "20-30 (Deep Dive)"] },
      { name: "style", label: "Visual Style", type: "select", options: ["Corporate & Clean", "Bold & Colorful", "Minimalist", "Data-Heavy", "Creative & Playful"] }
    ],
    promptTemplate: (data) => `Create a ${data.slides} slide presentation about "${data.topic}" for ${data.audience}.\n\nVisual style: ${data.style}\n\nPlease:\n1. Create an outline with key talking points per slide\n2. Write compelling slide content (headlines, bullets, data points)\n3. Describe visual elements for each slide (charts, images, icons)\n4. Add detailed speaker notes for each slide\n5. Generate the presentation file if possible`
  },
  {
    id: "rec-17",
    name: "Chatbot Builder",
    description: "Creates a conversational AI chatbot with custom personality and knowledge base.",
    agents: ["chatbot_designer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/dialogflow",
    fields: [
      { name: "name", label: "Bot Name", type: "text", placeholder: "e.g. Aria" },
      { name: "purpose", label: "Purpose", type: "select", options: ["Customer Support", "Sales Assistant", "FAQ Bot", "Personal Assistant", "Educational Tutor", "Entertainment"] },
      { name: "personality", label: "Personality", type: "select", options: ["Professional & Helpful", "Friendly & Casual", "Witty & Fun", "Empathetic & Patient"] },
      { name: "knowledge", label: "Knowledge Base", type: "textarea", placeholder: "e.g. Product docs, pricing page, return policy" }
    ],
    promptTemplate: (data) => `Build a conversational chatbot named "${data.name}" for ${data.purpose} with a ${data.personality} personality.\n\nKnowledge base: ${data.knowledge}\n\nPlease:\n1. Define the bot's personality and conversation style guide\n2. Create intent classifications and conversation flows\n3. Write sample dialogues for the top 10 scenarios\n4. Implement the chatbot logic with fallback handling\n5. Add a simple web UI for testing the chatbot`
  },
  {
    id: "rec-18",
    name: "Game Creator",
    description: "Builds browser-based games with graphics, physics, and game logic.",
    agents: ["game_designer", "game_dev"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/unity",
    fields: [
      { name: "gameType", label: "Game Type", type: "select", options: ["Platformer", "Puzzle", "Card Game", "Tower Defense", "Endless Runner", "Quiz/Trivia", "Snake/Classic", "RPG"] },
      { name: "theme", label: "Theme", type: "text", placeholder: "e.g. Space adventure, Medieval fantasy" },
      { name: "engine", label: "Technology", type: "select", options: ["HTML5 Canvas", "Phaser.js", "Three.js (3D)", "p5.js", "Plain JavaScript"] },
      { name: "features", label: "Game Features", type: "textarea", placeholder: "e.g. Score tracking, levels, power-ups, sound effects" }
    ],
    promptTemplate: (data) => `Build a ${data.gameType} browser game with a "${data.theme}" theme using ${data.engine}.\n\nFeatures: ${data.features}\n\nPlease:\n1. Design the game mechanics and level structure\n2. Create the game loop with physics/collision detection\n3. Implement player controls and game objects\n4. Add scoring, levels, and progression systems\n5. Include sound effects and visual polish\n6. Make it playable in the browser`
  },
  {
    id: "rec-19",
    name: "Document Analyzer",
    description: "Extracts insights, summaries, and structured data from uploaded documents.",
    agents: ["document_analyst"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/adobeacrobatreader",
    fields: [
      { name: "docType", label: "Document Type", type: "select", options: ["Contract/Legal", "Research Paper", "Financial Report", "Technical Documentation", "Resume/CV", "Meeting Notes"] },
      { name: "task", label: "Analysis Task", type: "select", options: ["Summarize", "Extract Key Points", "Compare Documents", "Find Risks/Issues", "Generate Q&A", "Translate"] },
      { name: "source", label: "Document Source", type: "text", placeholder: "Paste text, URL, or file path" }
    ],
    promptTemplate: (data) => `Analyze the following ${data.docType} document and ${data.task.toLowerCase()}.\n\nSource: ${data.source}\n\nPlease:\n1. Read and understand the full document\n2. Perform the requested analysis (${data.task})\n3. Present findings in a structured, easy-to-read format\n4. Highlight any important items that need attention\n5. Provide actionable recommendations where applicable`
  },
  {
    id: "rec-20",
    name: "SEO Content Writer",
    description: "Creates SEO-optimized blog posts, articles, and web copy with keyword research.",
    agents: ["seo_writer"],
    status: "idle",
    icon: "https://cdn.simpleicons.org/google",
    fields: [
      { name: "topic", label: "Content Topic", type: "text", placeholder: "e.g. Best practices for remote team management" },
      { name: "keywords", label: "Target Keywords", type: "text", placeholder: "e.g. remote work, team management, productivity" },
      { name: "contentType", label: "Content Type", type: "select", options: ["Blog Post", "Landing Page", "Product Description", "How-To Guide", "Listicle", "Case Study"] },
      { name: "wordCount", label: "Word Count", type: "select", options: ["500 (Short)", "1000 (Medium)", "2000 (Long-form)", "3000+ (Pillar Content)"] }
    ],
    promptTemplate: (data) => `Write a ${data.wordCount} SEO-optimized ${data.contentType} about "${data.topic}".\n\nTarget keywords: ${data.keywords}\n\nPlease:\n1. Research the topic and competitor content\n2. Create an SEO-optimized outline with H1/H2/H3 structure\n3. Write engaging, informative content naturally incorporating keywords\n4. Include a compelling meta title and description\n5. Add internal linking suggestions and CTA placement`
  }
];
