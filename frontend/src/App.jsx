
import Dashboard from './Dashboard'
import './App.css'

function App() {

  // Open dashboard when URL is /dashboard
  if (window.location.pathname === '/dashboard') {
    return <Dashboard />
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Smart<span>Timetable</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      <main className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">SMART ACADEMIC SCHEDULING</p>

          <h1>
            Your Perfect Timetable,
            <span> Automatically Created.</span>
          </h1>

          <p className="description">
            Generate conflict-free academic timetables with intelligent
            scheduling. Manage classrooms, faculty, subjects and batches
            in one simple platform.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => window.location.href = '/dashboard'}
            >
              Get Started →
            </button>

            <button
              className="secondary-btn"
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Features
            </button>
          </div>

          <div className="stats">
            <div>
              <h3>100%</h3>
              <p>Conflict Checking</p>
            </div>
            <div>
              <h3>Smart</h3>
              <p>Scheduling</p>
            </div>
            <div>
              <h3>Easy</h3>
              <p>Management</p>
            </div>
          </div>
        </div>

        <div className="preview-card">
          <div className="preview-header">
            <div>
              <h3>Weekly Timetable</h3>
              <p>Sample schedule preview</p>
            </div>
            <span className="status">● Organized</span>
          </div>

          <div className="timetable">
            <div className="time">TIME</div>
            <div>MON</div>
            <div>TUE</div>
            <div>WED</div>

            <div className="time">9:00</div>
            <div className="subject purple">Maths</div>
            <div className="subject blue">Java</div>
            <div className="subject purple">Python</div>

            <div className="time">10:00</div>
            <div className="subject blue">Java</div>
            <div className="subject purple">Maths</div>
            <div className="subject blue">DBMS</div>

            <div className="time">11:00</div>
            <div className="subject purple">Python</div>
            <div className="subject blue">DBMS</div>
            <div className="subject purple">Maths</div>
          </div>

          <div className="preview-footer">
            <span>✓ No scheduling conflicts detected</span>
          </div>
        </div>
      </main>

      <section className="features" id="features">
        <p className="tagline">WHAT WE OFFER</p>
        <h2>Everything in one place</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Smart Generation</h3>
            <p>Generate academic timetables automatically.</p>
          </div>

          <div className="feature-card">
            <h3>📅 Conflict Detection</h3>
            <p>Identify faculty, classroom and batch clashes.</p>
          </div>

          <div className="feature-card">
            <h3>🔄 Dynamic Rescheduling</h3>
            <p>Find alternative slots when schedules change.</p>
          </div>
        </div>
      </section>

      <footer id="about">
        <h3>SmartTimetable</h3>
        <p>Intelligent Academic Scheduling System</p>
        <p>© 2026 SmartTimetable</p>
      </footer>
    </div>
  )
}

export default App
