import Dithering from "../assets/dithering.png";
import Airpollution from "../assets/airpollution.jpg";
import Accident from "../assets/Accident.png";
import eventManagement from "../assets/event-management.jpg";
import music from "../assets/Music.jpg";
import dbms from "../assets/dbms.png";
import portfolioUi from "../assets/netflix-portfolio-ui.png";
import budgetBuddy from "../assets/budget-buddy.svg";
import linkedinReply from "../assets/linkedin-ai-reply.png";
import gitCommit from "../assets/git-commit-at.svg";
import mcpAgent from "../assets/mcp-agent.png";
import incidentMemory from "../assets/incident-memory.svg";

const projectContent = [
  {
    title: "Incident Memory RAG",
    shortDesc: "AI that remembers how your team fixed past incidents.",
    description:
      "Turns incident calls into searchable memory. A recorded call is transcribed, an LLM drafts a structured postmortem, and an engineer approves it before it is indexed through Kafka. When New Relic fires the same alert again, hybrid keyword and vector search finds the past fix, checks recent GitHub Actions deploys, and answers with citations, or says no similar incident was found instead of guessing. Includes a monitoring marketplace where each team plugs in its own tool through MCP.",
    image: incidentMemory,
    tools: ["Spring Boot", "Kafka", "PostgreSQL + pgvector", "Ollama", "Next.js", "MCP", "New Relic"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/Monitor-dock",
    },
  },
  {
    title: "Multi-Agent Observability (MCP)",
    shortDesc: "Claude agents that triage production alerts through MCP.",
    description:
      "A multi-agent observability platform that connects Claude to monitoring tools such as New Relic through an Express MCP server. Monitoring MCPs act as sub-agents orchestrated by Claude to triage incidents, find likely root causes and create tickets, with a Next.js frontend.",
    image: mcpAgent,
    tools: ["Claude", "MCP", "Express", "Next.js", "React", "New Relic"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/agent-orchestration",
      websiteLink: "https://agent-orchestration-agent-frontend.vercel.app",
    },
  },
  {
    title: "LinkedIn AI Reply",
    shortDesc: "Chrome extension that drafts LinkedIn replies. You press Send.",
    description:
      "A Manifest V3 Chrome extension, published on the Chrome Web Store as \"AI Reply Drafts for LinkedIn\". A floating AI Reply button reads the open conversation and drafts a reply into the message box, but never sends it. A free hosted tier works with no setup and is rate limited per IP address, or users can bring their own Claude subscription, Anthropic key or OpenAI key.",
    image: linkedinReply,
    tools: ["JavaScript", "Chrome Extension (MV3)", "Node.js", "Claude", "Rate Limiting"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/linkedin-AI-reply",
    },
  },
  {
    title: "Budget-Buddy",
    shortDesc: "Ask questions about your spending from your bank statements.",
    description:
      "A RAG app where users upload bank statements and ask questions about their spending. It has a TypeScript frontend, a FastAPI backend and a fully local Ollama LLM, so financial data never leaves the machine, plus built-in AI evaluation of answer quality.",
    image: budgetBuddy,
    tools: ["TypeScript", "FastAPI", "Python", "Ollama", "RAG", "AI Evals"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/Budget-buddy",
    },
  },
  {
    title: "git-commit-at",
    shortDesc: "Local AI commit messages from a fine-tuned coding model.",
    description:
      "A Node.js CLI, published on npm, that reads staged changes and suggests three conventional commit messages. It runs fully local through Ollama with qwen2.5-coder-1.5b fine-tuned with Unsloth and published on Hugging Face, so code never leaves the machine. Includes a Gradio branch visualizer and runs with Docker Compose. Built for the Build Small hackathon.",
    image: gitCommit,
    tools: ["Node.js", "Ollama", "Unsloth", "Hugging Face", "Docker", "Redis", "Gradio"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/git-commit-at",
      websiteLink: "https://www.npmjs.com/package/git-commit-at",
    },
  },
  {
    title: "Netflix Portfolio",
    shortDesc: "This Netflix-style portfolio, with a Gemini-powered chat.",
    description:
      "A personal portfolio with a Netflix-style UI and a \"Hire Me\" chat that answers questions about my work using Gemini, with the API key kept on the server. Built with React, Vite, Tailwind CSS and Express, with Firebase sign-in, and deployed on Vercel.",
    image: portfolioUi,
    tools: ["React.js", "Vite", "TailwindCSS", "Express.js", "Gemini", "Firebase", "Vercel"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/netflix-portfolio",
      websiteLink: "https://thebhargavi.com",
    },
  },
  {
    title: "Electrostatic Dithering",
    shortDesc: "GPU-accelerated electrostatic dithering system for image accuracy.",
    description:
      "Built a Python-based system to optimize electrostatic pattern uniformity and image processing accuracy using CuPy, Python, and Colab for GPU acceleration. Designed algorithms to enhance quality and visualized electrostatic force distributions.",
    tools: ["Python", "CuPy", "Google Colab", "Algorithms"],
    image: Dithering,
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/Electrostatic-halftoning/tree/master",
      websiteLink: "https://colab.research.google.com/drive/1S603lslWlespoRnigT-iqzQMrKgxkmtf#scrollTo=tjcqNr35gxg2"
    },
  },
  {
    title: "Statistical Inference for Spatial Regionalization",
    shortDesc: "Geospatial tool for zoning and infrastructure optimization.",
    description:
      "Developed a visualization tool using GeoPandas, Python, and Matplotlib to analyze zoning patterns and help urban planners make informed decisions. Enabled region classification and visual zoning analysis with interactive plots.",
    tools: ["Python", "GeoPandas", "Matplotlib", "Spatial Analysis"],
    image: dbms,
    link: {
      githubLink: "https://colab.research.google.com/drive/1XQIYltYofb57Iw6XL7Hb7qDqdSFNUt5d?authuser=1",
    },
  },
  {
    title: "US Accident Zone Visualization",
    shortDesc: "Big data geospatial system for accident hotspot analysis.",
    description:
      "Built a system using Hadoop, PySpark, and React Maps to process traffic accident data and detect high-risk zones. Improved infrastructure planning using spatial clustering and interactive accident trend visualizations.",
    tools: ["Python", "Hadoop", "PySpark", "React Maps", "Matplotlib"],
    image: Accident,
    link: {
      websiteLink: "https://zpg98r.csb.app"
    },
  },
  {
    title: "Event Management Web App",
    shortDesc: "Live event dashboard with real-time chat and volunteer tools.",
    description:
      "Designed a full-stack app with real-time chat using Redis, built on GatsbyJS, Node.js, and Docker. Enabled seamless event posting, joining, and coordination for multiple users simultaneously.",
    tools: ["GatsbyJS", "React.js", "Node.js", "Redis", "Docker", "CSS"],
    image: eventManagement,
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/chat",
    },
  },
  {
    title: "Air Pollution Prediction Using ML",
    shortDesc: "Real-time PM10 prediction system using XGBoost and Flask.",
    description:
      "Created a Flask app to predict PM10 air pollution levels using the Delhi AQI dataset. Integrated XGBoost for robust model accuracy and deployed with a user-friendly web interface.",
    tools: ["Python", "Flask", "XGBoost", "Machine Learning", "TensorFlow", "OpenCV"],
    image: Airpollution,
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/airpollution",
      websiteLink: "https://ieeexplore.ieee.org/document/9315283"
    },
  },
  {
    title: "Music Playing Using Hand Gestures",
    shortDesc: "Gesture-controlled music player using ASL and CNNs.",
    image:music,
    description:
      "Developed a touch-free music controller using TensorFlow CNN, OpenCV, and Flask. Enabled hands-free music playback through real-time ASL gesture recognition with 90%+ accuracy.",
    tools: ["Python", "TensorFlow", "OpenCV", "Flask", "Keras", "SQLite"],
    link: {
      githubLink: "https://github.com/bhargavirengarajan21/music-playing-using-hand-gestures",
    },
  },
];

export default projectContent;
