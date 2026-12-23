import MarginaliaPortfolioTemplate from "./marginalia-portfolio-template"

const SITE = "https://mahmmed-umar-faaruk.vercel.app"
const P = "/assets/images/projects/"
const W = "/assets/images/work/"
const C = "/assets/images/covers/"
const GH = "https://github.com/Umarfaaruk/"
const shots = (k: string) => [P + k + "-1.jpg", P + k + "-2.jpg", P + k + "-3.jpg"]

export default function App() {
  return (
    <MarginaliaPortfolioTemplate
      name="Mahmmed Umar Faaruk"
      role="AI/ML Engineer & Web Developer"
      year="2026"
      location="Hyderabad"
      title="Portfolio"
      docLabel="Curriculum Vitae"
      portrait="/assets/images/passphoto.jpg"
      traits={["AI / ML", "full-stack", "researcher", "ships solo", "Telugu LLM", "open to work"]}
      greeting="Hello."
      bio="I'm an AI/ML engineer and web developer in Hyderabad. I like working at both ends of a product: *models on the back, clean interfaces on the front*. My work runs from StudyBudieai, my own exam-prep platform, to freelance client sites, and my deep-learning work on fire and smoke detection is [accepted for publication]. I'm taking on paid web and AI work, and I'm open to AI/ML engineering roles."
      educationIntro="B.Tech in CSE (AI & ML), after a diploma in civil engineering. Alongside it I interned as an AI Developer at Viswam AI (May to Jul 2025) and a Web Development Intern at Intrainz (Oct to Dec 2024)."
      education={[
        { title: "B.Tech, CSE (AI & ML)", place: "Sreyas Institute of Engineering and Technology, Hyderabad", period: "2022 to 2025", circled: true },
        { title: "Diploma in Civil Engineering", place: "Anurag Engineering College, Kodad", period: "2022" },
      ]}
      cvUrl={SITE + "/assets/Umar-Faaruk-Resume.pdf"}
      cvNote="scan for my resume"
      languages={[
        { name: "Telugu", level: "native", value: 1 },
        { name: "Urdu", level: "native", value: 1 },
        { name: "English", level: "professional", value: 0.85 },
        { name: "Hindi", level: "professional", value: 0.85 },
      ]}
      tools={[
        { name: "Python", mark: "Py", bg: "#306998", fg: "#ffd43b", note: "NumPy, Pandas, scikit-learn and every model I train" },
        { name: "PyTorch", mark: "Pt", bg: "#ee4c2c", fg: "#ffffff", note: "YOLOv11, CNN and LSTM work" },
        { name: "React", mark: "Re", bg: "#20232a", fg: "#61dafb", note: "StudyBudieai, start to finish" },
        { name: "Next.js", mark: "Nx", bg: "#000000", fg: "#ffffff", note: "most of my client sites" },
        { name: "TypeScript", mark: "TS", bg: "#3178c6", fg: "#ffffff", note: "the Strategic Arc dashboard" },
        { name: "FastAPI", mark: "Fa", bg: "#059669", fg: "#ffffff", note: "the gateway behind Craft Connect" },
        { name: "Supabase", mark: "Sb", bg: "#1c1c1c", fg: "#3ecf8e", note: "Postgres behind StudyBudieai, Jobly and Storefront" },
        { name: "AWS", mark: "aws", bg: "#232f3e", fg: "#ff9900", note: "solutions architecture basics" },
      ]}
      toolNote="hover a tool"
      skillsIntro="Models, data pipelines and the product around them: I take an idea from notebook to something people can click."
      skills={[
        "Machine Learning", "Deep Learning (CNN, LSTM)", "Computer Vision (YOLOv11)", "NLP and LLM pipelines",
        "Prompt Engineering", "Federated Learning", "Full-stack Web", "REST API Design",
        "Cloud Deployment", "CI/CD with GitHub Actions", "PostgreSQL and Supabase", "Technical Writing",
      ]}
      books={[
        { title: "PyTorch", color: "#c9473b" },
        { title: "FastAPI", color: "#2f3b52" },
        { title: "Next.js", color: "#1f1f21" },
        { title: "Supabase", color: "#d9a441" },
        { title: "YOLOv11", color: "#f2efe8" },
      ]}
      booksNote="my stack, stacked up"
      projectsNote="my own products first, freelance work right after"
      sections={["cover", "hello", "education", "skills", "projects", "cases:key", "group:freelance", "group:internships", "cases:other", "group:more", "certs", "facts", "thanks"]}
      projects={[
        {
          name: "StudyBudieai",
          cover: C + "studybudieai.svg",
          group: "key",
          tagline: "Exam prep that finds your weak chapters.",
          kind: "Key project · AI exam prep",
          year: "Apr 2026 to now",
          summary:
            "An AI study platform for JEE, NEET and GATE students, built from database design to launch. A 20-question diagnostic *finds the weakest chapters*, then builds a study plan paced to the exam date, with mock tests, spaced revision, an AI tutor and an image-based doubt solver. The launch post drew [15,000+ LinkedIn impressions].",
          challenge: "Keep API keys out of the browser and every student's data private.",
          note: "React, TypeScript, Supabase, Groq",
          stats: [{ value: 15000, suffix: "+", label: "LinkedIn impressions at launch" }],
          images: shots("studybuddy"),
          screens: ["shot", "shot", "shot"],
          accent: "#f44a22",
          tag: "key project",
          href: "https://studybudieai.com",
          code: GH + "StudyBuddy-AI",
        },
        {
          name: "Shortliz",
          cover: C + "shortliz.svg",
          group: "key",
          tagline: "Job applications, scored honestly.",
          kind: "Key project · AI job applications",
          summary:
            "An app for students and freshers, in progress. It collects jobs from sources such as Greenhouse, Lever, Ashby, Workday and Adzuna, and *scores each one against real experience*. The scoring is explainable and gives the [same result every time], without LLM calls. Built with Next.js, TypeScript, Supabase, Groq and Playwright.",
          challenge: "Tailor a resume with AI without letting it invent a skill.",
          steps: [
            "1. collect jobs from many boards",
            "2. score them: must-have vs nice-to-have",
            "3. tailor the resume, reject invented skills",
            "4. fill the form, wait for you if an answer is missing",
          ],
          images: [],
          accent: "#5b63d6",
          tag: "key project",
          href: "https://shortlist-snowy.vercel.app",
          code: "https://github.com/umarfaaruk7675/shortlist",
        },
        {
          name: "Fire & Smoke",
          cover: C + "fire-smoke.svg",
          group: "other",
          tagline: "Catch the flame before it spreads.",
          kind: "Published research · Computer vision",
          year: "2025",
          summary:
            "A real-time YOLOv11 detection system built end to end: ingestion, preprocessing, augmentation, labelling and evaluation, benchmarked on mAP, F1, precision and recall, with *SMS alerts through Twilio*. The research is [accepted for publication] in an AI Health Care book (2025, in press). The live demo runs an open-source model.",
          challenge: "Spot fire and smoke on live video fast enough to matter.",
          note: "PyTorch, YOLOv11, OpenCV, Twilio",
          stats: [
            { value: 93.5, decimals: 1, suffix: "%", label: "mAP, my research model" },
            { value: 60, label: "frames per second, real time" },
          ],
          images: shots("fire"),
          screens: ["shot", "shot", "shot"],
          accent: "#ff6a2a",
          tag: "research",
          href: "https://fire-smoke-detection-umar.vercel.app",
          code: GH + "Fire-and-Smoke-detection",
        },
        {
          name: "Jobly",
          cover: C + "jobly.svg",
          group: "other",
          tagline: "Turn your resume into interview calls.",
          kind: "AI resume builder and job matcher",
          summary:
            "Reads a PDF or DOCX resume, *rewrites it in an ATS-safe format* and scores it from 0 to 100. It ranks live listings from four job feeds on skills, role and experience level with a [rule-based scorer] that needs no AI calls. The live demo uses sample data and needs no login.",
          challenge: "Make a job hunt feel like one workflow instead of twelve tabs.",
          note: "Next.js, TypeScript, Supabase, Groq",
          images: shots("jobly"),
          screens: ["shot", "shot", "shot"],
          accent: "#f59e0b",
          tag: "ai product",
          href: "https://jobly-pearl.vercel.app/demo",
          code: GH + "ResuMatch",
        },
        {
          name: "AI-SIEM",
          cover: C + "ai-siem.svg",
          group: "other",
          tagline: "Reads the logs, flags the threat.",
          kind: "Cyber threat detection prototype",
          summary:
            "A CNN and LSTM model that marks each security log as *benign, anomaly or attack*, served through a Django app with a live monitor and a token-protected API. It also simulates [federated learning] across three clients, so models are combined without sharing raw logs.",
          challenge: "Learn from several networks without any of them sharing raw logs.",
          note: "TensorFlow, TF-IDF, Django",
          images: shots("siem"),
          screens: ["shot", "shot", "shot"],
          accent: "#2fb8d8",
          tag: "ml + security",
          href: "https://adaptive-ai-siem.onrender.com",
          code: GH + "Adaptive-AI-SIEM-for-Cyber-Threats",
        },
        {
          name: "Café Spice",
          cover: C + "cafe-spice.svg",
          group: "other",
          tagline: "Smart ordering, zero wait.",
          kind: "QR table ordering system",
          summary:
            "A restaurant ordering product: diners [scan a table code] and order from their phone. Orders reach a *real-time kitchen screen*, and an admin panel handles menus, QR codes and order history.",
          challenge: "Let a restaurant take orders without buying any new equipment.",
          note: "React, TypeScript, Firebase",
          images: shots("cafespice"),
          screens: ["shot", "shot", "shot"],
          accent: "#f2a900",
          tag: "full-stack",
          href: "https://qr-table-ordering-system.vercel.app",
          code: GH + "-QR-Table-Ordering-System",
        },
        {
          name: "Storefront",
          cover: C + "storefront.svg",
          group: "other",
          tagline: "Things worth keeping.",
          kind: "Full-stack e-commerce store",
          summary:
            "An online store with a cart, order history and an admin dashboard. Razorpay payments are *verified on the server*, and prices are [always read from the database]. The live demo uses sample products and a simulated checkout.",
          challenge: "Never trust a price or a payment that comes from the browser.",
          note: "Next.js, Supabase, Razorpay",
          images: shots("storefront"),
          screens: ["shot", "shot", "shot"],
          accent: "#3c4a3a",
          tag: "e-commerce",
          href: "https://storefront-alpha-seven.vercel.app",
          code: GH + "Storefront",
        },
      ]}
      groups={[
        {
          id: "freelance",
          title: "Freelance work",
          label: "freelance",
          meta: "Web Developer & AI Engineer, Jun 2026 to now",
          intro: "All my freelance work in one place: client sites, work in progress, and demo sites I designed for retail and service brands.",
          items: [
            { name: "StrategicArc Consultants", kind: "client site", image: C + "strategicarc.svg", summary: "Company website with a password-protected admin dashboard that reports page views, sessions and contact clicks from custom event tracking.", tools: "Next.js, TypeScript" },
            { name: "AeroWash", kind: "rebuild, demo", image: W + "aerowash.jpg", summary: "Car wash website rebuilt from a legacy WordPress export, with subscription plans, a checkout flow and a subscriber dashboard.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://aerowash-website-build.vercel.app" },
            { name: "Second Home Car Wash", kind: "client site", image: C + "second-home.svg", summary: "Multi-page website, maintained through client changes to branding, plan pricing, the enquiry form and mobile layouts." },
            { name: "Founder & Growth", kind: "marketing site", image: W + "founder-growth.jpg", summary: "Site for a virtual assistant service, with service plans and an enquiry form that opens a ready-written email or WhatsApp message.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://founder-growth-website.vercel.app" },
            { name: "AI virtual try-on", kind: "client project, in progress", image: C + "ai-try-on.svg", summary: "Self-hosted try-on service on serverless GPUs. One model reads the garment and the person, another generates the image, with no third-party AI API.", tools: "Python, RunPod, Qwen3-VL, FLUX.2" },
            { name: "Raya", kind: "demo site", image: W + "raya.jpg", summary: "Brand site for hand-embroidered towels, with collections, sizes and a full order flow.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://raya-by-the-house-of-namya-demo.vercel.app" },
            { name: "Krishna House", kind: "demo site", image: W + "krishna.jpg", summary: "Jewellery and silver catalogue where visitors save pieces to an enquiry list. Products and prices are samples.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://krishna-house-of-fine-jewellery.vercel.app" },
            { name: "Salt & Pepper Fusion", kind: "demo site", image: W + "salt-pepper.jpg", summary: "Catering website for weddings, corporate events and private celebrations.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://salt-pepper-fusion.vercel.app" },
            { name: "Bazaar Premier", kind: "demo site", image: W + "bazaar-premier.jpg", summary: "UAE classifieds marketplace with search, filters, saved ads and ad posting.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://bazaar-premier.vercel.app" },
            { name: "Yoga studio", kind: "client site, in progress", image: C + "yoga.svg", summary: "Scroll-animated, mobile-first website with custom motion design for a yoga studio client." },
          ],
        },
        {
          id: "internships",
          title: "Internship work",
          label: "internships",
          meta: "AI Developer Intern, Viswam AI, May to Jul 2025",
          intro: "I contributed to India's first open-source Telugu LLM at Viswam AI (Swecha, IIIT Hyderabad and Meta), and built these two apps there.",
          items: [
            { name: "Tune Buddy", kind: "Telugu song chatbot", image: W + "tune-buddy.jpg", summary: "Recommends Telugu songs by mood. It connects a Dify.ai LLM API to a Streamlit front end.", tools: "Python, Dify.ai, Streamlit", href: "https://tune-buddy.streamlit.app", code: GH + "Tune-Buddy-app" },
            { name: "Craft Connect", kind: "traditional crafts archive", image: W + "craft-connect.jpg", summary: "Documents traditional crafts. A gateway keeps the Swecha Corpus API behind the server and uploads photos and videos in small parts.", tools: "FastAPI, HTTPX, Streamlit", href: "https://craft-connect.streamlit.app", code: GH + "craft-connect" },
          ],
        },
        {
          id: "more",
          title: "More builds",
          label: "more builds",
          intro: "Concepts and side projects.",
          items: [
            { name: "Aura Villa", kind: "concept site", image: W + "aura-villa.jpg", summary: "Luxury villa rental concept with search, filters, a map and a booking flow.", tools: "Next.js, TypeScript, Tailwind CSS", href: "https://villa-demo-lemon.vercel.app", code: GH + "villa-project" },
            { name: "Chess Buddy", kind: "game", image: W + "chess-buddy.jpg", summary: "Chess against Stockfish at four difficulty levels, with undo and PGN download.", tools: "Python, Streamlit, Stockfish", href: "https://chess-buddy.streamlit.app", code: GH + "chess-buddy" },
            { name: "LUMEN.cut", kind: "concept site", image: W + "lumen-cut.jpg", summary: "3D site and client portal for a video editing studio, with simulated booking, chat and payments.", tools: "React, three.js, Tailwind CSS" },
          ],
        },
      ]}
      certs={[
        { title: "Summer of AI Internship (Certificate of Participation)", issuer: "Viswam AI, with Swecha, IIIT Hyderabad and Meta", year: "2025", image: "/assets/certs/swecha-summer-internship.jpg", href: "https://learning.swecha.org/mod/customcert/verify_certificate.php" },
        { title: "Web Development Internship", issuer: "Intrainz", year: "2024", image: "/assets/certs/intrainz-internship.jpg" },
        { title: "Industrial Training", issuer: "Intrainz", year: "2024", image: "/assets/certs/intrainz-industrial-training.jpg" },
        { title: "Generative AI Workshop", issuer: "Growth School", year: "2026", image: "/assets/certs/growth-school-genai.jpg", href: "https://learners.growthschool.io/certificate/7400d506-5c00-4032-979a-8f1adc1fd591" },
        { title: "Python Programming (Certificate of Excellence)", issuer: "Innomatics Research Labs", year: "2026", image: "/assets/certs/innomatics-python.jpg" },
        { title: "Create a Netflix Clone in 90 Minutes (workshop)", issuer: "HCL GUVI", year: "2026", image: "/assets/certs/guvi-netflix-clone.jpg" },
        { title: "Solutions Architecture Job Simulation", issuer: "AWS, via Forage", year: "2025", image: "/assets/certs/forage-aws.jpg" },
        { title: "Software Engineering Job Simulation", issuer: "Goldman Sachs, via Forage", year: "2024", image: "/assets/certs/forage-goldman-sachs.jpg" },
        { title: "Data Visualisation Job Simulation", issuer: "Tata, via Forage", year: "2024", image: "/assets/certs/forage-tata.jpg" },
        { title: "Webinar participation, CSE (AI & ML)", issuer: "Sreyas Institute of Engineering and Technology", year: "2024", image: "/assets/certs/sreyas-webinar.jpg" },
      ]}
      facts={[
        { doodle: "music", text: "I make nostalgic Telugu and Hindi music reels" },
        { doodle: "globe", text: "I work in Telugu, Urdu, Hindi and English" },
        { doodle: "book", text: "I finished a 60-day agentic AI roadmap" },
        { doodle: "pencil", text: "I write technical articles on NumPy and Python" },
        { doodle: "heart", text: "I helped build India's first Telugu LLM data pipelines" },
        { doodle: "mountain", text: "most of my projects are live, so go ahead and click" },
      ]}
      factsNote="the things that never fit on a CV"
      thanks="Thank you"
      email="umarfaaruk154246@gmail.com"
      links={[
        { label: "GitHub", href: "https://github.com/Umarfaaruk" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/mahmmed-umar-faaruk-15a04626a/" },
        { label: "Resume", href: "/assets/Umar-Faaruk-Resume.pdf" },
      ]}
      letter={
        "I build at both ends of a product: models on the back, interfaces on the front.\n\nI launched StudyBudieai, I build sites for freelance clients, and my fire and smoke detection research is accepted for publication.\n\nI'm taking on paid web and AI work, and I'm open to AI/ML engineering roles. Tell me what you're building. I usually reply within a day."
      }
      signature="Umar"
    />
  )
}
