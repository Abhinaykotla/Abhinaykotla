// Terminal mode (Ctrl+K) commands and their responses.
// The terminal reads only this file and projects.js, so career facts here must match js/data/*.js.
const cliData = {
    help: {
        description: "Show available commands",
        response: `Available commands:

📋 Portfolio
• about          - Who I am, in one screen
• guardrails     - How a paid AI agent run works in the studio I built
• run            - Watch the Co-pilot run a paid plan, step by step
• mcp            - Watch an outside AI assistant call the MCP server
• experience     - Work history
• projects       - Projects I co-founded, led and researched
• project <name> - Details on one project (tab completes)
• skills         - The stack I ship with
• education      - Degrees
• blog           - Posts
• contact        - How to reach me
• resume         - Download my resume
• status         - What I'm looking for next

🎮 Fun
• whoami, ls, pwd, tree, stats, banner, quote, ping, matrix, sudo, history

🛠️ Utilities
• clear          - Clear the terminal
• exit           - Back to the web view (or press Esc, or Ctrl+K)`
    },
    about: {
        description: "Display personal information",
        response: `Abhinay Kotla
Founding Engineer | AI Agents and Guardrails

I build AI agents, and the guardrails that let them spend real money.

Founding engineer at Anthum Inc. (General Creative), a 3-person startup with
about 10,700 users. I built its AI generation studio from scratch, then its
Co-pilot agent and an MCP server, each behind plan approval, a spend ledger
and audit records. I ship with Claude Code and Codex behind CI and tests,
on top of ML and full-stack roles since 2020.

MS in Computer Science, UT Arlington (GPA 4.0/4.0).
Remote, or Dallas-Fort Worth.

Try 'guardrails', 'experience' or 'projects'.`
    },
    guardrails: {
        description: "How a paid agent run works",
        response: `How one paid AI agent run moves through the guardrails:

  copilot ─▶ plan ready: 3 video clips and a voiceover
      you ─▶ approve plan                              ✓
   ledger ─▶ reserve credits for this run
    agent ─▶ generate across 2 providers
   ledger ─▶ settle what ran, release the rest
    audit ─▶ logged, within the spend cap               ✓

Why it matters:
• Nothing spends until a person approves the plan.
• Every paid call is reserved, then settled or released, so overlapping
  runs can't overspend.
• Outside AI assistants reach an account through MCP with spend caps,
  consent and audit records.`
    },
    run: {
        description: "Simulated Co-pilot run",
        response: `$ copilot "make a 15s ad for a running shoe"

plan (nothing spends until you approve)
  1. write a 3-shot list ........ free
  2. 3 product shots ............ 6 cr
  3. animate the best shot ...... 12 cr
  4. 15s voiceover .............. 3 cr
  estimate 21 cr, within your 40 cr cap

? approve plan  [y/N] y

ledger  reserve image   -6   → settle 6
ledger  reserve video  -12   → settle 10, release +2
ledger  reserve audio   -3   → settle 3
audit   plan.approved  spent=19  released=2

Simulated. Try the clickable version: type 'exit' and scroll to "Try it".`
    },
    mcp: {
        description: "Simulated MCP tool call",
        response: `$ assistant → mcp.generate_video { prompt: "sneaker spin", seconds: 6 }

check consent ........... missing
  ✗ denied: this assistant has no consent to spend from the account
audit  mcp.denied  tool=generate_video  reason=no_consent

owner approves on the consent page, assistant retries

check consent ........... ok
check spend cap ......... 12 cr of 40 cr, ok
ledger  reserve -12 → settle 12
audit  mcp.settled  tool=generate_video  credits=12

Every MCP call is consented, capped and logged. (Simulated.)`
    },
    experience: {
        description: "Display work experience",
        response: `Work Experience:

🚀 Founding Engineer
   Anthum Inc. (General Creative) | Feb 2026 - Present | Remote
   • Built the AI generation studio from scratch: node-based canvas and a
     multi-track video editor, 7 AI providers behind one API, 15,000 to
     20,000 generations a month
   • Added the Co-pilot, an AI agent that asks before any paid run, with a
     spend ledger so overlapping runs can't overspend
   • Shipped an MCP server for outside AI assistants, with spend caps,
     consent and audit records
   • Led design and review for 394 merged PRs in ten months, with Claude
     Code and Codex writing the code, behind about 7,450 unit tests
   • Built ad attribution, creator pay and Stripe billing

💡 Co-Founder (part-time)
   FinAI and Tudu | May 2024 - Jan 2026
   • FinAI: multi-agent finance app (holdings, news risk, Plaid spending)
   • Tudu: AI task planner that turns plain notes into scheduled tasks

🎓 Graduate Research Assistant (part-time)
   UT Arlington, IT Operations | Aug 2024 - Dec 2025
   • ServiceNow support assistant with RAG; resolution time fell 18%

🤖 AI Engineer
   Saintech Solutions LLC | Aug 2022 - Dec 2023 | Remote
   • First technical hire: AI features and full-stack apps to production

🌐 Full Stack Engineer
   HA Talent Tech | Jan 2021 - Aug 2022
   • Full-stack app with secure auth and role-based access control

🧠 ML Engineer Intern, SmartKnower | Jul 2020 - Dec 2020
   • Course recommenders for 10,000+ learners, engagement up 23%

🎧 ML Engineer Intern, 1StopAI | Jan 2020 - Jun 2020
   • Emotion detection on support-call audio for call routing

Type 'projects' to see what I build on the side.`
    },
    projects: {
        description: "Show all projects",
        response: `Projects:

💰 FinAI (co-founded)
   Multi-agent AI assistant for personal investing
   Python, OpenAI API, Plaid, Streamlit

📅 Tudu (co-founded)
   AI task planner: plain notes in, scheduled tasks out
   Django REST, React Native, GPT API, Azure, GCP

📉 Knowledge distillation for vision
   669 MB CNN down to 6.5 MB at 97% accuracy
   PyTorch, quantization

🎨 EdgeConnect+ image inpainting
   Dual-GAN guided by edge and color priors, 7% lower perceptual loss
   PyTorch, GANs

🧑‍🏫 TutorConnect (team lead)
   Tutoring platform with an AI study assistant
   React, Node.js, PostgreSQL, Socket.io, Groq

📚 TuneParams.ai (sole developer)
   Paid AI and ML course platform with checkout and enrollment
   React, Firebase, PayPal

Type 'project <name>' for details, e.g. 'project finai'.`
    },
    skills: {
        description: "List technical skills",
        response: `Skills:

AI and agents
• AI agents, multi-agent systems, tool calling, MCP, RAG, vector databases
• LangGraph, LangChain, prompt engineering, model evaluation

AI-assisted delivery
• Claude Code, Codex, agent skills, CI merge gates, row-level security

Languages and data
• Python, TypeScript, JavaScript, SQL, PostgreSQL, Supabase

Backend and frontend
• Node.js, Django, REST APIs, React, Next.js, React Native, Stripe

Machine learning
• PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers

Cloud and DevOps
• AWS, GCP, Azure, Docker, Kubernetes, GitHub Actions, OpenTelemetry`
    },
    education: {
        description: "Show educational background",
        response: `Education:

🎓 MS in Computer Science
   The University of Texas at Arlington
   Jan 2024 - Dec 2025 | GPA 4.0/4.0

🎓 BE in Computer Science
   Gandhi Institute of Technology and Management
   Jun 2019 - Apr 2023 | CGPA 8.47/10`
    },
    blog: {
        description: "List blog posts",
        response: `Blog:

📝 EdgeConnect+: Adversarial Inpainting with Edge and Color Guidance
   Jul 30, 2025 | 10 min read
   A three-stage pipeline that guides inpainting with edges and color.

More posts are coming soon. Read them at abhinaykotla.com/blog.html`
    },
    contact: {
        description: "Show contact information",
        response: `Contact:

📧 Email:    abhinaykotla@gmail.com
🔗 LinkedIn: linkedin.com/in/abhinaykotla
💻 GitHub:   github.com/Abhinaykotla
📄 Resume:   type 'resume'

Building AI agents? Let's talk.`
    },
    resume: {
        description: "Download resume",
        response: `📄 Downloading Abhinay_Kotla_Resume.pdf ...`
    },
    status: {
        description: "What I'm looking for",
        response: `Status: open to my next role

• Building AI agents and AI products: AI engineer, founding engineer,
  forward deployed or full-stack roles
• Remote, or Dallas-Fort Worth
• Can start soon

Say hi: abhinaykotla@gmail.com`
    },
    dir: {
        description: "List available sections",
        response: `Directory of C:\\Users\\Abhinay\\portfolio

12/18/2026  09:00 AM    <DIR>          experience
12/18/2026  09:00 AM    <DIR>          blog
12/18/2026  09:00 AM             1,337 about.txt
12/18/2026  09:00 AM               394 guardrails.md
12/18/2026  09:00 AM             2,048 projects.json
12/18/2026  09:00 AM            41,302 resume.pdf

Each name is a command. Try 'guardrails'.`
    },
    tree: {
        description: "Show portfolio structure",
        response: `📁 abhinay
├── 🚀 now
│   └── anthum-inc/  (studio, co-pilot, mcp, payments)
├── 💡 co-founded
│   ├── finai/
│   └── tudu/
├── 💼 before
│   ├── uta-it-ops/
│   ├── saintech/
│   ├── ha-talent-tech/
│   ├── smartknower/
│   └── 1stopai/
├── 🧪 research
│   ├── knowledge-distillation/
│   └── edgeconnect-plus/
└── 📧 contact`
    },
    stats: {
        description: "Portfolio statistics",
        response: `📊 Stats
═══════════════════════════════════════
Merged PRs (10 months):     394
AI generations a month:     15,000 to 20,000
AI providers, one API:      7
Unit tests on every merge:  about 7,450
Users on the platform:      about 10,700
Writing ML code since:      2020
MS GPA:                     4.0/4.0
═══════════════════════════════════════`
    },
    banner: {
        description: "Show ASCII art banner",
        response: `
   ___  _     _     _                    
  / _ \\| |__ (_)_ _(_)_ _  __ _ _  _    
 | |_| | '_ \\| | '_| | ' \\/ _' | || |   
 |__,_||_.__/|_|_| |_|_||_\\__,_|\\_, |   
                                |__/    
  _  __     _   _      
 | |/ /___ | |_| |__ _ 
 | ' </ _ \\|  _| / _' |
 |_|\\_\\___/\\__|_\\__,_|
                      
═══════════════════════════════════════
Founding Engineer | AI Agents and Guardrails
Agents that spend real money, safely
═══════════════════════════════════════`
    },

    sudo: {
        description: "Try it and see",
        response: `[sudo] password for guest: ●●●●●●●●

Permission denied. Nice try though! 😏

You don't need sudo privileges to explore this portfolio.
Just type 'help' to see what you CAN do!

Pro tip: This isn't a real terminal, but I appreciate your spirit! 🎩`
    },

    matrix: {
        description: "Enter the Matrix",
        response: `Wake up, Neo...
The Matrix has you...
Follow the white rabbit... 🐰

⠀⠀⠀⠀⢀⣴⣾⣿⣿⣶⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⢠⣾⣿⣿⣿⣿⣿⣿⣿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠈⢿⣿⣿⣿⣿⣿⣿⡿⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠉⠻⠿⠿⠟⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀

01001000 01100101 01101100 01101100 01101111

Reality: You're in Abhinay's portfolio
Illusion: This is a real Matrix terminal
Truth: Type 'guardrails' to see how my agents spend money safely`
    },

    ping: {
        description: "Check system status",
        response: `PING abhinay-portfolio.dev (192.168.1.337) 56(84) bytes of data.

64 bytes from abhinay-portfolio.dev: icmp_seq=1 ttl=64 time=0.042 ms
64 bytes from abhinay-portfolio.dev: icmp_seq=2 ttl=64 time=0.038 ms
64 bytes from abhinay-portfolio.dev: icmp_seq=3 ttl=64 time=0.041 ms
64 bytes from abhinay-portfolio.dev: icmp_seq=4 ttl=64 time=0.039 ms

--- abhinay-portfolio.dev ping statistics ---
4 packets transmitted, 4 received, 0% packet loss
round-trip min/avg/max = 0.038/0.040/0.042 ms

✅ System Status: All systems operational
🚀 Portfolio: Online and ready
💻 Terminal: Responsive
🎯 Mission: find a team building AI agents`
    },

    history: {
        description: "Show command history",
        response: `Command History:
════════════════════════════════════════
(History is tracked in your current session)

Recent commands will appear here as you use them.
Try running a few commands and then check back!

Tip: Use the ↑ and ↓ arrow keys to navigate through
     your command history!`
    }
};

if (typeof window !== 'undefined') {
    window.cliData = cliData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = cliData;
}
