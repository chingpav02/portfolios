import profilePhoto from '../assets/profile.jpg'

export const profile = {
  name: 'Chea Chingpav',
  brand: 'Chingpav.dev',
  role: 'IT Student & Aspiring Software Engineer',
  careerGoal: 'Full Stack Web Developer',
  location: 'Phnom Penh, Cambodia',
  university: 'Royal University of Phnom Penh (RUPP)',
  availability: 'Open to internships & practical software development experience',
  photo: profilePhoto,
  // Placeholder contact links — replace with your actual links
  email: 'chea.chingpav@example.com',
  tagline:
    'Information Technology student at RUPP building practical frontend, backend, and database-driven web applications on the path to becoming a Full Stack Web Developer.',
  careerObjective:
    'My objective is to become a skilled Full Stack Web Developer with strong frontend and backend development abilities. I aim to build modern, responsive, user-friendly, and reliable applications while continuously improving my programming knowledge and professional skills.',
  bio: [
    'I am an Information Technology student at the Royal University of Phnom Penh (RUPP), Cambodia. I am passionate about software development, web technologies, and programming, and I build practical projects to strengthen my technical and problem-solving skills.',
    'My main career goal is to become a Full Stack Web Developer and eventually a professional Software Engineer. I am continuously improving across frontend development, backend systems, relational databases, and modern web tooling.',
    'I enjoy learning new technologies, solving programming problems, debugging tricky issues, and turning ideas into working, reliable applications.',
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com/your-username', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/your-profile', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:chea.chingpav@example.com', icon: 'mail' },
  ],
}

export const education = [
  {
    period: 'Currently Studying',
    institution: 'Royal University of Phnom Penh (RUPP)',
    program: 'Bachelor of Science in Information Technology',
    location: 'Phnom Penh, Cambodia',
    details:
      'Focusing on software development fundamentals, object-oriented programming, database design, and modern web application development.',
  },
  {
    period: '2022 — 2024',
    institution: 'High School',
    program: 'High School Diploma',
    location: 'Cambodia',
    details:
      'Built strong analytical and logical foundations that led to pursuing Information Technology at university.',
  },
]

export const experienceNote = {
  title: 'Experience & Current Focus',
  status: 'Seeking First Practical Role / Internship',
  points: [
    'No formal professional work experience yet — focused on building real, verifiable skills.',
    'Actively developing personal projects across Vue.js, React, Java, JDBC, and MySQL.',
    'Dedicated to academic coursework at RUPP, daily programming practice, and learning full-stack architecture.',
    'Eager to contribute to a development team and gain hands-on software engineering experience.',
  ],
}

export const languages = [
  { name: 'Khmer', proficiency: 'Native' },
  { name: 'English', proficiency: 'Basic' },
]

export const softSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Self-Learning',
  'Teamwork',
  'Communication',
  'Adaptability',
  'Debugging',
]

// Status values: 'practiced' | 'learning' | 'learning-practicing'
export const skillGroups = [
  {
    category: 'Programming Languages',
    description: 'Core languages used in coursework and personal projects',
    items: [
      { name: 'Java', status: 'practiced' },
      { name: 'JavaScript', status: 'practiced' },
      { name: 'C', status: 'practiced' },
      { name: 'C#', status: 'practiced' },
      { name: 'SQL', status: 'practiced' },
    ],
  },
  {
    category: 'Frontend Development',
    description: 'Building responsive, clean user interfaces for the web',
    items: [
      { name: 'HTML5', status: 'practiced' },
      { name: 'CSS3', status: 'practiced' },
      { name: 'JavaScript', status: 'practiced' },
      { name: 'Vue.js', status: 'practiced' },
      { name: 'Tailwind CSS', status: 'practiced' },
      { name: 'React', status: 'learning' },
    ],
  },
  {
    category: 'Backend Development',
    description: 'Server-side logic, OOP architecture, and API fundamentals',
    items: [
      { name: 'Java OOP', status: 'practiced' },
      { name: 'JDBC', status: 'practiced' },
      { name: 'Spring Boot', status: 'learning' },
      { name: 'RESTful API Development', status: 'learning-practicing' },
    ],
  },
  {
    category: 'Database',
    description: 'Relational data modeling, queries, and persistence',
    items: [
      { name: 'MySQL', status: 'practiced' },
      { name: 'Database Design', status: 'practiced' },
      { name: 'CRUD Operations', status: 'practiced' },
      { name: 'SQL Queries', status: 'practiced' },
      { name: 'Joins', status: 'practiced' },
    ],
  },
  {
    category: 'Tools & Software',
    description: 'IDEs, version control, API testing, and local environments',
    items: [
      { name: 'Visual Studio Code', status: 'practiced' },
      { name: 'IntelliJ IDEA', status: 'practiced' },
      { name: 'NetBeans', status: 'practiced' },
      { name: 'Git & GitHub', status: 'practiced' },
      { name: 'Postman', status: 'practiced' },
      { name: 'MySQL Workbench', status: 'practiced' },
      { name: 'XAMPP', status: 'practiced' },
      { name: 'Docker', status: 'learning' },
    ],
  },
]

