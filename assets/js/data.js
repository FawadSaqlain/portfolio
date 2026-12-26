// Keep skills unscored unless a percentage comes from a defined assessment.
window.skillsData = [
  {
    title: "Frontend & UI",
    icon: "bi-window",
    description: "Building responsive, polished web interfaces.",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Vite" },
      { name: "Figma" }
    ]
  },
  {
    title: "Backend & APIs",
    icon: "bi-hdd-network",
    description: "Developing application logic and web services.",
    skills: [
      { name: "Django" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Laravel" },
      { name: "REST APIs" }
    ]
  },
  {
    title: "Mobile Development",
    icon: "bi-phone",
    description: "Creating cross-platform mobile applications.",
    skills: [
      { name: "Flutter" },
      { name: "Dart" }
    ]
  },
  {
    title: "Data & AI",
    icon: "bi-graph-up-arrow",
    description: "Exploring data analysis and machine learning.",
    skills: [
      { name: "Python" },
      { name: "Pandas" },
      { name: "Scikit-learn" },
      { name: "TensorFlow" },
      { name: "NLTK" },
      { name: "Google Colab" }
    ]
  },
  {
    title: "Databases",
    icon: "bi-database",
    description: "Working with relational and document databases.",
    skills: [
      { name: "SQL" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Supabase" },
      { name: "MySQL / MSSQL" }
    ]
  },
  {
    title: "Tools & Design",
    icon: "bi-tools",
    description: "Using practical tools for collaboration and delivery.",
    skills: [
      { name: "Git & GitHub" },
      { name: "Linux" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "MS Visio" },
      { name: "Draw.io" },
      { name: "Canva" }
    ]
  },
  {
    title: "Generative AI & NLP",
    icon: "bi-robot",
    description: "Applying language and retrieval techniques in learning projects.",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)" },
      { name: "FAISS" },
      { name: "Sentence Transformers" },
      { name: "Groq API" },
      { name: "Hugging Face / Gradio" },
      { name: "TF-IDF & cosine similarity" }
    ]
  }
];

// window.resumeData: personal profile, education, projects
window.resumeData = {
  downloads: {
    general: {
      href: "assets/resume/Fawad_Saqlain_General_Resume.pdf",
      download: "Muhammad-Fawad-Saqlain-General-CV.pdf",
      label: "Download General CV"
    },
    tailored: [
      {
        href: "assets/resume/Fawad_Saqlain_AI_ML_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-AI-Machine-Learning-CV.pdf",
        label: "AI & Machine Learning CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_Computer_Science_Teacher_CV (1).pdf",
        download: "Muhammad-Fawad-Saqlain-Computer-Science-Teacher-CV.pdf",
        label: "Computer Science Teacher CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_COMSATS_Vehari_TA_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-COMSATS-Teaching-Assistant-CV.pdf",
        label: "COMSATS Teaching Assistant CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_Cybersecurity_Trainee_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-Cybersecurity-Trainee-CV.pdf",
        label: "Cybersecurity Trainee CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_Data_Analyst_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-Data-Analyst-CV.pdf",
        label: "Data Analyst CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_IT_Technical_Support_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-IT-Technical-Support-CV.pdf",
        label: "IT Technical Support CV"
      },
      {
        href: "assets/resume/Fawad_Saqlain_Software_Developer_CV.pdf",
        download: "Muhammad-Fawad-Saqlain-Software-Developer-CV.pdf",
        label: "Software Developer CV"
      },
      {
        href: "assets/resume/MERN_Stack_AI_Developer.pdf",
        download: "Muhammad-Fawad-Saqlain-MERN-Stack-AI-Developer-CV.pdf",
        label: "MERN Stack & AI Developer CV"
      }
    ]
  },
  summary: {
    name: "Muhammad Fawad Saqlain",
    // Summary of education and experience
    description: "Software Engineering graduate from COMSATS University Islamabad (Vehari Campus) with a CGPA of 3.19/4.00. Completed a Volunteer Management Internship at Alkhidmat Foundation Pakistan (June–Aug 2026). Experienced in full-stack web and mobile development, data analysis/ML, and cybersecurity incident response.",
    contact: [
      "Vehari, Punjab, Pakistan",
      "+923228730277",
      "saqlainfawad@gmail.com"
    ]
  },
  education: [
    {
      degree: "BS Software Engineering",
      years: "2022 – 2026",
      school: "COMSATS University Islamabad, Vehari Campus",
      details: "Completed the degree on 6 July 2026 with a CGPA of 3.19/4.00.",
      document: {
        href: "assets/resume/bsse_resultcard.pdf",
        download: "Muhammad-Fawad-Saqlain-BSSE-Result-Card.pdf",
        label: "Download result card"
      }
    }
  ],
  experience: [
    {
      role: "Volunteer Management Intern",
      organization: "Alkhidmat Foundation Pakistan",
      years: "June – August 2026",
      details: "Completed a volunteer management internship; the completion letter and certificate are available in the Certifications section."
    }
  ],
  projects: [
    {
      title: "IRIS — Incident Response & Investigation System",
      tech: "Python, Django, PostgreSQL, Supabase, SHA-256, RAG (optional)",
      details: [
        "Built an incident response hackathon MVP for security-log analysis, timeline management, digital-evidence handling, containment checklists, and PDF reporting.",
        "Handled rule-based detection for CSV/JSON/TXT logs; implemented an evidence vault with SHA-256 hashing and custody records.",
        "The optional RAG AI assistant requires external configuration and is disabled by default."
      ]
    },
    {
      title: "Let's Go — Route-Based Ride-Sharing App",
      tech: "Flutter, Dart, Python, Django, TiDB, OpenStreetMap, Geoapify",
      details: [
        "Team final-year project (with Ali Raza) connecting passengers and local van/rickshaw drivers on common routes.",
        "Developed Flutter mobile app and Django backend including ride requests, route matching, fare negotiation, and OTP verification.",
        "Implemented TF-IDF and cosine-similarity prototype for ride recommendations; reported Hit@10=1.00, MRR=0.9373, NDCG=0.9536, MAP=0.9373."
      ]
    },
    {
      title: "Retail Demand Prediction & Stock Recommendation System",
      tech: "Python, Streamlit, Pandas, Scikit-learn",
      details: [
        "Built a retail analytics prototype that forecasts weekly demand from uploaded sales data and calculates suggested replenishment quantities.",
        "Compared a Random Forest model with a previous-week-sales baseline using a chronological train/test split."
      ]
    },
    {
      title: "CVUR Portal — Course Review Management System",
      tech: "React, Vite, Redux, Express.js, EJS, MongoDB, JWT, Chart.js",
      details: [
        "Full-stack platform for COMSATS Vehari course feedback (students) and academic administration (admins).",
        "Enabled anonymous course/instructor reviews, timetable management, and review analytics."
      ]
    }
  ]
};

