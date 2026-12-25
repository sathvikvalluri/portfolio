// All site copy lives here. Every detail comes from the resume and transcript.

export const profile = {
  name: 'Sathvik Valluri',
  bio: "Hi! I'm a Computer Engineering student at Purdue University, concentrating in software engineering and AI/ML. Through internships, research, and teaching, I've worked on backend systems, data, and AI tools.",
  location: 'West Lafayette, Indiana',
  graduation: 'Graduating May 2027',
  github: 'https://github.com/sathvikvalluri',
  linkedin: 'https://www.linkedin.com/in/sathvikvalluri',
  resumePdf: '/Resume-Sathvik-Valluri.pdf',
  photo: '/headshot.jpg',
};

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
      'My project for ECE 57000 (Artificial Intelligence). RoomSense learns, room by room, whether someone is present from ordinary light, CO₂, sound, and motion sensors, then simulates what a lighting and ventilation control driven by it would do. It comes as a Streamlit app and a command-line report, and it only uses recorded data.',
      'I locked every setting with data checksums before scoring, then tested it on 11 public rooms it had never seen. Compared with a light-level rule, it wasted less empty-room time in 8 of them and cut the minutes people were left in the dark by 64% across all rooms.',
    ],
    link: {
      href: 'https://www.davidinouye.com/course/ece57000-fall-2026/showcase/#p/sathvik-valluri-roomsense-occupancy-detection',
      label: 'See it in the ECE 57000 project showcase',
    },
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
    title: 'Purdue University',
    subtitle: 'B.S. Computer Engineering · Elmore Family School of Electrical and Computer Engineering, College of Engineering',
    date: 'Aug 2023 – May 2027',
    place: 'West Lafayette, IN',
    paragraphs: [
      'Concentrations in Software Engineering and in Artificial Intelligence and Machine Learning. Minor in Mathematics. Certificate in Applications in Data Science and Certificate in Entrepreneurship and Innovation.',
      "GPA 3.89 / 4.0 · Dean's List and Semester Honors every semester · Presidential Scholarship Awardee",
    ],
  },
];

export const skills = [
  { label: 'Languages', text: 'Python, Java, C++, C, SQL, Swift, R, JavaScript, HTML/CSS, SystemVerilog' },
  { label: 'Frameworks & tools', text: 'Flask, FastAPI, React, SwiftUI, pandas, scikit-learn, pytest, Git, Docker, Linux, Azure DevOps' },
  { label: 'Cloud & AI', text: 'AWS (Lambda, API Gateway, DynamoDB), Azure (Cosmos DB), PostgreSQL, OpenAI API, RAG, LLM agents, LSTM' },
  { label: 'Hardware', text: 'FPGA, Arduino, MATLAB, LTspice' },
];

export const education = {
  school: 'Purdue University',
  degree: 'B.S. Computer Engineering',
  dates: 'Aug 2023 – May 2027',
  gpa: 'GPA 3.89 / 4.0',
  details: [
    { label: 'Concentrations', items: ['Software Engineering', 'Artificial Intelligence and Machine Learning'] },
    { label: 'Minor', items: ['Mathematics'] },
    { label: 'Certificates', items: ['Applications in Data Science', 'Entrepreneurship and Innovation'] },
    { label: 'Honors', items: ["Dean's List & Semester Honors, every semester", 'Presidential Scholarship Awardee'] },
  ],
};

export const resume = [
  {
    title: 'Coursework',
    columns: true,
    rows: [
      { label: 'ECE 50024', text: 'Machine Learning (graduate-level, in progress)' },
      { label: 'ECE 57000', text: 'Artificial Intelligence (graduate-level)' },
      { label: 'ECE 49595', text: 'Senior Design: Software I & II' },
      { label: 'ECE 30861', text: 'Software Engineering' },
      { label: 'ECE 30864', text: 'Software Engineering Tools' },
      { label: 'ECE 30862', text: 'Object-Oriented Programming in C++ and Java' },
      { label: 'ECE 36800', text: 'Data Structures' },
      { label: 'ECE 40400', text: 'Introduction to Computer Security' },
      { label: 'ECE 26400', text: 'Advanced C Programming' },
      { label: 'CS 15900', text: 'C Programming' },
      { label: 'ECE 20875', text: 'Python for Data Science' },
      { label: 'ECE 30200', text: 'Probabilistic Methods in Electrical and Computer Engineering' },
      { label: 'ECE 36900', text: 'Discrete Mathematics for Computer Engineering' },
      { label: 'MA 26500', text: 'Linear Algebra' },
      { label: 'ECE 36200', text: 'Microprocessor Systems and Interfacing' },
      { label: 'ECE 27000', text: 'Introduction to Digital System Design' },
      { label: 'ECE 30100', text: 'Signals and Systems' },
      { label: 'ENTR 20000', text: 'Introduction to Entrepreneurship and Innovation' },
      { label: 'ENTR 31000', text: 'Marketing and Management for New Ventures' },
    ],
  },
  {
    title: 'Honors & Certifications',
    rows: [
      { text: "TD Innovation Challenge winner (among 100 participants) · Presidential Scholarship Awardee · Dean's List and Semester Honors, every semester" },
      { text: 'Google Data Analytics · Google Cybersecurity · Finite Element Analysis (Purdue) · CAD/3D Printing (Purdue)' },
    ],
  },
];

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/resume', label: 'Resume' },
];
