import React, { useEffect } from 'react';

const strengths = [
  {
    number: '01',
    title: 'Front-end development',
    description: 'Building responsive, user-friendly web experiences with clean code and thoughtful interactions.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript'],
  },
  {
    number: '02',
    title: 'Interface design',
    description: 'Turning ideas into polished interfaces with responsive layouts and practical UI/UX decisions.',
    tags: ['Responsive Design', 'UI/UX', 'Tailwind CSS', 'VScode'],
  },
  {
    number: '03',
    title: 'Tools and integrations',
    description: 'Using modern developer tools and APIs to build complete, functional applications.',
    tags: ['Git / GitHub', 'REST API Integration', 'Firebase', 'Python'],
  },
];

const projects = [
  {
    title: 'Ultraverse',
    description: 'A modern internship project featuring polished UI, responsive structure, and production-style page composition.',
    tags: 'HTML • CSS • JavaScript',
    url: 'https://trevan-internship.vercel.app/',
  },
  {
    title: 'Summarist Home Page',
    description: 'A responsive book summary application with Firebase authentication, Stripe subscriptions, saved books, and an interactive reader.',
    tags: 'Next.js • TypeScript • Tailwind CSS • Firebase • Stripe',
    url: 'https://virtual-internship-2-app.vercel.app/',
  },
  {
    title: 'Rock Paper Scissors',
    description: 'An interactive game with animation and score tracking that demonstrates game logic and responsive layout.',
    tags: 'HTML • CSS • JavaScript',
    url: 'https://trevvjr.github.io/Rock-Paper-Scissors/',
  },
  {
    title: 'Percy Jackson: Battle of the Labyrinth',
    description: 'An immersive text-based adventure featuring dynamic storytelling, health tracking, and saved game progress.',
    tags: 'HTML • CSS • JavaScript',
    url: 'https://trevvjr.github.io/Percy-Jackson/',
  },
  {
    title: 'React Anime Library',
    description: 'A component-driven anime library with search, sorting, favorites, pagination, themes, and dynamic data rendering.',
    tags: 'React • Vite • JavaScript',
    url: 'https://trevvjr.github.io/Anime-Library-React/',
  },
  {
    title: 'Treact Project',
    description: 'A responsive marketing website template with modern design, smooth interactions, and professional layout.',
    tags: 'HTML • CSS • JavaScript',
    url: 'https://trevvjr.github.io/Module-2-project/',
  },
  {
    title: 'Skyline Weather',
    description: 'A live weather dashboard with forecasts, an interactive map, geolocation, animated conditions, and timezone-aware data.',
    tags: 'JavaScript • Open-Meteo • Leaflet',
    url: 'https://trevvjr.github.io/Weather-Tracker/',
  },
  {
    title: 'Momentum Habit Tracker',
    description: 'A habit tracker with streak tracking, scheduling, yearly progress visualization, insights, and local data tools.',
    tags: 'HTML • CSS • JavaScript',
    url: 'https://trevvjr.github.io/Habit-Tracker/',
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Trevan Davis, home">
            <span className="wordmark-mark">T<span>D</span></span>
            <span>Trevan Davis</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a className="nav-contact" href="#contact">Get in touch <ArrowIcon /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span className="eyebrow-dot" /> A little introduction</p>
            <h1>Thoughtful work.<br /><span>Made for people.</span></h1>
            <p className="hero-description">
              Hey, I’m <strong>Trevan Davis Jr.</strong> — a passionate web developer focused on clean code, responsive design, and thoughtful interactions.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#about">A bit about me <ArrowIcon /></a>
              <a className="text-link" href="#projects">View projects <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Curious by nature. Thoughtful by design.</span>
            </div>
          </div>

          <div className="hero-art" data-reveal aria-label="Abstract illustration representing creativity and the web" role="img">
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-disc"><span>TD</span></div>
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✳</div>
            <div className="art-caption"><span>DESIGN</span><i /> <span>DEVELOP</span><i /> <span>REFINE</span></div>
            <div className="art-side-note">A HUMAN<br />APPROACH TO<br />DIGITAL THINGS</div>
          </div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-band-inner" data-reveal>
            <span className="section-index">01 / THE SHORT VERSION</span>
            <p>I believe good digital experiences should feel <em>clear, considered,</em> and a joy to use.</p>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">A little about me</p>
            <h2>Equal parts curious<br />and <span>detail-oriented.</span></h2>
          </div>
          <div className="about-copy" data-reveal>
            <p className="about-lead">I enjoy bringing good ideas to life on the web.</p>
            <p>
              Welcome to my portfolio! I’m Trevan Davis Jr., a 19-year-old aspiring developer with a passion for building responsive, user-friendly web experiences, solving problems, and continuously expanding my skill set.
            </p>
            <p>
              I’m currently a second-year Information Technology student at Florida State College at Jacksonville (FSCJ), while developing much of my hands-on experience through the Frontend Simplified Bootcamp and personal projects. I enjoy turning ideas into functional applications using clean, efficient code, and I’m always looking for opportunities to learn new technologies and grow as a developer.
            </p>
            <p>
              Outside of coding, I enjoy playing chess, working out, and spending time with my family and my dog, Nacho.
            </p>
            <a className="text-link about-link" href="#contact">Say hello <ArrowIcon /></a>
          </div>
        </section>

        <section className="expertise-section" id="skills">
          <div className="section-wrap">
            <div className="expertise-heading" data-reveal>
              <div>
                <p className="eyebrow">How I can help</p>
                <h2>A few things<br /><span>I care about.</span></h2>
              </div>
              <p className="expertise-aside">A flexible mix of design thinking and hands-on making, shaped around the people and purpose behind the work.</p>
            </div>
            <div className="strength-list">
              {strengths.map((strength, strengthIndex) => (
                <article className="strength-card" data-reveal style={{ '--reveal-delay': `${strengthIndex * 90}ms` }} key={strength.number}>
                  <span className="strength-number">{strength.number}</span>
                  <div className="strength-content">
                    <h3>{strength.title}</h3>
                    <p>{strength.description}</p>
                    <ul className="tag-list" aria-label={`${strength.title} skills`}>
                      {strength.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                  <span className="strength-arrow" aria-hidden="true"><ArrowIcon /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="projects-heading" data-reveal>
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Projects built<br /><span>to solve and explore.</span></h2>
            </div>
            <a className="text-link" href="https://github.com/trevvjr?tab=repositories" target="_blank" rel="noopener noreferrer">View GitHub <ArrowIcon /></a>
          </div>
          <div className="project-grid">
            {projects.map((project, projectIndex) => (
              <a className="project-card" data-reveal style={{ '--reveal-delay': `${(projectIndex % 2) * 90}ms` }} href={project.url} target="_blank" rel="noopener noreferrer" key={project.title}>
                <div className="project-card-top">
                  <span>Project</span>
                  <span className="project-arrow" aria-hidden="true"><ArrowIcon /></span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-meta">{project.tags}</div>
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card" data-reveal>
            <div className="contact-copy">
              <p className="eyebrow">Have something in mind?</p>
              <h2>Let’s make<br /><span>something meaningful.</span></h2>
              <p>I’m always happy to meet kind people and hear about good ideas.</p>
              <div className="contact-links">
                <a href="mailto:trevvjr07@gmail.com">trevvjr07@gmail.com</a>
                <a href="https://www.linkedin.com/in/trevan-davis-baa4a9430/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            <a className="button button-light" href="mailto:trevvjr07@gmail.com">Start a conversation <ArrowIcon /></a>
            <span className="contact-spark" aria-hidden="true">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">T<span>D</span></span>
          <span>Trevan Davis</span>
        </a>
        <p>Made with care, one detail at a time.</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
