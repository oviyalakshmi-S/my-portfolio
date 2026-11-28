import developerImage from './assets/developer.jpeg';
import './App.css';
function App() {
  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>OVIYA.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Oviya Lakshmi</span>
          </h1>

          <h2>Computer Science Engineering Student</h2>

          <p>
            I am a passionate student interested in technology,
            programming and creating meaningful projects.
          </p>

          <a href="#projects" className="button">
            Explore My Work
          </a>
        </div>
        <div className="hero-image">
  <img src={developerImage} 
  alt="Developer workspace illustration" />
</div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am currently pursuing Computer Science Engineering.
          I enjoy learning programming, exploring new technologies
          and developing my technical skills.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills-container">
          <div className="skill">Python</div>
          <div className="skill">C Programming</div>
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">React</div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Employee Payroll Management</h3>
            <p>
              A Python-based project that manages employee
              salary calculations using file handling.
            </p>
            <span>Python | File Handling</span>
          </div>

          <div className="project-card">
            <h3>Sports Team Management</h3>
            <p>
              A project designed to manage sports team
              information using programming and databases.
            </p>
            <span>Python | MySQL</span>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <p>Let's connect and learn together!</p>

        <a href="mailto:oviyalakshmi18@gmail.com" className="button">
          Send Me an Email
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Oviya Lakshmi. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;