// All site copy lives here. Every detail comes from the resume and transcript.

export const profile = {
  name: 'Sathvik Valluri',
  headline:
    'Computer Engineering student at Purdue University, interested in software engineering, AI/ML, and data.',
  github: 'https://github.com/sathvikvalluri',
  linkedin: 'https://www.linkedin.com/in/sathvikvalluri',
  resumePdf: '/Resume-Sathvik-Valluri.pdf',
  photo: '/headshot.jpg',
};

export const intro = [
  "I'm a Computer Engineering student at Purdue University, concentrating in Software Engineering and AI/ML, with a minor in Mathematics and certificates in Applications in Data Science and Entrepreneurship. I'm on track to graduate in May 2027.",
  'This past summer I was a Data Engineer Intern at TD Bank, where I built an AI analytics platform that lets senior managers ask questions about workforce data in plain English. Before that, I spent a year as a Software Engineer Intern at Wabash National, working on an AI chatbot for customer support.',
  "At Purdue, I'm a Lead Teaching Assistant helping students with data science in Python, and a backend and algorithm engineer with SEARCH, the Space & Earth Analogs Research Chapter, where I work on path planning and resource prediction for NASA's DUST lunar environment. I also spent a year as a research assistant contributing to the open-source matplot2tikz library.",
];

export const projects = [
  {
    title: 'SyncTrip',
    date: 'Fall 2026 – Present',
    stack: 'Swift · SwiftUI · AWS Lambda · API Gateway · DynamoDB',
    paragraphs: [
      'My senior design project, built with a team of four. SyncTrip is an iOS app for planning group trips, with a shared itinerary, role-based editing, and voting on proposed changes. The backend for trips and activities runs on Python AWS Lambda, API Gateway, and DynamoDB.',
    ],
  },
  {
    title: 'ReleaseGate',
    date: 'Fall 2026',
    stack: 'Python · FastAPI · SQLite · Docker',
    paragraphs: [
      'A REST API that takes in CycloneDX software bills of materials, finds which releases are affected by a given CVE, and keeps track of EU Cyber Resilience Act reporting deadlines.',
      "I wrote over 190 unit, contract, and acceptance tests with pytest, kept the code under strict mypy typing and ruff linting, and built a test-runner service that checks any team's API against a shared OpenAPI contract. It's containerized with Docker.",
    ],
  },
  {
    title: 'RoomSense',
    date: 'Fall 2026',
    stack: 'Python · scikit-learn · Streamlit',
    paragraphs: [
      'A random-forest model that predicts whether a room is occupied from CO₂, light, temperature, and humidity readings, compared against a rule-based baseline. To avoid test leakage, I used forward-in-time validation across nine models and locked the settings with checksums.',
    ],
  },
  {
    title: 'Maze-On-Chip',
    date: 'November 2025',
    stack: 'Embedded systems',
    paragraphs: [
      'A maze game on a 2.2" LCD with analog joystick input, a PWM-driven buzzer, and SPI-based SD card storage. Mazes are generated with a recursive backtracking algorithm, so every maze is a perfect maze and the size can be configured. The game checks each move, tracks scores, and gives visual and audio feedback.',
    ],
  },
];

export const experience = [
  {
    title: 'Data Engineer Intern, TD Bank',
    date: 'May – Aug 2026',
    place: 'Mount Laurel, NJ',
    bullets: [
      'Built an AI analytics platform that lets senior managers query workforce data on 400+ employees in plain English.',
      'Architected LLM-to-SQL orchestration with governance guardrails for secure analytics.',
      'Engineered the full stack as primary developer (Python, Flask, SQL, OpenAI, REST).',
      'Grew the project by leading standups, onboarding developers, and scoping new AI use cases.',
      'Won the TD Innovation Challenge among 100 participants, pitching an agentic AI solution to improve customer experience.',
    ],
  },
  {
    title: 'Lead Teaching Assistant, Purdue ECE',
    date: 'Aug 2025 – Present',
    place: 'West Lafayette, IN',
    bullets: [
      'Mentor students in Python data science during office hours.',
      'Support the professor and graduate TAs with grading and exams.',
    ],
  },
  {
    title: 'Research Assistant, Purdue ECE',
    date: 'Aug 2025 – May 2026',
    place: 'West Lafayette, IN',
    bullets: [
      'Merged pull requests into the open-source matplot2tikz library, resolving issues with complex matplotlib plots.',
      'Optimized core conversion code paths, improving the accuracy and reliability of LaTeX figure output.',
    ],
  },
  {
    title: 'Backend & Algorithm Engineer, SEARCH',
    subtitle: 'Space & Earth Analogs Research Chapter of Purdue',
    date: 'Aug 2024 – Present',
    place: 'West Lafayette, IN',
    bullets: [
      "Engineered multi-objective A* path planning for NASA's DUST lunar environment.",
      'Predicted oxygen and fuel use with an LSTM model, plus backup mathematical models for safety.',
      'Integrated retrieval-augmented generation with a local LLM to give astronauts offline, mission-specific guidance.',
    ],
  },
  {
    title: 'Software Engineer Intern, Wabash National',
    date: 'Aug 2024 – May 2025',
    place: 'West Lafayette, IN',
    bullets: [
      'Developed a customer-support AI chatbot with Flask, PostgreSQL, and the GPT API on Azure.',
      'Built Azure Cosmos DB retrieval pipelines that ground GPT responses in company data.',
      'Wrote automated tests for API endpoints and data storage.',
    ],
  },
  {
    title: 'Purdue University, College of Engineering',
    date: 'Aug 2023 – May 2027',
    place: 'West Lafayette, IN',
    paragraphs: [
      'B.S. Computer Engineering, concentration in Software Engineering and AI/ML. Minor in Mathematics. Certificates in Applications in Data Science and Entrepreneurship.',
      "GPA 3.89 / 4.0 · Dean's List and Semester Honors every semester · Presidential Scholarship",
    ],
  },
];

export const resume = [
  {
    title: 'Skills',
    rows: [
      { label: 'Languages', text: 'Python, Java, C++, C, SQL, Swift, R, JavaScript, HTML/CSS, SystemVerilog' },
      { label: 'Frameworks & tools', text: 'Flask, FastAPI, React, SwiftUI, pandas, scikit-learn, pytest, Git, Docker, Linux, Azure DevOps' },
      { label: 'Cloud & AI', text: 'AWS (Lambda, API Gateway, DynamoDB), Azure (Cosmos DB), PostgreSQL, OpenAI API, RAG, LLM agents, LSTM' },
      { label: 'Hardware', text: 'FPGA, Arduino, MATLAB, LTspice' },
    ],
  },
  {
    title: 'Coursework',
    rows: [
      {
        text: 'Artificial Intelligence (graduate) · Machine Learning (graduate, in progress) · Software Engineering · Object-Oriented Programming in C++ & Java · Data Structures · Computer Security · Advanced C Programming · Python for Data Science · Probabilistic Methods · Linear Algebra · Microprocessor Systems & Interfacing · Digital System Design · Signals and Systems · Discrete Math',
      },
    ],
  },
  {
    title: 'Honors & Certifications',
    rows: [
      { text: "TD Innovation Challenge winner (among 100 participants) · Presidential Scholarship · Dean's List and Semester Honors, every semester" },
      { text: 'Google Data Analytics · Google Cybersecurity · Finite Element Analysis (Purdue) · CAD/3D Printing (Purdue)' },
    ],
  },
];

export const navLinks = [
  { href: '#intro', label: 'Intro' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];
