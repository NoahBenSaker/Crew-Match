import { ArrowRight, ArrowUpRight, Check, Compass, FolderKanban, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const platformFeatures = [
  {
    icon: Compass,
    title: 'Find projects that fit',
    description: 'Discover student-led ideas that line up with your skills, interests, and the time you have.',
  },
  {
    icon: Users,
    title: 'Build your kind of team',
    description: 'Meet collaborators with complementary strengths and understand why each match makes sense.',
  },
  {
    icon: FolderKanban,
    title: 'Make progress together',
    description: 'Bring tasks, conversations, files, and project milestones into one shared workspace.',
  },
]

const steps = [
  { number: '01', title: 'Share what you’re good at', description: 'Add your skills, experience, interests, and the kind of work you want to do.' },
  { number: '02', title: 'Find a project or your people', description: 'Explore open opportunities or bring your own idea and find the missing pieces.' },
  { number: '03', title: 'Build something real', description: 'Set up your shared workspace, split the work, and keep each other moving.' },
]

export default function Landing() {
  const { projects, students, isAuthenticated } = useApp()
  const featuredProjects = projects.slice(0, 3)

  return (
    <div className="landing-page">
      <header className="landing-navbar">
        <div className="landing-container landing-navbar-inner">
          <Link to="/" className="landing-brand" aria-label="CrewMatch home">
            <img src="/logo.svg" alt="" />
            <span>Crew<span>Match</span></span>
          </Link>
          <nav className="landing-nav-links" aria-label="Public navigation">
            <a href="#platform">Platform</a>
            <a href="#projects">Projects</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <div className="landing-nav-actions">
            <Link to="/login" className="landing-login-link">Log in</Link>
            <Link to="/signup" className="button button-primary landing-signup-link">Sign up</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-container landing-hero-grid">
            <div className="landing-hero-copy">
              <div className="landing-eyebrow"><span /> BUILT FOR STUDENT BUILDERS</div>
              <h1>Good ideas deserve <span>great teams.</span></h1>
              <p>Find student projects worth your time, meet people with the skills to make them happen, and build something you’re proud to share.</p>
              <div className="landing-hero-actions">
                <Link to={isAuthenticated ? '/dashboard' : '/signup'} className="button button-primary landing-primary-cta">
                  {isAuthenticated ? 'Go to your dashboard' : 'Find your next project'} <ArrowRight size={16} />
                </Link>
                <a href="#projects" className="landing-secondary-cta">Explore the community <ArrowRight size={15} /></a>
              </div>
              <div className="landing-hero-proof">
                <div className="landing-avatar-stack" aria-hidden="true">
                  {students.slice(0, 4).map((student) => <span key={student.id}>{student.avatar}</span>)}
                </div>
                <p><strong>Ideas move further together.</strong><br />A campus community for people ready to make things.</p>
              </div>
            </div>

            <div className="landing-hero-art" aria-label="A preview of a student project team">
              <div className="landing-orbit landing-orbit-one" />
              <div className="landing-orbit landing-orbit-two" />
              <div className="landing-hero-art-spark landing-spark-one">✦</div>
              <div className="landing-hero-art-spark landing-spark-two">✳</div>
              <article className="landing-preview-card">
                <div className="landing-preview-top"><span><Sparkles size={14} /> PROJECT MATCH</span><span className="landing-match-pill">Great fit</span></div>
                <div className="landing-preview-project">
                  <div className="landing-preview-mark">C</div>
                  <div><strong>Campus Compass</strong><span>Make campus easier to explore</span></div>
                </div>
                <div className="landing-preview-divider" />
                <div className="landing-preview-team">
                  <div className="landing-preview-people">
                    <span>SC</span><span>MJ</span><span>PP</span><span>JD</span>
                  </div>
                  <div><strong>4 people, one good idea</strong><span>Design · Engineering · Research</span></div>
                </div>
                <div className="landing-preview-progress"><span><i /></span><small>Making steady progress</small><Check size={14} /></div>
              </article>
              <div className="landing-floating-note"><span><Users size={15} /></span><div><strong>Your next teammate</strong><small>might be one click away</small></div></div>
            </div>
          </div>
          <div className="landing-hero-bottom">
            <div className="landing-container landing-trust-row">
              <span>FROM FIRST SPARK TO FINISHED PROJECT</span>
              <div><span>Student-led</span><span>Skill-first</span><span>Built together</span></div>
            </div>
          </div>
        </section>

        <section id="platform" className="landing-section landing-overview">
          <div className="landing-container">
            <div className="landing-section-heading">
              <span className="landing-section-kicker">A BETTER WAY TO BUILD ON CAMPUS</span>
              <h2>More than a match.<br /><span>Your project’s home base.</span></h2>
              <p>CrewMatch brings the people, projects, and practical tools together, so your next idea has room to grow.</p>
            </div>
            <div className="landing-feature-grid">
              {platformFeatures.map(({ icon: Icon, title, description }, index) => (
                <article className="landing-feature-card" key={title}>
                  <div className={`landing-feature-icon landing-feature-icon-${index}`}><Icon size={20} /></div>
                  <span className="landing-feature-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="landing-feature-rule" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="landing-section landing-projects">
          <div className="landing-container">
            <div className="landing-section-heading landing-project-heading">
              <div>
                <span className="landing-section-kicker">OPEN DOORS, OPEN PROJECTS</span>
                <h2>Ideas looking for <span>their people.</span></h2>
                <p>Take a peek at what students are building. Your next great collaboration could start here.</p>
              </div>
              <Link to="/signup" className="landing-text-link">See all projects <ArrowUpRight size={15} /></Link>
            </div>
            <div className="landing-project-grid">
              {featuredProjects.map((project, index) => (
                <article className="landing-project-card" key={project.id}>
                  <div className="landing-project-card-top">
                    <span className={`landing-project-mark landing-project-mark-${index}`}>{project.title.charAt(0)}</span>
                    <span className="landing-project-category">{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="landing-project-tags">{project.requiredSkills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div>
                  <div className="landing-project-footer">
                    <span><Users size={14} /> {project.spots} {project.spots === 1 ? 'spot' : 'spots'} open</span>
                    <Link
                      to={isAuthenticated ? `/find-teammates?project=${encodeURIComponent(project.id)}` : '/login'}
                      state={isAuthenticated ? undefined : { from: { pathname: '/find-teammates', search: `?project=${encodeURIComponent(project.id)}` } }}
                    >
                      Meet the team <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="landing-section landing-how">
          <div className="landing-container landing-how-grid">
            <div className="landing-section-heading">
              <span className="landing-section-kicker">A LITTLE LESS SCROLLING, A LOT MORE BUILDING</span>
              <h2>From “what if?”<br /><span>to “we made it.”</span></h2>
              <p>Whether you have a project idea or just want to contribute, there’s a clear next step.</p>
              <Link to="/signup" className="button button-primary landing-how-cta">Get started <ArrowRight size={15} /></Link>
            </div>
            <div className="landing-steps">
              {steps.map((step) => (
                <article className="landing-step" key={step.number}>
                  <span className="landing-step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <Check size={16} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-final-cta">
          <div className="landing-container landing-final-cta-inner">
            <div><span className="landing-section-kicker">YOUR PEOPLE ARE OUT THERE</span><h2>Let’s make something <span>matter.</span></h2><p>Bring your skills, your curiosity, and a little courage. We’ll help with the rest.</p></div>
            <Link to={isAuthenticated ? '/dashboard' : '/signup'} className="button button-primary">Join CrewMatch <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <Link to="/" className="landing-brand"><img src="/logo.svg" alt="" /><span>Crew<span>Match</span></span></Link>
          <span>Made for people who make things.</span>
          <div><Link to="/login">Log in</Link><Link to="/signup">Sign up</Link><a href="#platform">Platform</a></div>
        </div>
      </footer>
    </div>
  )
}