export const projects = [
  {
    id: 'ecommerce-website',
    title: 'E-Commerce Website',
    category: 'Frontend',
    accent: 'from-sky-500/20 via-indigo-500/15 to-slate-900',
    badgeColor: 'text-sky-300 bg-sky-500/10 border-sky-500/25',
    shortDesc:
      'A modern online storefront built with Vue.js, Tailwind CSS, Pinia, and Axios, integrating live product data from the Fake Store API.',
    longDesc:
      'Built an interactive e-commerce web application to practice component-based architecture, client-side routing, global state management with Pinia, and asynchronous API calls with Axios.',
    features: [
      'Product listing with category filtering and real-time product search',
      'Detailed product pages powered by Vue Router navigation',
      'Shopping cart and favorite products managed with Pinia state',
      'Dark mode support styled cleanly with Tailwind CSS',
      'External data fetching through Axios & Fake Store API integration',
    ],
    tech: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'Pinia', 'Axios'],
    liveUrl: 'https://example.com/ecommerce-demo',
    repoUrl: 'https://github.com/your-username/vue-ecommerce',
  },
  {
    id: 'java-mysql-backend',
    title: 'Java + MySQL Backend System',
    category: 'Backend',
    accent: 'from-emerald-500/20 via-teal-500/15 to-slate-900',
    badgeColor: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    shortDesc:
      'A database-backed Java application using JDBC and MySQL featuring user authentication, dashboard views, and structured CRUD workflows.',
    longDesc:
      'Developed a Java and MySQL system focused on object-oriented backend design, reliable JDBC database connectivity, and clean separation of business logic from data access.',
    features: [
      'Full Create, Read, Update, and Delete (CRUD) operations with MySQL',
      'User login and authentication workflow',
      'Structured JDBC database connectivity and SQL queries',
      'Management dashboard for viewing and organizing records',
      'Modular Java OOP backend business logic',
    ],
    tech: ['Java', 'JDBC', 'MySQL'],
    liveUrl: '',
    repoUrl: 'https://github.com/your-username/java-mysql-system',
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'Full Stack Learning',
    accent: 'from-violet-500/20 via-fuchsia-500/15 to-slate-900',
    badgeColor: 'text-violet-300 bg-violet-500/10 border-violet-500/25',
    shortDesc:
      'A responsive personal developer portfolio built with React, Vite, JavaScript, and Tailwind CSS to showcase my skills, projects, and technical posts.',
    longDesc:
      'Designed and built this portfolio while learning React to present my education, honest skill progression, real projects, and study notes in a clean, maintainable codebase.',
    features: [
      'Responsive modern dark layout across desktop, tablet, and mobile',
      'Centralized data architecture for easy content updates',
      'Clear separation between practiced skills and currently learning skills',
      'Interactive project detail modal and filterable Posts / Blog section',
      'Accessible navigation, contact form, and fast Vite production build',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'Tailwind CSS'],
    liveUrl: '#top',
    repoUrl: 'https://github.com/your-username/developer-portfolio',
  },
]

export const posts = [
  {
    id: 'learning-react-from-vue',
    title: 'Moving from Vue.js to React: Key Concepts I Am Practicing',
    category: 'Frontend',
    date: 'Nov 2026',
    readTime: '4 min read',
    excerpt:
      'Notes from building my developer portfolio in React after working with Vue.js, Pinia, and Tailwind CSS.',
    content: [
      'After building my e-commerce project with Vue.js, Pinia, and Vue Router, learning React has been a great way to deepen my understanding of modern frontend engineering.',
      'In React, thinking in terms of pure components, unidirectional props, and explicit state hooks like useState and useEffect makes data flow very clear. Keeping static data in a centralized file also keeps components clean and easy to maintain.',
      'Next, I plan to keep practicing React alongside RESTful APIs so I can connect React frontends to Spring Boot and MySQL backends.',
    ],
  },
  {
    id: 'java-jdbc-to-spring-boot',
    title: 'From Java JDBC to Spring Boot: Stepping Into Backend Development',
    category: 'Backend',
    date: 'Oct 2026',
    readTime: '5 min read',
    excerpt:
      'How building a Java + MySQL CRUD system with JDBC helped me understand database connections before learning Spring Boot.',
    content: [
      'Working directly with Java OOP, JDBC, and MySQL taught me how applications actually connect to a relational database, execute SQL queries and joins, and map rows into Java objects.',
      'Implementing user login, authentication checks, and CRUD operations by hand gave me a stronger appreciation for why frameworks like Spring Boot exist.',
      'As I continue learning Spring Boot and practicing RESTful API design, those JDBC and SQL fundamentals make debugging and database design much clearer.',
    ],
  },
  {
    id: 'mysql-database-design-notes',
    title: 'Practical MySQL & SQL Fundamentals for Web Applications',
    category: 'Database',
    date: 'Sep 2026',
    readTime: '3 min read',
    excerpt:
      'Core habits I practice when designing tables, writing joins, and testing queries in MySQL Workbench.',
    content: [
      'A reliable web application starts with a clear database schema. Taking time to define primary keys, foreign keys, and clean table relationships prevents messy queries later.',
      'When practicing CRUD operations and SQL joins in MySQL Workbench, I verify each query independently before wiring it into application code.',
      'Testing edge cases early — like empty results, duplicate usernames, and invalid inputs — saves hours of debugging.',
    ],
  },
]
