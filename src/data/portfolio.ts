export interface Project {
  id: string;
  name: string;
  headline: string;
  description: string;
  specs: { label: string; value: string }[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  id: string;
  timecode: string;
  company: string;
  role: string;
  employmentType?: string;
  period: string;
  location?: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  honors?: string;
  details?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: 'GOOGLE' | 'CISCO' | 'VTU' | 'IIT' | 'IBM' | 'OTHER';
  tag: string;
  headline: string;
  description: string;
  image?: string;
  date?: string;
}

const BASE_URL = import.meta.env.BASE_URL || "/";
const getAssetUrl = (p: string) => `${BASE_URL.replace(/\/$/, "")}/${p.replace(/^\//, "")}`;

export const PORTFOLIO_DATA = {
  hero: {
    name: "NITHIN GOWDA M S",
    title: "AI & ML ENGINEER",
    subtitles: ["Computer Vision Specialist", "Machine Learning Researcher", "Autonomous Systems Architect"],
    summary: "Bachelor of Engineering graduate in Artificial Intelligence & Machine Learning from Vivekananda Institute of Technology, Bengaluru (2022–2026, CGPA: 8.30). Designing and deploying intelligent software systems, bridging computer vision algorithms with database frameworks, and developing high-performance machine learning models.",
    philosophyQuote: "Developing software structures that leverage cognitive modeling to deliver verifiable, deterministic, and performant user solutions.",
    location: "Bengaluru, India",
    phone: "+91 8310790963",
    email: "nithingowda381@gmail.com",
    linkedin: "https://linkedin.com/in/nithingowdru",
    github: "https://github.com/nithingowda381",
    portfolioUrl: "https://nithingowda-portfolio.vercel.app/",
    resumeUrl: getAssetUrl("resume/Nithin_Resume.pdf"),
    resumePreviewUrl: getAssetUrl("resume/resume-preview.png"),
    photo: getAssetUrl("images/nithin-photo.jpg"),
  },

  experiences: [
    {
      id: "exp-saishradha",
      timecode: "00:08:15:02",
      company: "SAI SHRADHA IT CONSULTING",
      role: "Application Developer",
      employmentType: "Full-time",
      period: "May 2026 – Present",
      location: "Bengaluru, Karnataka, India · Hybrid",
      description: "Built an enterprise-grade CRM application.",
      achievements: [
        "Built a scalable enterprise CRM application.",
        "Streamlined real-time alert dispatching, incident tracking, and multi-department communication pipelines.",
        "Integrated relational schemas and responsive dashboard modules for operational monitoring."
      ],
      tags: ["CRM Application", "Full-Stack Development", "REST APIs"]
    },
    {
      id: "exp-freelance",
      timecode: "00:11:40:10",
      company: "FREELANCE",
      role: "Software Engineer",
      employmentType: "Freelance",
      period: "Jan 2026 – Present",
      location: "Bengaluru, Karnataka, India",
      description: "Delivering end-to-end software solutions, machine learning models, and custom web/application architectures for diverse client requirements.",
      achievements: [
        "Architecting bespoke software applications and scalable RESTful backends.",
        "Developing data processing pipelines and custom computer vision modules.",
        "Collaborating directly with stakeholders from requirements gathering to production release."
      ],
      tags: ["Python", "Flask", "Software Engineering", "Full-Stack"]
    },
    {
      id: "exp-mindmatrix",
      timecode: "00:14:22:04",
      company: "MINDMATRIXED",
      role: "Android App Developer using GenAi",
      employmentType: "Internship",
      period: "Feb 2026 – May 2026",
      location: "Remote",
      description: "Built an AI-powered Android learning application integrating Generative AI APIs to deliver personalised, context-aware educational content to users.",
      achievements: [
        "Built an AI-powered Android learning application integrating Generative AI APIs to deliver personalised, context-aware educational content to users.",
        "Designed end-to-end app architecture in Java/Kotlin, handling LLM prompt engineering, REST API integration, and mobile UI development.",
        "Iterated on product features based on user feedback, improving AI response quality and overall app responsiveness."
      ],
      tags: ["Android", "Generative AI", "Java", "Kotlin", "LLM APIs", "REST APIs"]
    },
    {
      id: "exp-stallion",
      timecode: "00:18:45:12",
      company: "STALLION COMFORT SYSTEMS",
      role: "AI Security Intern",
      employmentType: "Internship",
      period: "Feb 2025 – Apr 2025",
      location: "Bengaluru, Karnataka, India",
      description: "Developed a real-time AI-powered CCTV surveillance system for intrusion detection and employee tracking using YOLOv8 and Computer Vision on DVR-based camera feeds.",
      achievements: [
        "Developed a real-time AI-powered CCTV surveillance system for intrusion detection and employee tracking using YOLOv8 and Computer Vision on DVR-based camera feeds.",
        "Trained and fine-tuned custom object detection models, building a complete ML pipeline from data preparation to live deployment.",
        "Led the AI team as Team Leader, coordinating development tasks, reviewing code, and aligning the technical output with business requirements."
      ],
      tags: ["Computer Vision", "YOLOv8", "Python", "RTSP Feeds", "Model Training"]
    },
    {
      id: "exp-edunet",
      timecode: "00:22:15:08",
      company: "EDUNET FOUNDATION",
      role: "Cybersecurity Intern",
      employmentType: "Internship",
      period: "Jan 2025 – Feb 2025",
      location: "Remote",
      description: "Conducted cybersecurity research and technical implementations focused on steganography algorithms and secure data hiding.",
      achievements: [
        "Researched LSB steganographic techniques for tamper-proof data hiding.",
        "Secured administrative database credentials and cryptographic payload transmission.",
        "Completed technical evaluation and internship certification."
      ],
      tags: ["Steganography", "Cryptography", "Data Security"]
    },
    {
      id: "exp-hunar",
      timecode: "00:27:34:16",
      company: "HUNARINTERN",
      role: "Cybersecurity Intern",
      employmentType: "Internship",
      period: "Jun 2024 – Aug 2024",
      location: "India · Remote",
      description: "Conducted vulnerability scans on local network layers and implemented cryptographic integrity checks.",
      achievements: [
        "Performed protocol vulnerability audits to prevent spoofing and data interception.",
        "Implemented hash verification routines confirming packet and file structure integrity during transfer operations.",
        "Drafted remediation reports identifying critical network risk vectors."
      ],
      tags: ["Network Analysis", "Vulnerability Auditing", "Hash Verification"]
    },
    {
      id: "exp-octanet",
      timecode: "00:31:02:19",
      company: "OCTANET SERVICES PVT LTD",
      role: "Python Development Intern",
      employmentType: "Part-time",
      period: "Feb 2024 – Mar 2024",
      location: "Remote",
      description: "Engineered core backend workflows and transactional logic in Python following object-oriented paradigms.",
      achievements: [
        "Constructed a full terminal-based Bank ATM Simulator implementing robust object-oriented software patterns.",
        "Designed transaction logging, PIN verification security, balance validation, and exception handlers.",
        "Delivered production-grade Python scripts with comprehensive unit validations."
      ],
      tags: ["Python", "OOP Logic", "Software Architecture", "Unit Testing"]
    }
  ] as Experience[],

  projects: [
    {
      id: "proj-agrisense",
      name: "Agri-Sense",
      headline: "Smart Farming Assistant",
      description: "An intelligent web application designed to empower farmers with data-driven insights for improved agricultural practices. By integrating machine learning, the platform offers real-time recommendations on crop selection, fertilizer usage, and disease detection, thereby enhancing productivity and sustainability.",
      specs: [
        { label: "Crop Recommendation", value: "Suggestions based on soil parameters and climate" },
        { label: "Fertilizer Guidance", value: "Nutrient-level NPK optimization advice" },
        { label: "Disease Prediction", value: "Leaf upload diagnosis using deep learning" },
        { label: "Backend Framework", value: "Flask (Python), PyTorch, TensorFlow, Scikit-learn" }
      ],
      repoUrl: "https://github.com/nithingowda381/Agri-Sense",
      liveUrl: "https://github.com/nithingowda381/Agri-Sense"
    },
    {
      id: "proj-camctrlx",
      name: "CamCtrlX",
      headline: "AI-Powered Attendance Management System",
      description: "A comprehensive AI-powered attendance management system that combines computer vision, face recognition, and real-time video processing to automate employee attendance tracking. The system provides multiple authentication methods, live video monitoring, and detailed analytics for workforce management.",
      specs: [
        { label: "Authentication", value: "LBPH face recognition and role-based access" },
        { label: "Video Processing", value: "Real-time streaming with YOLOv8 person detection" },
        { label: "Multi-Camera Support", value: "Webcam, RTSP, and IP camera feeds" },
        { label: "Reporting", value: "Live statistics dashboard and Excel export" }
      ],
      repoUrl: "https://github.com/nithingowda381/CamCrtlX",
      liveUrl: "https://github.com/nithingowda381/CamCrtlX"
    },
    {
      id: "proj-forensic",
      name: "Forensic Investigation Hub",
      headline: "Investigation & Case Evidence Database",
      description: "A relational database schema for managing investigation profiles, chain of custody logs, and forensics data with automated database triggers.",
      specs: [
        { label: "Core Database", value: "MySQL relational architecture" },
        { label: "Audit Mechanism", value: "Automated triggers and stored procedures" },
        { label: "Integrity", value: "Foreign key cascades and role-based access control" },
        { label: "Backend Integration", value: "Python database connectors" }
      ],
      repoUrl: "https://github.com/nithingowda381/FORENSIC-INVESTIGATION-AND-CRIME-MANAGEMENT-SYSTEM.",
      liveUrl: "https://github.com/nithingowda381/FORENSIC-INVESTIGATION-AND-CRIME-MANAGEMENT-SYSTEM."
    },
    {
      id: "proj-gramayatri",
      name: "Grama Yatri",
      headline: "Rural Community Transit & Route Navigation",
      description: "A community-focused application engineered to solve transit information scarcity in rural regions, offering offline-friendly schedules and low-latency route navigation.",
      specs: [
        { label: "Architecture", value: "MVVM, Coroutines, Reactive UI" },
        { label: "Networking", value: "Retrofit 2 with local caching" },
        { label: "Technology Stack", value: "Kotlin, Modern Client Architecture" },
        { label: "Data Footprint", value: "Ultra-low bandwidth optimized" }
      ],
      repoUrl: "https://github.com/nithingowda381",
      liveUrl: "https://github.com/nithingowda381"
    }
  ] as Project[],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning",
      institution: "Vivekananda Institute of Technology (VKIT)",
      location: "Bengaluru, Karnataka",
      period: "2022 – 2026",
      score: "CGPA: 8.30",
    },
    {
      degree: "Pre-University Course (PCMB — Physics, Chemistry, Mathematics, Biology)",
      institution: "Sree Ayyappa Education Centre & Composite PU College",
      location: "Karnataka",
      period: "Completed 2022",
      score: "Score: 72%",
    }
  ] as Education[],

  certifications: [
    {
      id: "cert-google-ai",
      title: "Google AI Essentials Certificate",
      issuer: "Google & Coursera",
      category: "GOOGLE",
      tag: "GOOGLE",
      headline: "Generative AI Systems",
      description: "Generative AI architectures, prompt engineering pipelines, foundation models, and responsible AI deployment frameworks.",
      image: getAssetUrl("images/Google Ai Essentials.png"),
      date: "Aug 2024"
    },
    {
      id: "cert-vtu-cv-gold",
      title: "Computer Vision — VTU Elite Gold",
      issuer: "VTU & NPTEL",
      category: "VTU",
      tag: "VTU",
      headline: "Top Tier Honors Distinction",
      description: "Homography, optical flow, stereo vision, feature extraction (SIFT/SURF), and edge filtering algorithms.",
      image: getAssetUrl("images/Compputer Visiom.jpg"),
      date: "Jan 2026"
    },
    {
      id: "cert-intel-ai",
      title: "AI for All Certification",
      issuer: "Intel Corporation & Skill India",
      category: "OTHER",
      tag: "INTEL",
      headline: "AI Architecture & Awareness",
      description: "Artificial intelligence principles, neural networks, and cognitive modeling for real-world solutions.",
      image: getAssetUrl("images/Al for All.png")
    },
    {
      id: "cert-iitm-ai-search",
      title: "AI Search Methods for Problem Solving",
      issuer: "IIT Madras & NPTEL",
      category: "IIT",
      tag: "IIT MADRAS",
      headline: "Heuristic Search & Problem Formulation",
      description: "Heuristic search theory including A*, IDA*, alpha-beta pruning for games, genetic algorithms, and constraint satisfaction problems.",
      image: getAssetUrl("images/Artificial Intelligence Search Methods For Problem Solving, IIT Madras.png"),
      date: "Apr 2026"
    },
    {
      id: "cert-iisc-dl-cv",
      title: "Deep Learning for Computer Vision",
      issuer: "IISc Bengaluru & NPTEL",
      category: "IIT",
      tag: "IISC BENGALURU",
      headline: "Neural Vision Architectures",
      description: "Convolutional Neural Networks, ResNets, autoencoders, semantic segmentation, and object detection algorithms.",
      image: getAssetUrl("images/Deep Learning for Computer Vision.png"),
      date: "Mar 2026"
    },
    {
      id: "cert-vtu-intro-ml",
      title: "Introduction to Machine Learning",
      issuer: "VTU & NPTEL",
      category: "VTU",
      tag: "VTU",
      headline: "Supervised & Unsupervised Algorithms",
      description: "Supervised and unsupervised learning, regression analysis, decision trees, support vector machines, and ensemble methods.",
      image: getAssetUrl("images/Introduction to machine learning-VTU.png"),
      date: "May 2026"
    },
    {
      id: "cert-iitm-py-ds",
      title: "Python for Data Science",
      issuer: "IIT Madras & NPTEL",
      category: "IIT",
      tag: "IIT MADRAS",
      headline: "Scientific Computation",
      description: "Numerical computing with NumPy, Pandas data structures, scientific plotting, statistical hypothesis testing, and regression analysis.",
      image: getAssetUrl("images/Python for Data Science.png"),
      date: "May 2026"
    },
    {
      id: "cert-iitm-rl",
      title: "Reinforcement Learning",
      issuer: "IIT Madras & NPTEL",
      category: "IIT",
      tag: "IIT MADRAS",
      headline: "Markov Decision Processes",
      description: "Markov Decision Processes (MDPs), Bellman equations, dynamic programming, Monte Carlo methods, Q-learning, and SARSA policy iteration.",
      image: getAssetUrl("images/Reinforcement Learning.jpg"),
      date: "Jan 2026"
    },
    {
      id: "cert-ibm-data-analysis",
      title: "Data Analysis with Python",
      issuer: "IBM & Cognitive Class",
      category: "IBM",
      tag: "IBM",
      headline: "Exploratory Analytics",
      description: "Exploratory Data Analysis (EDA), model development, polynomial regression, pipeline construction, and grid search hyperparameter tuning.",
      image: getAssetUrl("images/data Analysis With Python by Cognitive Class.jpeg"),
      date: "Jan 2024"
    },
    {
      id: "cert-vtu-data-analytics",
      title: "Data Analytics with Python",
      issuer: "VTU Certification Program",
      category: "VTU",
      tag: "VTU",
      headline: "ETL & Analytics Pipelines",
      description: "Statistical computation, dataset wrangling, ETL pipelines, and business intelligence dashboards with Python and Seaborn.",
      image: getAssetUrl("images/Data Analytics with Python.png"),
      date: "Aug 2025"
    },
    {
      id: "cert-iitb-learning-analytics",
      title: "Learning Analytics Tools",
      issuer: "IIT Bombay & NPTEL",
      category: "IIT",
      tag: "IIT BOMBAY",
      headline: "Educational Mining",
      description: "Educational data mining, learner analytics models, diagnostic visual dashboards, and student behavioral clustering.",
      image: getAssetUrl("images/Learning Analytics Tools.png"),
      date: "Apr 2026"
    },
    {
      id: "cert-cisco-py1",
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy & OpenEDG",
      category: "CISCO",
      tag: "CISCO",
      headline: "Core Syntax & Algorithmic Patterns",
      description: "Core algorithms, data structures (lists, tuples, dicts), procedural modules, exception architecture, and file I/O operations.",
      image: getAssetUrl("images/Python Essentials 1.png")
    },
    {
      id: "cert-hackerrank-py",
      title: "Python (Basics) Skills Assessment",
      issuer: "HackerRank",
      category: "OTHER",
      tag: "HACKERRANK",
      headline: "Algorithmic Verification",
      description: "Validated algorithmic capability in Python, including strings, lists, mathematical simulations, control flow, and computational efficiency.",
      image: getAssetUrl("images/Python basics hackerank.jpg")
    },
    {
      id: "cert-udemy-c",
      title: "C Programming — Basics to Advance Level",
      issuer: "Udemy",
      category: "OTHER",
      tag: "UDEMY",
      headline: "Low-Level Memory Architecture",
      description: "Mastery of pointers, memory allocation (malloc/free), structs, recursion, and low-level algorithmic logic.",
      image: getAssetUrl("images/C Programming basics to Advanance Level.jpg")
    },
    {
      id: "cert-udemy-angular",
      title: "Angular for Beginners — Basics to Advance",
      issuer: "Udemy",
      category: "OTHER",
      tag: "UDEMY",
      headline: "Component Frameworks",
      description: "Component architecture, TypeScript fundamentals, reactive forms, dependency injection, and REST API consumption.",
      image: getAssetUrl("images/Angular for beginners from Basics to Advance.jpg")
    },
    {
      id: "cert-udemy-iot",
      title: "Internet of Things (IoT)",
      issuer: "Udemy",
      category: "OTHER",
      tag: "UDEMY",
      headline: "Sensor Telemetry & Controller Architecture",
      description: "Sensor circuit architecture, microcontroller programming (Arduino & ESP32), MQTT broker protocols, and cloud sensor telemetry.",
      image: getAssetUrl("images/Internet of Things (iot).jpg")
    }
  ] as Certification[]
};
