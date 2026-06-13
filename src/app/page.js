import VideoIntro from '@/components/VideoIntro';

export default function Home() {
  return (
    <main>
      <VideoIntro />
      
      {/* Content Container */}
      <div style={{ position: 'relative', zIndex: 10, background: '#030303' }}>
        
        {/* Experience Section */}
      <section className="section-padding" id="experience">
  <h2 className="section-title">Experience</h2>

  <div className="card-list">

    {/* Talent Battle */}
    <div className="glass-card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.5rem',
          flexWrap: 'wrap'
        }}
      >
        <h3>Java & DSA Intern</h3>
        <span className="highlight" style={{ fontSize: '0.85rem' }}>
          July 2025 - Aug 2025
        </span>
      </div>

      <p className="institution">Talent Battle Pvt. Ltd.</p>

      <p className="experience-desc">
        Successfully completed an offline internship focused on Java programming
        and Data Structures & Algorithms.
      </p>

      <div className="experience-tags">
        {['Java', 'DSA', 'OOP', 'Problem Solving'].map(tag => (
          <span
            key={tag}
            className="skill-pill"
            style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

    {/* Freelance */}
    <div className="glass-card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.5rem',
          flexWrap: 'wrap'
        }}
      >
        <h3>Freelance Web Developer</h3>

        <span className="highlight" style={{ fontSize: '0.85rem' }}>
          2026 – Present
        </span>
      </div>

      <p className="institution">
        Self-Employed – Maharashtra, India
      </p>

      <p className="experience-desc">
        Built responsive web applications using React.js and integrated backend
        services. Developed REST APIs and optimized performance for better user
        experience.
      </p>

      <div className="experience-tags">
        {[
          'React.js',
          'REST APIs',
          'Performance Optimization',
          'UI/UX'
        ].map(tag => (
          <span
            key={tag}
            className="skill-pill"
            style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

  </div>
</section>

        {/* Education Section */}
        <section className="section-padding" id="education" style={{ paddingTop: '0' }}>
          <h2 className="section-title">Education</h2>
          <div className="card-list">
            <div className="glass-card">
              <h3>B.E. in Computer Engineering</h3>
              <p className="institution">Bhivarabai Sawant Institute of Technology and Research, Wagholi, Pune</p>
              <p className="highlight">SGPA: 9.00 (Till 5th Semester)</p>
            </div>
            <div className="glass-card">
              <h3>HSC (Science)</h3>
              <p className="institution">Ligade Patil College of Science, Karad</p>
              <p className="highlight">Percentage: 80.83%</p>
            </div>
            <div className="glass-card">
              <h3>SSC</h3>
              <p className="institution">Vatsalabai Gudge Kanya Prashala, Mayani</p>
              <p className="highlight">Percentage: 100%</p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section-padding" id="skills">
          <p className="tagline" style={{ letterSpacing: '0.2em', marginBottom: '0.5rem', color: '#0ea5e9' }}>SKILLS</p>
          <h2 style={{ fontFamily: 'Outfit', fontSize: '2.5rem', marginBottom: '3rem', color: '#fff' }}>
            Technologies I <span className="gradient-text-blue-purple">work with</span>
          </h2>
          
          <div className="skills-grid">
            {/* Languages */}
            <div className="skill-category-card">
              <h3 className="category-title"><span className="cyan-dot"></span> Languages</h3>
              <div className="skills-container">
                {['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'SQL'].map(skill => (
                  <div key={skill} className="skill-pill">{skill}</div>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="skill-category-card">
              <h3 className="category-title"><span className="cyan-dot"></span> Frontend</h3>
              <div className="skills-container">
                {['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Framer Motion'].map(skill => (
                  <div key={skill} className={skill === 'React' ? 'skill-pill active' : 'skill-pill'}>{skill}</div>
                ))}
              </div>
            </div>

            {/* Backend & Tools */}
            <div className="skill-category-card">
              <h3 className="category-title"><span className="cyan-dot"></span> Backend & Tools</h3>
              <div className="skills-container">
                {['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Firebase', 'Git', 'Docker', 'REST APIs'].map(skill => (
                  <div key={skill} className="skill-pill">{skill}</div>
                ))}
              </div>
            </div>

            {/* Core CS */}
            <div className="skill-category-card">
              <h3 className="category-title"><span className="cyan-dot"></span> Core CS</h3>
              <div className="skills-container">
                {['Data Structures', 'Algorithms', 'System Design', 'OOP', 'DBMS', 'OS'].map(skill => (
                  <div key={skill} className="skill-pill">{skill}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section-padding" id="projects">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Projects</h2>
            <a href="https://github.com/sakshi006-ui" target="_blank" rel="noopener noreferrer" className="github-link">
              View all on GitHub
            </a>
          </div>
          
          <div className="grid-container">
            <a href="https://github.com/sakshi006-ui" target="_blank" rel="noopener noreferrer" className="glass-card project-card">
              <h3>AI Smart Notes Generator</h3>
              <p>An intelligent application that automatically synthesizes and summarizes lecture notes using AI.</p>
              <div className="tech-stack">Next.js • OpenAI API • MongoDB</div>
            </a>
            <a href="https://github.com/sakshi006-ui" target="_blank" rel="noopener noreferrer" className="glass-card project-card">
              <h3>Agri Nova Farming Website</h3>
              <p>A modern platform providing agricultural insights, crop management, and market connectivity for farmers.</p>
              <div className="tech-stack">React • Node.js • Express</div>
            </a>
            <a href="https://github.com/sakshi006-ui" target="_blank" rel="noopener noreferrer" className="glass-card project-card">
              <h3>RBAC Backend Project</h3>
              <p>A secure Role-Based Access Control system to manage user permissions and authentication robustly.</p>
              <div className="tech-stack">Node.js • Express • PostgreSQL • JWT</div>
            </a>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="section-padding" id="achievements">
          <h2 className="section-title">Achievements</h2>
          <ul className="achievement-list">
            <li>
              <span className="bullet"></span>
              <p>Technical Lead at Bhivarabai Sawant Institute of Technology and Research, Wagholi, Pune.</p>
            </li>
            <li>
              <span className="bullet"></span>
              <p>2nd Runner-up in the Aptitude Championship during my first year of engineering (organized by Halp).</p>
            </li>
            <li>
              <span className="bullet"></span>
              <p>Consistently achieving a 9.00 SGPA throughout my engineering coursework.</p>
            </li>
            <li>
              <span className="bullet"></span>
              <p>Scored a perfect 100% in 10th standard (SSC).</p>
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}
