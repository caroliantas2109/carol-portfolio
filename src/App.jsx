import { useRef } from "react";
import "./App.css";

import profileImage from "./assets/carol.jpeg";
import happyCrampsFlow1 from "./assets/happycramps-uiux-flow-part1.pdf?url";
import happyCrampsFlow2 from "./assets/happycramps-uiux-flow-part2.pdf?url";

function App() {
  const projectsRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="portfolio-page">
      {/* HERO */}
      <section className="hero">
        <p className="eyebrow">Software Developer</p>

        <h1>Carol Iantas</h1>

        <p className="hero-text">
          I'm a Software Developer who enjoys turning ideas into real and useful
          projects. I love learning new technologies, solving problems, and
          paying attention to the small details that can make a big difference.
          For me, coding is not just about making something work, it's about
          creating something I can be proud of.
        </p>

        <div className="hero-buttons">
          <button onClick={() => scrollTo(projectsRef)}>View Projects</button>

          <button
            className="secondary-button"
            onClick={() => scrollTo(contactRef)}
          >
            Contact Me
          </button>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/caroliantas2109"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="http://www.linkedin.com/in/carol-iantas-469542354"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <div className="photo-arch">
          <img src={profileImage} alt="Carol Iantas" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" ref={aboutRef}>
        <h2 className="section-title">About Me</h2>

        <div className="about-text">
          <p>
            My journey into software development started with curiosity and
            quickly became something I genuinely enjoy. Since completing my
            Software Development diploma, I've continued learning, building
            projects, and exploring new technologies to grow as a developer
            every day.
          </p>

          <p>
            I really enjoy learning new technologies and turning what I learn
            into real projects. I like working on both frontend and backend
            development, solving problems, and understanding how everything
            works together. I'm also very detail-oriented, so I can easily spend
            time finding the little things that can make a project better.
          </p>

          <p>
            Before moving into tech, I worked in different environments that
            taught me how important communication, teamwork, and patience are.
            I'm excited to keep learning, take on new challenges, and grow as a
            developer.
          </p>

          <div className="about-tags">
            <span>HTML5 & CSS3</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Python</span>
            <span>C#</span>
            <span>SQL</span>
            <span>PHP</span>
            <span>CI/CD</span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects" id="projects" ref={projectsRef}>
        <h2 className="section-title">Selected Projects</h2>

        <div className="project-grid">
          {/* HappyCramps */}
          <div className="project-card">
            <h3>HappyCramps</h3>

            <p>
              My capstone project focused on creating a helpful and
              user-friendly solution while working collaboratively as a team. My
              role focused on UI/UX design, where I worked on creating a simple,
              intuitive, and user-friendly experience.
            </p>

            <div className="project-tech">
              <span>Capstone Project</span>
              <span>UI/UX</span>
              <span>Figma</span>
              <span>User Flow</span>
              <span>Team Collaboration</span>
            </div>

            <div className="project-links">
              <a
                href="https://happycramps.com/"
                target="_blank"
                rel="noreferrer"
              >
                View Website →
              </a>

              <a href={happyCrampsFlow1} target="_blank" rel="noreferrer">
                UI/UX Flow Part 1 →
              </a>

              <a href={happyCrampsFlow2} target="_blank" rel="noreferrer">
                UI/UX Flow Part 2 →
              </a>
            </div>
          </div>

          {/* React CI/CD */}
          <div className="project-card">
            <h3>React CI/CD Pipeline</h3>

            <p>
              A React application with an automated CI/CD pipeline, created to
              practice the complete process from development to deployment.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Jenkins</span>
              <span>AWS</span>
              <span>GitHub</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/caroliantas2109/react-jenkins-cicd"
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>
            </div>
          </div>

          {/* Guess My Number */}
          <div className="project-card">
            <h3>Guess My Number</h3>

            <p>
              A simple JavaScript DOM game where the player guesses a number
              between 1 and 20.
            </p>

            <div className="project-tech">
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>DOM</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/caroliantas2109/guess-my-number-js"
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>
            </div>
          </div>

          {/* Bank Database */}
          <div className="project-card">
            <h3>Bank Database</h3>

            <p>
              A relational banking database designed to organize and manage
              customer, account, loan, and transaction data.
            </p>

            <div className="project-tech">
              <span>SQL</span>
              <span>T-SQL</span>
              <span>Database Design</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/caroliantas2109/Bank-Database-"
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" ref={contactRef}>
        <h2 className="section-title">Let's Talk</h2>

        <p className="hero-text" style={{ margin: "0 auto 24px" }}>
          I'm always happy to connect! If you want to talk about an opportunity,
          share an idea, or just chat about tech, feel free to reach out. I'm
          always open to learning, meeting new people, and taking on new
          challenges.
        </p>

        <a href="mailto:marciacarooliantas@gmail.com">Send me an email</a>
      </section>
    </main>
  );
}

export default App;