// window.certificationsData: certificates, courses, and training
window.certificationsData = [
  // Microsoft Learn modules (certificates of completion)
  { id: 4, title: "Introduction to Developing AI Agents", category: "Microsoft Learn",
    images: ["assets/img/certificates/1 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Completed 19 Aug 2025.",
    details: "Microsoft Learn module 'Introduction to Developing AI Agents' (19 Aug 2025)."
  },
  { id: 5, title: "Introduction to Microsoft AI Agent Solutions", category: "Microsoft Learn",
    images: ["assets/img/certificates/2 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Completed 20 Aug 2025.",
    details: "Microsoft Learn module 'Introduction to Microsoft AI Agent Solutions' (20 Aug 2025)."
  },
  { id: 6, title: "Get Started with AI Agent Development on Azure", category: "Microsoft Learn",
    images: ["assets/img/certificates/3 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Completed 20 Aug 2025.",
    details: "Microsoft Learn module 'Get Started with AI Agent Development on Azure' (20 Aug 2025)."
  },
  { id: 7, title: "Build Your Kernel", category: "Microsoft Learn",
    images: ["assets/img/certificates/4 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Microsoft Learn module.",
    details: "Completed the Microsoft Learn module 'Build Your Kernel'. The completion date is not listed."
  },
  // Cisco Networking Academy courses (certificates)
  { id: 8, title: "Networking Basics", category: "Cisco Networking Academy",
    images: ["assets/img/certificates/Networking_Basics_certificate_saqlainfawad-gmail-com_e5bad4d5-9abc-4906-a0a5-1f08b2fceec0.webp"],
    description: "Completed June 2026.",
    details: "Cisco Networking Academy course 'Networking Basics' (June 2026)."
  },
  { id: 9, title: "Orchestrate a Multi-Agent Solution Using Semantic Kernel", category: "Microsoft Learn",
    images: ["assets/img/certificates/5 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Microsoft Learn module.",
    details: "Completed the Microsoft Learn module 'Orchestrate a Multi-Agent Solution Using Semantic Kernel'. The completion date is not listed."
  },
  { id: 10, title: "Introduction to AI Concepts", category: "Microsoft Learn",
    images: ["assets/img/certificates/Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Microsoft Learn module.",
    details: "Completed the Microsoft Learn module 'Introduction to AI Concepts'. The completion date is not listed."
  },
  { id: 11, title: "Plan and Prepare to Develop AI Solutions on Azure", category: "Microsoft Learn",
    images: ["assets/img/certificates/6 Achievements - muhammadfawadsaqlain-3266 _ Microsoft Learn.webp"],
    description: "Microsoft Learn module.",
    details: "Completed the Microsoft Learn module 'Plan and Prepare to Develop AI Solutions on Azure'. The completion date is not listed."
  },
  // Google/Coursera individual courses (certificates of completion)
  { id: 22, title: "Foundations of Cybersecurity", category: "Google / Coursera",
    images: ["assets/img/certificates/Foundations of Cybersecurity.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Foundations of Cybersecurity'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 23, title: "Play It Safe: Manage Security Risks", category: "Google / Coursera",
    images: ["assets/img/certificates/Play It Safe Manage Security Risks.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Play It Safe: Manage Security Risks'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 24, title: "Connect and Protect: Networks and Network Security", category: "Google / Coursera",
    images: ["assets/img/certificates/Connect and Protect Networks and Network Security.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Connect and Protect: Networks and Network Security'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 25, title: "Tools of the Trade: Linux and SQL", category: "Google / Coursera",
    images: ["assets/img/certificates/Tools of the Trade Linux and SQL.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Tools of the Trade: Linux and SQL'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 26, title: "Foundations: Data, Data, Everywhere", category: "Google / Coursera",
    images: ["assets/img/certificates/Foundations Data, Data, Everywhere.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Data Analytics Foundations'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 27, title: "Ask Questions to Make Data-Driven Decisions", category: "Google / Coursera",
    images: ["assets/img/certificates/Ask Questions to Make Data-Driven Decisions.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Ask Questions to Make Data-Driven Decisions'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 28, title: "Prepare Data for Exploration", category: "Google / Coursera",
    images: ["assets/img/certificates/Prepare Data for Exploration.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Prepare Data for Exploration'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  { id: 29, title: "Process Data from Dirty to Clean", category: "Google / Coursera",
    images: ["assets/img/certificates/Process Data from Dirty to Clean.webp"],
    description: "Google / Coursera course.",
    details: "Completed the Google/Coursera course 'Process Data from Dirty to Clean'. The completion date is not listed; this is not presented as a full professional certificate."
  },
  // Other relevant certifications/training
  { id: 14, title: "AI Using Python", category: "DigiSkills",
    images: ["assets/img/certificates/Artificial Intelligence using Python.webp"],
    description: "Completed Nov 2026.",
    details: "DigiSkills course 'AI Using Python' (Nov 2026)."
  },
  { id: 15, title: "Cloud Computing", category: "DigiSkills",
    images: ["assets/img/certificates/Cloud Computing.webp"],
    description: "Completed Nov 2026.",
    details: "DigiSkills course 'Cloud Computing' (Nov 2026)."
  },
  { id: 16, title: "Introduction to Data Science", category: "Cisco Networking Academy",
    images: ["assets/img/certificates/Introduction to Data Science.jpg"],
    description: "Cisco Networking Academy course.",
    details: "Completed the Cisco Networking Academy course 'Introduction to Data Science'. The completion date is not listed."
  },
  { id: 17, title: "Introduction to Cybersecurity", category: "Cisco Networking Academy",
    images: ["assets/img/certificates/Introduction to Cybersecurity.jpg"],
    description: "Cisco Networking Academy course.",
    details: "Completed the Cisco Networking Academy course 'Introduction to Cybersecurity'. The completion date is not listed."
  },
  // { id: 18, title: "IoT and Digital Transformation", category: "Cisco Networking Academy",
  //   images: ["assets/img/certificates/iot-digital-transformation.jpg"],
  //   description: "Completed (date TBD).",
  //   details: "Cisco Networking Academy course 'IoT and Digital Transformation'; completion date not confirmed."
  // },
  { id: 19, title: "Getting Started with Cisco Packet Tracer", category: "Cisco Networking Academy",
    images: ["assets/img/certificates/Getting Started with Cisco Packet Tracer.jpg"],
    description: "Cisco Networking Academy course.",
    details: "Completed the Cisco Networking Academy course 'Getting Started with Cisco Packet Tracer'. The completion date is not listed."
  },
  { id: 20, title: "AI Cybersecurity and Governance", category: "Course",
    images: ["assets/img/certificates/AI Cybersecurity and Governance.jpg"],
    description: "Columbia University coursework.",
    details: "Coursework 'AI Cybersecurity and Governance' in association with Columbia University; no full certificate claimed."
  },
  { id: 21, title: "Digital Voices Training", category: "Training",
    images: ["assets/img/certificates/PUAN – Digital Voices Training Certificate.jpg"],
    description: "Pakistan-U.S. Alumni Network (PUAN), 2026.",
    details: "Completed Digital Voices training with the Pakistan-U.S. Alumni Network (PUAN) in 2026."
  },
  // { id: 30, title: "HCCDA-AI Training — NAVTTC / Master Mind IT Solutions", category: "Training",
  //   images: ["assets/img/certificates/hccda-ai-training.jpg"],
  //   description: "Started Sept 2026 (ongoing).",
  //   details: "Huawei HCCDA-AI training (NAVTTC/Master Mind IT Solutions), began 12 Sep 2026 (training in progress, certificate pending)."
  // },
  { id: 31, title: "Aspire Leaders Program", category: "Leadership Program",
    images: ["assets/img/certificates/2026 Aspire Leaders Program.webp"],
    description: "Completed 2026 Aspire Leaders Program.",
    details: "Completed all modules of the Aspire Leaders Program (2026, 40 hours coursework)."
  },
  { id: 32, title: "Volunteer Internship — Alkhidmat Foundation Pakistan", category: "Experience",
    images: [
      "assets/img/certificates/Volunteer Management Internship – Completion Certificate.webp",
      "assets/img/certificates/Volunteer Management Internship – Completion Letter.webp"
    ],
    description: "30 June – 31 August 2026.",
    details: "Volunteer Management Internship at Alkhidmat Foundation Pakistan (June–August 2026)."
  }
];

// window.achievementsData: awards, competition results, and recognitions
window.achievementsData = [
  {
    id: 1,
    title: "Visio Spark 2025 — Second Place",
    images: ["assets/img/achievements/visio spark chash and shield.webp"],
    description: "Second Place / Runner-Up at Visio Spark 2025.",
    details: "Awarded runner-up (second place) for a project at Visio Spark 2025."
  },
  {
    id: 2,
    title: "Tech Exhibit 2026",
    images: ["assets/img/achievements/Muhammad Fawad tech exibit certificate.webp"],
    description: "Presented Let's Go final-year project at Air University Multan.",
    details: "Presented the final-year project 'Let's Go' at the 2026 Tech Exhibit hosted by Air University, Multan."
  },
  {
    id: 3,
    title: "Best Presenter Award",
    images: [
      "assets/img/achievements/best presenter certificate.webp",
      "assets/img/achievements/best presenter troffee.webp"
    ],
    description: "Best Presenter, February 2023.",
    details: "Received the Best Presenter Award in February 2023."
  },
  {
    id: 12,
    title: "National Skill Competency Test (NSCT)",
    images: ["assets/img/achievements/ncst_test_result.jpg"],
    description: "92.2 percentile; test date: 4 April 2026.",
    details: "National Skill Competency Test (NSCT) result: scored in the 92.2 percentile on 4 April 2026."
  },
  {
    id: 13,
    title: "Seerat-un-Nabi Quiz",
    images: ["assets/img/achievements/Seerat-un-Nabi Quiz.jpg"],
    description: "Second Position.",
    details: "Achieved second position in the Seerat-un-Nabi Quiz."
  }
];

// window.portfolioData: projects (title, category, links, descriptions)
window.portfolioData = [
  // =========================================================
  // 1. CYBERSECURITY & INCIDENT RESPONSE
  // =========================================================
  {
    id: 16,
    title: "IRIS — Incident Response & Investigation System",
    category: "Web App, Cybersecurity, DFIR",
    client: "Pak Angels GenAI Hackathon Project",
    date: "2026",
    url: "https://github.com/FawadSaqlain/mid-hackathon-project-iris",
    liveUrl: "https://mid-hackathon-project-iris.vercel.app/",
    images: ["assets/img/portfolio/iris.webp"],
    description: "A digital forensics and incident response platform for analyzing security logs, building incident timelines, preserving digital evidence, and producing investigation reports.",
    details: "IRIS is a Django-based DFIR hackathon MVP developed using Python, Django, PostgreSQL and Supabase. Its five core modules cover CSV, JSON and TXT log uploads with predefined rule-based detection for brute-force activity, suspicious logins and privilege escalation; incident timeline tracking; an evidence vault using SHA-256 hashes and chain-of-custody records; a containment checklist; and PDF investigation reports. An optional retrieval-augmented investigation assistant is disabled by default and requires external provider configuration. This is an educational hackathon prototype, not a production enterprise DFIR platform."
  },

  // =========================================================
  // 2. FINAL YEAR PROJECT
  // =========================================================
  {
    id: 12,
    title: "Let's Go — Smart Route-Based Ride-Sharing Platform",
    category: "Mobile App, Web App, Recommendation Systems",
    client: "Final Year Project — COMSATS University",
    date: "2025–2026",
    url: "https://github.com/FawadSaqlain/Lets-Go",
    images: ["assets/img/portfolio/Lets-go ride sharing app.webp"],
    description: "A route-based ride-sharing platform designed for local commuting in South Punjab, connecting passengers and local van or rickshaw drivers through shared routes.",
    details: "Developed as a team final-year project with Ali Raza. The system combines a Flutter/Dart mobile application, Django backend, and web-based administration interface. Features include passenger and driver workflows, route-based ride matching, ride requests, fare negotiation, cash-payment handling, gender-based matching preferences, and five-minute OTP verification. OpenStreetMap and Geoapify provide mapping and location-related functionality. A recommendation prototype using TF-IDF and cosine similarity was developed with Hugging Face Gradio. Reported evaluation metrics were Hit@10 = 1.00, MRR@10 = 0.9373, NDCG@10 = 0.9536 and MAP@10 = 0.9373. The project was also presented at Tech Exhibit 2026, Air University Multan. Core project stack: Flutter, Dart, Django, TiDB, OpenStreetMap and Geoapify."
  },

  // =========================================================
  // 3. AI / DATA SCIENCE — HCCDA-AI TRAINING PROJECT
  // =========================================================
  {
    id: 19,
    title: "Retail Demand Prediction & Stock Recommendation System",
    category: "AI, Machine Learning, Data Science, Streamlit",
    client: "Huawei HCCDA-AI Training Project",
    date: "2026",
    url: "",
    images: ["assets/img/portfolio/Retail Demand Prediction & Stock Recommendation System.webp"],
    description: "A Streamlit-based retail analytics prototype that forecasts weekly product demand and recommends stock replenishment using historical sales data.",
    details: "Built with Python, Streamlit, Pandas and Scikit-learn as a practical AI and cloud-training project. Users can upload CSV or Excel sales data, or select a demonstration dataset. The application validates and cleans transactions, aggregates product demand by week, trains a Random Forest regression model using a chronological train/test split, and compares its mean absolute error with a previous-week-sales baseline. It then forecasts next-week demand and calculates suggested reorder quantities using user-provided current-stock and safety-stock values. The dashboard displays low-stock alerts and allows recommendation data to be downloaded as CSV. The included demonstration dataset is synthetic. This prototype does not connect to a live point-of-sale or inventory system, automatically place orders, or monitor physical shelves. Huawei Cloud OBS and ModelArts integrations were optional and are not presented as successfully deployed services."
  },

  // =========================================================
  // 4. GENERATIVE AI / RAG
  // =========================================================
  {
    id: 17,
    title: "AI Document Q&A Chatbot — Retrieval-Augmented Generation",
    category: "Generative AI, RAG, Web App",
    client: "Personal AI Project",
    date: "2026",
    url: "",
    images: ["assets/img/portfolio/AI Document Q&A Chatbot — Retrieval-Augmented Generation.webp"],
    description: "A document-grounded question-answering prototype that retrieves relevant information from uploaded PDF and TXT files.",
    details: "Developed using Python, Flask, Sentence Transformers, FAISS and a configured Groq-hosted language model. The application processes uploaded PDF and TXT documents, divides their content into chunks, creates semantic embeddings, and indexes them for vector retrieval. FAISS retrieves the top relevant passages, which are provided to the language model to generate answers grounded in the uploaded documents. Responses include source references to support verification. This is a working learning prototype rather than a production document-management or enterprise chatbot service."
  },

  // =========================================================
  // 5. WEB APPLICATIONS
  // =========================================================
  {
    id: 6,
    title: "CVUR Portal — Course Review Management System",
    category: "Web App, Full-Stack Development",
    client: "COMSATS Academic Project",
    date: "2025–2026",
    url: "https://github.com/FawadSaqlain/cvur-portal",
    liveUrl: "https://cvur-portal.vercel.app/",
    images: ["assets/img/portfolio/cvur portal.webp"],
    description: "A university course and instructor review platform with anonymous student feedback, academic administration, and analytics dashboards.",
    details: "Developed a full-stack web application for COMSATS University using React, Vite, Redux Toolkit, Node.js, Express.js, EJS and MongoDB. Students can submit anonymous feedback and reviews about courses and instructors. Administrative workflows support management of courses, instructors, academic offerings and timetables. The system includes REST APIs, JWT authentication, email verification, bcrypt password hashing and Chart.js dashboards for review analytics. Postman was used during API testing."
  },

  {
    id: 1,
    title: "General Store Inventory, Billing & Receipt Management System",
    category: "Web App, Database Management",
    client: "Academic Project",
    date: "2023",
    url: "https://github.com/FawadSaqlain/DBMS-PROJECT",
    images: ["assets/img/portfolio/general-store-ms.webp"],
    description: "A Django and Microsoft SQL Server application for managing store inventory, counter sales, customer receipts, staff roles, and sales reporting.",
    details: "Developed using Python, Django and Microsoft SQL Server. The application separates inventory, counter-sales and administration workflows. Inventory features include product registration, stock quantity and price updates, product searching and sorting. Counter operations support product selection, receipt generation, customer information and email receipt handling, with sold quantities reflected in inventory records. Administrative functionality includes staff account management, role-based access for inventory and counter staff, and sales-reporting workflows. The repository contains the Django application and database-oriented implementation."
  },

  {
    id: 8,
    title: "Quizify — Online Quiz Management Platform",
    category: "Web App, Education Technology",
    client: "Academic Project",
    date: "2025–2026",
    url: "https://github.com/FawadSaqlain/quizify-in-laravel",
    images: ["assets/img/portfolio/quizify app.webp"],
    description: "A role-based online quiz management platform supporting administrators, teachers, and students.",
    details: "Built with PHP, Laravel 12, Blade, Tailwind CSS, SQLite and Vite. Quizify provides separate Admin, Teacher and Student workflows. Teachers can manage question banks and create quizzes with multiple question types and access keys. Students can attempt available quizzes and view results. Objective questions support automatic scoring, while short-answer questions can be evaluated manually. The system also includes quiz management and result-reporting workflows."
  },

  {
    id: 7,
    title: "Blog App — React & Node.js",
    category: "Web App, Full-Stack Development",
    client: "Personal Project",
    date: "2025",
    url: "https://github.com/FawadSaqlain/blog-app-react",
    images: ["assets/img/portfolio/blog app.webp"],
    description: "A full-stack blogging platform with user authentication, post management, image uploads, drafts, and publishing controls.",
    details: "Developed with React, Vite and Redux Toolkit on the frontend, and Node.js, Express.js and MongoDB on the backend. Users can register, log in, create and edit posts, manage unpublished drafts, add tags, upload images and publish content. The application uses session-based authentication, with backend routes and database models supporting blog post management."
  },

  // =========================================================
  // 6. AI / MACHINE LEARNING COURSEWORK
  // =========================================================
  {
    id: 18,
    title: "Toxic Comment Classification",
    category: "Machine Learning, NLP, Deep Learning",
    client: "DigiSkills AI Using Python — Course Project",
    date: "2026",
    url: "",
    images: ["assets/img/portfolio/Toxic Comment Classification.webp"],
    description: "A text-classification project that prepares and evaluates a machine-learning workflow for identifying toxic comments in user-generated text.",
    details: "Developed as a hands-on project during DigiSkills AI Using Python training. The workflow uses Python, Pandas and TensorFlow/Keras with a labelled dataset containing Comment_Text and Toxicity_Label fields. Work includes data inspection, text cleaning and preprocessing, label preparation, tokenization, sequence padding, model training and evaluation. Model performance was reviewed using training and validation accuracy/loss results and a confusion matrix, with attention to classification errors. This entry describes coursework implementation and does not claim a production moderation system or an unverified accuracy score."
  },

  // =========================================================
  // 7. MOBILE APPLICATIONS
  // =========================================================
  {
    id: 11,
    title: "Real-Time Student Task Tracker",
    category: "Mobile App, Education Technology",
    client: "Semester Project",
    date: "2025",
    url: "",
    images: ["assets/img/portfolio/Real-Time Student Task Tracker.webp"],
    description: "An academic mobile application project exploring task assignment and progress management for teachers and students.",
    details: "The project uses Flutter and Dart for mobile application workflows, with Node.js and Express.js backend work and Supabase included in the documented implementation. The planned teacher workflow covers creating and assigning tasks, while students can review assigned work and update completion progress. Other documented features include progress tracking, leaderboards and reporting. The project is presented as an academic application prototype; a public source repository and production deployment have not been confirmed."
  },

  {
    id: 9,
    title: "Split Smart — Group Expense Splitting App",
    category: "Mobile App, FinTech Utility",
    client: "Personal Project",
    date: "2025",
    url: "",
    images: ["assets/img/portfolio/split smart.webp"],
    description: "A Flutter mobile application concept for organizing shared group expenses and tracking who owes whom.",
    details: "Built with Flutter and Dart, with Supabase included in the earlier project documentation. Split Smart focuses on shared-expense management for friends and groups. Its documented functionality includes creating groups, managing members, recording shared expenses, tracking balances between participants and preparing expense summaries or reports. No public source repository is currently linked."
  },

  {
    id: 10,
    title: "Multiplication Mastery — Interactive Learning App",
    category: "Mobile App, Education Technology",
    client: "Personal Project",
    date: "2025",
    url: "",
    images: ["assets/img/portfolio/table app.webp"],
    description: "An educational Flutter application that helps learners practice multiplication tables through study, training, and test modes.",
    details: "Developed using Flutter and Dart. The application organizes multiplication practice into learning and flashcard-style study, focused training sessions, and difficulty-based test mode. The documented learning range covers multiplication tables up to 20×20. This project demonstrates mobile UI development and the design of interactive learning workflows. No public source repository is currently linked."
  },

  // =========================================================
  // 8. MACHINE LEARNING & RECOMMENDATION SYSTEMS
  // =========================================================
  {
    id: 3,
    title: "Music Recommendation System",
    category: "Machine Learning, NLP, Recommendation Systems",
    client: "Academic Project",
    date: "2024",
    url: "https://github.com/FawadSaqlain/CodeAlpha_Music-Recommendations-Model",
    images: ["assets/img/portfolio/music-recommendation.webp"],
    description: "A lyric-based music recommendation prototype that identifies songs with similar textual content.",
    details: "Developed using Python, Pandas, NLTK and Scikit-learn. The workflow processes a song dataset containing lyrics, applies text preprocessing and TF-IDF vectorization, and uses cosine similarity to compare songs and rank similar lyric-based recommendations. The project demonstrates a content-based recommendation approach rather than a commercial streaming or user-behaviour recommendation platform."
  },

  {
    id: 2,
    title: "Image Classification with MobileNetV2",
    category: "Machine Learning, Computer Vision",
    client: "Academic Project",
    date: "2024",
    url: "https://github.com/FawadSaqlain/CodeAlpha_Image-Classification-",
    images: ["assets/img/portfolio/image-recognition.webp"],
    description: "An image-classification demonstration using TensorFlow's pre-trained MobileNetV2 model and ImageNet class labels.",
    details: "Implemented a computer-vision learning exercise using Python and TensorFlow. The project loads MobileNetV2 with pre-trained ImageNet weights, preprocesses input images to the required 224×224 dimensions, and produces ranked class predictions. It demonstrates transfer learning through the use of a pre-trained model; it is not presented as a newly trained custom image-classification model."
  },

  {
    id: 13,
    title: "Supervised Machine Learning Practice",
    category: "Machine Learning, Data Science",
    client: "Academic Project",
    date: "2024",
    url: "https://github.com/FawadSaqlain/Supervised-ML-algorithms",
    images: ["assets/img/portfolio/Supervised Machine Learning Practice.webp"],
    description: "A collection of supervised-learning exercises applying classic classification algorithms to the Titanic dataset.",
    details: "Developed using Python and Scikit-learn. The repository covers practical exercises involving Decision Trees, Random Forest, Support Vector Machines and Naive Bayes on the Titanic dataset. The work demonstrates data preparation, model fitting and experimentation with supervised-learning workflows. No unverified model accuracy or performance claims are made."
  },

  // =========================================================
  // 9. WEB / NETWORKING UTILITIES
  // =========================================================
  {
    id: 14,
    title: "Django Port Scanner",
    category: "Web App, Networking",
    client: "Learning Project",
    date: "2024",
    url: "https://github.com/FawadSaqlain/django-port-scanner",
    images: ["assets/img/portfolio/Django Port Scanner.webp"],
    description: "A basic Django-based networking utility for authorized local network troubleshooting and port inspection.",
    details: "Developed using Python and Django. The application provides a web interface for IP and port-related scanning workflows and local process information. It is an educational networking utility intended only for systems and networks where the operator has permission to perform testing. It is not presented as a professional penetration-testing platform."
  },

  // =========================================================
  // 10. DATA ANALYSIS & VISUALIZATION
  // =========================================================
  {
    id: 4,
    title: "Amazon Sales Dataset Analysis & Visualization",
    category: "Data Analysis, Data Visualization",
    client: "Academic Project",
    date: "2023–2024",
    url: "",
    images: ["assets/img/portfolio/amazon-dataset-visualization.webp"],
    description: "An exploratory data analysis project examining sales, profit, quantity, geographic distribution, and shipping patterns in an Amazon dataset.",
    details: "Developed using Python, Pandas, NumPy and Matplotlib in Jupyter Notebook / Google Colab. The analysis involves cleaning and exploring sales records, calculating summaries, and visualizing sales and profit patterns, quantities, geographic trends and shipment-related information. The notebook's public access could not be confirmed, so no external code link is provided."
  },

  {
    id: 5,
    title: "IMDb Dataset Analysis & Visualization",
    category: "Data Analysis, Data Visualization",
    client: "Academic Project",
    date: "2023–2024",
    url: "",
    images: ["assets/img/portfolio/imdb-dataset-visualization.webp"],
    description: "An exploratory analysis of movie data covering ratings, genres, budgets, revenue, runtime, and director-related trends.",
    details: "Developed using Python, Pandas, NumPy and Matplotlib in Jupyter Notebook / Google Colab. The work explores movie dataset attributes through statistical summaries and visualizations, including average ratings by genre, budget versus revenue relationships, runtime distributions and director-related patterns. The notebook's public access could not be confirmed, so no external code link is provided."
  },

  // =========================================================
  // 11. FRONTEND DEVELOPMENT
  // =========================================================
  {
    id: 15,
    title: "Photography Website",
    category: "Web App, Frontend Development",
    client: "Personal Project",
    date: "2024",
    url: "https://github.com/FawadSaqlain/photography-website",
    images: ["assets/img/portfolio/Photography Website.webp"],
    description: "A responsive photography portfolio website featuring an image gallery, modal previews, and a client-side image interface.",
    details: "Developed using HTML, CSS and JavaScript. The website presents photography content in a responsive image grid and provides lightbox-style modal viewing for individual images. It also includes a client-side Add Image interface to demonstrate interactive frontend functionality. This is a frontend project and does not claim a persistent backend image-storage service."
  }
];

// window.serviceData: summary of services/skills areas
window.serviceData = [
  {
    id: 1,
    name: "Full-Stack Web Application Development",
    icon: "bi-window-stack",
    image: "assets/img/services/Full-stack web application development.webp",
    short: "Experienced in building responsive web apps with front-end frameworks and back-end services.",
    details: "Academic and personal projects include complete web solutions using React, Node.js, Express.js, Django and Laravel, with integrated databases.",
    features: [
      "Responsive front-end design (HTML/CSS, React, Vite)",
      "Back-end logic and REST APIs (Express.js, Django)",
      "Database integration (MongoDB, PostgreSQL, MySQL)"
    ],
    more: "Demonstrated via academic projects; not implying commercial engagements."
  },
  {
    id: 2,
    name: "Cross-Platform Mobile Application Development",
    icon: "bi-phone",
    image: "assets/img/services/Cross-platform mobile application development.webp",
    short: "Developed cross-platform mobile apps using Flutter (Android-focused).",
    details: "Project experience includes Flutter apps with navigational flows and API/Supabase integration. (Example: 'Let's Go' ride-sharing app with Django backend.)",
    features: [
      "UI screens and navigation using Flutter",
      "State management and user workflows",
      "Integration with REST APIs and Supabase"
    ],
    more: "Based on academic and personal project work (not commercial production)."
  },
  {
    id: 3,
    name: "AI, Machine Learning & Data Projects",
    icon: "bi-graph-up-arrow",
    image: "assets/img/services/AI, machine learning, and data projects.webp",
    short: "Practical projects in Python-based data processing, ML and visualization.",
    details: "Includes TF-IDF text analysis, pre-trained image classification, supervised ML practices, and data visualization coursework.",
    features: [
      "Python data analysis with Pandas",
      "Prototype ML models (e.g. TF-IDF, cosine-similarity recommendations)",
      "Data visualization (charts, graphs)"
    ],
    more: "Project and coursework based; not production-grade AI systems."
  },
  {
    id: 4,
    name: "Cybersecurity & Digital Investigation Tools",
    icon: "bi-shield-lock",
    image: "assets/img/services/Cybersecurity and digital investigation tools.webp",
    short: "Built security-log analysis and incident documentation tools in Python/Django.",
    details: "IRIS hackathon project demonstrates creating workflows for log parsing, evidence hashing, and report generation.",
    features: [
      "Rule-based log file analysis (CSV/JSON/TXT)",
      "SHA-256 hashing for evidence integrity",
      "Incident timeline tracking and PDF reporting"
    ],
    more: "Describes educational hackathon work; not a claim of professional cybersecurity service."
  }
];
