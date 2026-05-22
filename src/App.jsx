export default function Portfolio() {
  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js',
    'MongoDB', 'MySQL', 'Java', 'Python', 'Git', 'GitHub', 'REST APIs'
  ];

  const projects = [
    {
      title: 'Team Task Manager',
      desc: 'Collaborative task management platform with Kanban board, JWT authentication, RBAC, dashboard analytics, and REST APIs.',
      tech: 'React.js, Node.js, Express.js, MongoDB',
      link: 'https://team-task-manager-production-9a06.up.railway.app/'
    },
    {
      title: 'Secure Vault',
      desc: 'Secure password manager with JWT authentication, bcrypt hashing, CRUD operations, password generator, and search functionality.',
      tech: 'React.js, Node.js, MongoDB',
      link: 'https://secure-vault-frontend-one.vercel.app/'
    },
    {
      title: 'Web Store Rating System',
      desc: 'Store rating platform with RBAC, SQL joins, protected APIs, dashboards, and rating analytics.',
      tech: 'Node.js, Express.js, MySQL',
      link: 'https://github.com/LalitPawar2004/Store-Rating_App.git'
    },
    {
      title: 'React Firebase Auth System',
      desc: 'Complete authentication system with Email Login, Google OAuth, Password Reset, Email Verification, Protected Routes, and secure authentication workflows.',
      tech: 'React.js, Firebase, JavaScript',
      link: 'https://modern-firebase-auth-system.netlify.app/'
    },
    {
      title: 'EngQuiz Pro – Quiz Platform',
      desc: 'Responsive engineering quiz platform with timed quizzes, scoring system, answer review, and localStorage-based quiz history tracking.',
      tech: 'HTML, CSS, JavaScript',
      link: 'https://modern-engineering-quiz.netlify.app/'
    },
    {
      title: 'Modern To-Do List App',
      desc: 'Responsive productivity app with task management, priorities, due dates, dark/light mode, and localStorage support.',
      tech: 'HTML, CSS, JavaScript',
      link: 'https://lalitpawar2004.github.io/ToDo_List/'
    },
    {
      title: 'Travel Explorer – Tours & Travels Website',
      desc: 'Multi-page travel booking website with hero slider, enquiry forms, travel categories, blogs, and responsive UI.',
      tech: 'HTML, CSS, JavaScript, Bootstrap, jQuery',
      link: 'https://lalitpawar2004.github.io/Tours-and-Travels/'
    },
    {
      title: 'Real Estate Landing Page',
      desc: 'Responsive property landing page with Google Maps integration, image carousel, accordion sections, and custom animations.',
      tech: 'HTML, CSS, Bootstrap, JavaScript',
      link: 'https://lalitpawar2004.github.io/Real-Estate-UI-1/'
    },
    {
      title: 'Finance Dashboard',
      desc: 'Modern responsive finance dashboard with interactive charts, transaction management, role-based access control, analytics, CSV export, and financial insights.',
      tech: 'React.js, Tailwind CSS, Recharts, Context API',
      link: 'https://project-atia4.vercel.app/'
    }
  ];

  const experiences = [
    {
      role: 'Web Developer Intern',
      company: 'XpertStim IT Services Pvt. Ltd.',
      duration: 'May 2025 - Jun 2025',
      points: [
        'Developed Tours & Travels Web Application using HTML, CSS, JavaScript, PHP, and MySQL.',
        'Implemented authentication modules and backend database connectivity.',
        'Optimized responsive UI and improved application performance.'
      ]
    },
    {
      role: 'IT Intern',
      company: 'SiteSoch',
      duration: 'Jun 2024 - Aug 2024',
      points: [
        'Built responsive Real Estate Landing Page using Bootstrap and JavaScript.',
        'Integrated property listings using JSON and dynamic rendering.',
        'Worked on debugging, UI enhancements, and performance optimization.'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">Lalit Pawar</h1>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#experience" className="hover:text-cyan-400 transition">Experience</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-400 text-lg mb-4">Full Stack Developer</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Building Modern & Secure Web Applications
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              I’m Lalit Pawar, a Computer Engineering student passionate about Full Stack Development, backend systems, REST APIs, and scalable web applications.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-2xl transition"
              >
                View Projects
              </a>

              <a
                href="https://github.com/LalitPawar2004"
                target="_blank"
                className="border border-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-2xl transition"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl font-bold text-cyan-400">
                LP
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-cyan-400">About Me</h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-slate-800 p-8 rounded-3xl shadow-xl">
              <p className="text-slate-300 leading-relaxed text-lg">
                I am a final-year Computer Engineering student from SSBT College, Jalgaon. I specialize in MERN Stack development and enjoy building responsive, scalable, and secure applications.
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl shadow-xl">
              <p className="text-slate-300 leading-relaxed text-lg">
                My interests include backend development, database optimization, authentication systems, API development, and modern frontend UI design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-cyan-400">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-slate-800 hover:bg-cyan-500 hover:text-black transition duration-300 p-5 rounded-2xl text-center font-semibold shadow-lg"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-slate-300 mb-4 leading-relaxed">{project.desc}</p>
                <p className="text-cyan-400 text-sm mb-6">{project.tech}</p>

                <a
                  href={project.link}
                  target="_blank"
                  className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-5 py-3 rounded-xl transition"
                >
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">Experience</h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-slate-800 p-8 rounded-3xl shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-cyan-400">{exp.company}</p>
                  </div>
                  <p className="text-slate-400 mt-2 md:mt-0">{exp.duration}</p>
                </div>

                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">Contact Me</h2>

          <p className="text-slate-300 text-lg mb-10">
            Interested in working together or discussing opportunities? Feel free to connect.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-slate-300 break-all">lalitpawar2004@gmail.com</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-slate-300">+91 8624988828</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-slate-300">Jalgaon, Maharashtra</p>
            </div>
          </div>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <a
              href="https://github.com/LalitPawar2004"
              target="_blank"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/lalitpawar2004/"
              target="_blank"
              className="border border-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-2xl font-semibold transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-800 text-slate-400 text-sm">
        © 2026 Lalit Pawar. All Rights Reserved.
      </footer>
    </div>
  );
}
