// All site copy lives here. Every detail comes from the resume and transcript.

export const profile = {
  name: 'Sathvik Valluri',
  bio: "Hi! I'm a Computer Engineering student at Purdue University, concentrating in software engineering and AI/ML. Through internships, research, and teaching, I've worked on backend systems, data, and AI tools.",
  location: 'West Lafayette, Indiana',
  graduation: 'Graduating May 2027',
  github: 'https://github.com/sathvikvalluri',
  linkedin: 'https://www.linkedin.com/in/sathvikvalluri',
  resumePdf: '/Resume-Sathvik-Valluri.pdf',
  // Kept in pieces so the address never appears as plain text in the page or its code;
  // the Email links put it together only when clicked.
  emailParts: ['sathvik.valluri', 'gmail', 'com'],
  photo: '/headshot.jpg',
};

/** Opens the visitor's mail app addressed to me. */
export function openEmail(event) {
  event?.preventDefault();
  const [user, host, tld] = profile.emailParts;
  window.location.href = `mailto:${user}@${host}.${tld}`;
}

export const projects = [
  {
    title: 'SyncTrip',
    date: 'Fall 2026 – Present',
    stack: 'Swift · SwiftUI · AWS Lambda · API Gateway · DynamoDB · Kotlin · Jetpack Compose',
    paragraphs: [
      'My senior design project, built with a team of four. SyncTrip is an iOS app for planning group trips, with a shared itinerary, role-based editing, and voting on proposed changes. The backend for trips and activities runs on Python AWS Lambda, API Gateway, and DynamoDB.',
      'My team chose to build only the iOS app, so on my own I am building an Android version in Kotlin with Jetpack Compose. It talks to the same backend as the iOS app.',
    ],
    links: [
      { href: 'https://github.com/wood297/SyncTrip', label: 'iOS app (team repo)', github: true },
      { href: 'https://github.com/sathvikvalluri/SyncTrip-Android', label: 'Android app (my repo)', github: true },
    ],
  },
  {
    title: 'ReleaseGate',
    date: 'Fall 2026',
    stack: 'Python · FastAPI · SQLite · Docker · GitHub Actions · GCP',
    links: [{ href: 'https://github.com/sanjayriram44/ReleaseGate', label: 'Code on GitHub', github: true }],
    paragraphs: [
      'A team project with four teammates: a FastAPI service that takes in CycloneDX software bills of materials, finds which releases are affected by a given CVE, and tracks EU Cyber Resilience Act reporting deadlines, all against an OpenAPI contract shared with a partner team.',
      "I worked on the cross-team tester, which runs the shared acceptance checks over HTTP against any team's system. In the final runs, ours passed 114 of 114 checks against the partner team's system, and theirs passed 394 of 395 against ours. I also added per-session line coverage using Python 3.12's sys.monitoring, and helped automate releases with post-deploy checks, tag-based rollback, nightly backups, and CI that publishes commit-tagged Docker images for a 546-test suite.",
    ],
  },
  {
    title: 'RoomSense',
    date: 'Fall 2026',
    stack: 'Python · scikit-learn · pandas · Streamlit',
    paragraphs: [
      'My project for ECE 57000 (Artificial Intelligence). RoomSense learns, room by room, whether someone is present from ordinary light, CO₂, sound, and motion sensors, then simulates what a lighting and ventilation control driven by it would do. It comes as a Streamlit app and a command-line report, and it only uses recorded data.',
      'I locked every setting with data checksums before scoring, then tested it on 11 public rooms it had never seen, in five buildings across four countries. Compared with a light-level rule, it cut simulated empty-room on-time by 76% and the minutes people were left in the dark by 64%.',
    ],
    links: [
      {
        href: 'https://www.davidinouye.com/course/ece57000-fall-2026/showcase/#p/sathvik-valluri-roomsense-occupancy-detection',
        label: 'ECE 57000 project showcase',
      },
      { href: 'https://github.com/sathvikvalluri/roomsense', label: 'Code on GitHub', github: true },
    ],
  },
  {
    title: 'Maze-On-Chip',
    date: 'November 2025',
    stack: 'C · RP2350 · SPI · PWM · ADC',
    paragraphs: [
      'A handheld-style maze game for ECE 36200 (Microprocessor Systems and Interfacing), built with a team of four on a microcontroller and a 2.2" TFT screen. You steer through a randomly generated maze with a joystick, and your score is the number of moves it takes to reach the exit.',
      'The screen is driven over SPI, the joystick is read through the ADC, and a PWM-driven buzzer beeps when you hit a wall and plays a tone when you win. Mazes are generated with recursive backtracking, so every maze is solvable and the size can be changed. High scores and preset mazes are saved to an SD card over SPI.',
    ],
    poster: { src: '/maze-on-chip-poster.webp', alt: 'Maze-on-Chip project poster for ECE 362, Team 78' },
    links: [{ href: 'https://github.com/sathvikvalluri/Maze-On-Chip', label: 'Code on GitHub', github: true }],
  },
  {
    title: 'Audio Equalizer',
    date: 'November 2024',
    stack: 'Analog circuits · Op-amps · Passive filters',
    paragraphs: [
      "Built for ECE 20007 (Electrical Engineering Fundamentals I Lab). The equalizer splits an audio signal into separate frequency bands, lets you adjust each band's volume, and merges them back into one output. A master volume control changes the overall level while keeping the bands in balance.",
      "I used passive filters and op-amps, aiming for good signal strength and power efficiency while meeting the lab's performance requirements.",
    ],
  },
];

