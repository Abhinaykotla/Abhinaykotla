// Skills by category, in the order the resume lists them.
const skillsData = [
    { category: "AI and agents", items: ["AI agents", "Multi-agent systems", "Tool calling", "MCP", "RAG", "Vector databases", "LangGraph", "LangChain", "Prompt engineering", "Model evaluation"] },
    { category: "AI-assisted delivery", items: ["Claude Code", "Codex", "Agent skills", "CI merge gates", "Row-level security"] },
    { category: "Languages and data", items: ["Python", "TypeScript", "JavaScript", "SQL", "PostgreSQL", "Supabase"] },
    { category: "Backend and frontend", items: ["Node.js", "Django", "REST APIs", "React", "Next.js", "React Native", "Stripe"] },
    { category: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers"] },
    { category: "Cloud and DevOps", items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "GitHub Actions", "OpenTelemetry"] }
];

if (typeof window !== 'undefined') {
    window.skillsData = skillsData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = skillsData;
}
