import MarginaliaPortfolioTemplate from "./marginalia-portfolio-template"

const SITE = "https://mahmmed-umar-faaruk.vercel.app"
const P = "/assets/images/projects/"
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
      bio="I'm an AI/ML engineer and web developer in Hyderabad. I like working at both ends of a product: *models on the back, clean interfaces on the front*. I have shipped 11 builds, from my own study platform StudyBuddy AI to client sites, and my deep-learning work on fire and smoke detection is [accepted for publication]. I'm taking on paid web and AI work, and I'm open to AI/ML engineering roles."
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
        { name: "React", mark: "Re", bg: "#20232a", fg: "#61dafb", note: "StudyBuddy AI, start to finish" },
        { name: "Next.js", mark: "Nx", bg: "#000000", fg: "#ffffff", note: "most of my client sites" },
        { name: "TypeScript", mark: "TS", bg: "#3178c6", fg: "#ffffff", note: "the Strategic Arc dashboard" },
        { name: "FastAPI", mark: "Fa", bg: "#059669", fg: "#ffffff", note: "the gateway behind Craft Connect" },
        { name: "Supabase", mark: "Sb", bg: "#1c1c1c", fg: "#3ecf8e", note: "Postgres with offline sync" },
        { name: "AWS", mark: "aws", bg: "#232f3e", fg: "#ff9900", note: "deployed in ap-south-1" },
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
      projectsNote="Hard skills? You'll find them all in here"
      projects={[
        {
          name: "StudyBuddy AI",
          tagline: "Study material, on demand.",
          kind: "AI product · EdTech",
          summary:
            "A self-directed learning platform I built and launched solo with React, TypeScript, Vite and Supabase. Groq-powered AI generates *study material on demand*, and the launch earned [15,000+ LinkedIn impressions] with engagement from professionals at Oracle and Morgan Stanley.",
          challenge: "Turn any topic into something a student can actually study from.",
          note: "shipped through GitHub Actions CI/CD",
          stats: [{ value: 15000, suffix: "+", label: "LinkedIn impressions at launch" }],
          images: shots("studybuddy"),
          screens: ["shot", "shot", "shot"],
          accent: "#f44a22",
          tag: "my own product",
          href: "https://study-buddy-ai-nu-seven.vercel.app",
        },
        {
          name: "Jobly",
          tagline: "Turn your resume into interview calls.",
          kind: "AI product · Careers",
          summary:
            "An *AI-perfected ATS resume* builder with [live job matching], skill-gap suggestions and an application tracker, so the whole job hunt lives in one place.",
          challenge: "Make a job hunt feel like one workflow instead of twelve tabs.",
          images: shots("jobly"),
          screens: ["shot", "shot", "shot"],
          accent: "#f59e0b",
          tag: "ai product",
          href: "https://jobly-pearl.vercel.app",
        },
        {
          name: "Café Spice",
          tagline: "Smart ordering, zero wait.",
          kind: "Restaurant tech · QR ordering",
          summary:
            "A live demo of a QR table-ordering product, built from the ground up: *database schema, backend and the customer ordering flow*. Guests [scan the table code], browse the menu and order from their phone, with no extra hardware for the restaurant.",
          challenge: "Let a restaurant take orders without buying any new equipment.",
          note: "schema, backend and UI, all mine",
          images: shots("cafespice"),
          screens: ["shot", "shot", "shot"],
          accent: "#f2a900",
          tag: "full-stack",
          href: "https://qr-table-ordering-system.vercel.app",
        },
        {
          name: "Krishna House",
          tagline: "Fine jewellery, heritage intact.",
          kind: "Client site · Luxury retail",
          summary:
            "A site for a heritage jewellery house with [43+ years of legacy]: *bespoke 92.5 silver artifacts*, bridal collections and rare gems, with WhatsApp ordering built in.",
          challenge: "Give an old family brand a luxury feel and a one-tap way to order.",
          stats: [{ value: 43, suffix: "+", label: "years of the house's legacy" }],
          images: shots("krishna"),
          screens: ["shot", "shot", "shot"],
          accent: "#b8913a",
          tag: "client work",
          href: "https://krishna-house-of-fine-jewellery.vercel.app",
        },
        {
          name: "Fire & Smoke",
          tagline: "Catch the flame before it spreads.",
          kind: "Computer vision · YOLOv11",
          year: "2025",
          summary:
            "A real-time detection pipeline built end to end: ingestion, preprocessing, augmentation, labelling and evaluation, benchmarked on mAP, F1, precision and recall, with *automated Twilio SMS alerts*. [Accepted for publication] in an AI Health Care book (2025, in press).",
          challenge: "Spot fire and smoke on live video fast enough to matter.",
          note: "research, accepted for publication",
          stats: [
            { value: 93.5, decimals: 1, suffix: "%", label: "mAP on the detection benchmark" },
            { value: 60, label: "frames per second, real time" },
          ],
          images: shots("fire"),
          screens: ["shot", "shot", "shot"],
          accent: "#ff6a2a",
          tag: "published research",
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
        { doodle: "mountain", text: "11 builds shipped, nine of them live to click" },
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
        "I build at both ends of a product: models on the back, interfaces on the front.\n\nI have shipped 11 builds, nine of them live, and my fire and smoke detection research is accepted for publication.\n\nI'm taking on paid web and AI work, and I'm open to AI/ML engineering roles. Tell me what you're building. I usually reply within a day."
      }
      signature="Umar"
    />
  )
}