export const experience = [
  {
    title: 'Data Engineer Intern, TD Bank',
    logo: { src: '/logos/td.svg', full: true },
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
    title: 'Lead Undergraduate Teaching Assistant, Purdue ECE',
    logo: { src: '/purdue-p.svg', dark: true },
    subtitle: 'ECE 20875',
    date: 'Aug 2025 – Present',
    place: 'West Lafayette, IN',
    bullets: [
      'Mentor students in Python data science during office hours.',
      'Support the professor and graduate TAs with grading and exams.',
    ],
  },
  {
    title: 'Research Assistant, Purdue ECE',
    logo: { src: '/purdue-p.svg', dark: true },
    date: 'Aug 2025 – May 2026',
    place: 'West Lafayette, IN',
    bullets: [
      'Merged pull requests into the open-source matplot2tikz library, resolving issues with complex matplotlib plots.',
      'Optimized core conversion code paths, improving the accuracy and reliability of LaTeX figure output.',
      "Worked with Professor Makin's research team on an open-source library for publication-ready figures in LaTeX.",
    ],
  },
  {
    title: 'Backend & Algorithm Engineer, SEARCH',
    logo: { letters: 'S' },
    subtitle: 'Space & Earth Analogs Research Chapter of Purdue',
    date: 'Aug 2024 – Present',
    place: 'West Lafayette, IN',
    bullets: [
      "Engineered multi-objective A* path planning for NASA's DUST lunar environment.",
      'Predicted oxygen and fuel use with an LSTM model, plus backup mathematical models for safety.',
      'Integrated retrieval-augmented generation with a local LLM to give astronauts offline, mission-specific guidance.',
    ],
    earlier: {
      title: 'Researcher',
      date: 'Aug 2023 – Aug 2024',
      text: 'Helped write design specifications for a closed-loop habitat for astronaut training, and researched lunar communication and internet connectivity for the RASC-AL competition, including a proposed lunar navigation model of four GNSS satellites in elliptical frozen orbits.',
    },
  },
  {
    title: 'Software Engineer Intern, Wabash National',
    logo: { src: '/logos/wabash-w.png' },
    date: 'Aug 2024 – May 2025',
    place: 'West Lafayette, IN',
    bullets: [
      'Developed a customer-support AI chatbot with Flask, PostgreSQL, and the GPT API on Azure.',
      'Built Azure Cosmos DB retrieval pipelines that ground GPT responses in company data.',
      'Wrote automated tests for API endpoints and data storage.',
      'Coordinated Agile sprints and presented weekly updates to stakeholders.',
    ],
  },
];

export const involvement = [
  {
    title: 'Chair of Website Development',
    logo: { src: '/purdue-p.svg', dark: true },
    subtitle: 'Purdue ECE Student Society',
    date: 'Jan 2025 – Present',
    bullets: [
      "Keep the society's website up to date with upcoming events, news, and announcements.",
      'Build and deploy new site features in HTML.',
      'Extended the site to the Indianapolis campus, so members at both locations can find campus-specific content.',
    ],
  },
  {
    title: 'Business Analyst',
    logo: { letters: 'CYC' },
    subtitle: 'Consult Your Community, Purdue Chapter',
    date: 'Jan – May 2025',
    bullets: [
      'Built a Wix website for the Monon Neighborhood Coalition to bring community resources and events into one place.',
      'Created marketing materials and branding inspired by the historic Monon Railroad.',
      'Developed outreach strategies to engage residents and promote local businesses.',
    ],
  },
  {
    title: 'Undergraduate Teaching Assistant, ENGR 131',
    logo: { src: '/purdue-p.svg', dark: true },
    subtitle: 'Purdue College of Engineering',
    date: 'Aug – Dec 2024',
    place: 'West Lafayette, IN',
    bullets: [
      'Helped students with Python programming and Excel functions.',
      'Graded projects, assignments, and exams, and proctored exams.',
      'Mentored students on choosing a field of study within engineering.',
    ],
  },
  {
    title: 'Boiler Gold Rush Team Leader',
    logo: { src: '/purdue-p.svg', dark: true },
    subtitle: 'Purdue University',
    date: 'Mar – Aug 2024',
    place: 'West Lafayette, IN',
    bullets: [
      'Led a group of 16 new students through orientation, introducing them to campus facilities, traditions, and resources.',
      'Helped coordinate student move-ins and the orientation check-in process.',
    ],
  },
];

export const skills = [
  { label: 'Languages', text: 'Python, Java, C++, C, Kotlin, Swift, SQL, JavaScript, R, HTML/CSS, SystemVerilog' },
  { label: 'Frameworks & tools', text: 'FastAPI, Flask, React, SwiftUI, Jetpack Compose, pandas, scikit-learn, pytest, mypy, ruff, Git, GitHub Actions, Docker, Linux, Azure DevOps' },
  { label: 'Cloud & AI', text: 'GCP, AWS, Azure, DynamoDB, Azure Cosmos DB, PostgreSQL, SQLite, OpenAI API, RAG, LLM agents, LSTM' },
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
    { label: 'Honors', items: ["Dean's List & Semester Honors", 'Presidential Scholarship Awardee'] },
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
];

export const honors = [
  { name: 'TD Innovation Challenge winner', issuer: 'TD Bank · among 100 participants' },
  { name: 'Presidential Scholarship Awardee', issuer: 'Purdue University' },
  { name: "Dean's List & Semester Honors", issuer: 'Purdue University · every semester' },
];

export const certifications = [
  { name: 'Google Data Analytics', issuer: 'Google' },
  { name: 'Google Cybersecurity', issuer: 'Google' },
  { name: 'Finite Element Analysis', issuer: 'Purdue University' },
  { name: 'CAD/3D Printing', issuer: 'Purdue University' },
];

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/resume', label: 'Resume' },
];
