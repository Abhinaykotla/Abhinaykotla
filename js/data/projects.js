// Projects, strongest first. The terminal's `project <name>` command reads this list too.
// `lab` names a Lab piece (js/data/lab.js) where the project can be tried, `post` is a write-up on this site,
// `site` is the project's own live page and `github` its code.
const projectsData = [
    {
        title: "FinAI",
        kind: "Co-founded",
        description: "A multi-agent AI assistant for personal investing. It analyzes a portfolio's performance and diversification, flags lagging holdings and explains why, scores risk from news sentiment with fake-news detection, and compares holdings against the S&P 500.",
        technologies: ["Python", "OpenAI API", "Multi-agent systems", "Plaid", "Streamlit"],
        github: "https://github.com/FinaiWorld"
    },
    {
        title: "Tudu",
        kind: "Co-founded",
        description: "An AI task planner that turns plain notes into scheduled tasks, with nearby stores and directions from Google Maps, price comparison, GPT suggestions for plans and trips, group sharing and smart reminders.",
        technologies: ["Django REST", "React", "React Native", "PostgreSQL", "GPT API", "Azure", "GCP"]
    },
    {
        title: "Knowledge distillation for vision",
        kind: "ML research",
        description: "Shrank a 669 MB teacher CNN to a 6.5 MB student, 99% smaller, while keeping 97% accuracy, using residual pruning and quantized training in FP16 and FP8.",
        technologies: ["PyTorch", "CNNs", "Quantization"],
        github: "https://github.com/Abhinaykotla/Knowledge_Distilation_for_Smaller_Models_in_CV",
        lab: "shrink"
    },
    {
        title: "EdgeConnect+ image inpainting",
        kind: "ML research",
        description: "A dual-GAN inpainting model guided by edge and color priors that cut perceptual loss 7% on CelebA and Places2.",
        technologies: ["PyTorch", "GANs", "Computer vision"],
        github: "https://github.com/Abhinaykotla/EdgeConnect_Plus_Inpainting_with_Edge_and_Color_Guidance",
        post: "blog-post.html?slug=edgeconnect-plus-inpainting"
    },
    {
        title: "TutorConnect",
        kind: "Team lead",
        description: "A student and tutor platform with an AI study assistant, real-time chat, task management, and JWT auth with rate limiting. I wrote 181 of the team's 198 commits.",
        technologies: ["React", "Node.js", "Express", "PostgreSQL", "Socket.io", "Groq"],
        github: "https://github.com/Abhinaykotla/Tutor_Connect_Group2"
    },
    {
        title: "TuneParams.ai",
        kind: "Sole developer",
        description: "A paid AI and ML course platform built end to end: course catalog with live seat counts, PayPal checkout with automatic enrollment, coupons, receipts, a community forum and an admin dashboard.",
        technologies: ["React", "Firebase", "Firestore", "PayPal"],
        site: "https://tuneparams.ai",
        github: "https://github.com/TuneParams-ai/platform-frontend"
    }
];

if (typeof window !== 'undefined') {
    window.projectsData = projectsData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = projectsData;
}
