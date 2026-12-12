
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Smart<span>Timetable</span></h2>

        <nav>
          <a className="active" href="/dashboard">Dashboard</a>
          <a href="#subjects">Subjects</a>
          <a href="#faculty">Faculty</a>
          <a href="#rooms">Classrooms</a>
          <a href="#timetable">Timetable</a>
        </nav>

        <p className="sidebar-bottom">Academic Scheduling</p>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your academic scheduling system.</p>
          </div>
          <span className="admin-label">Administrator</span>
        </header>

        <section className="welcome-card">
          <p>SMART ACADEMIC SCHEDULING</p>
          <h2>Welcome to Smart Timetable!</h2>
          <p>Start by adding your institution's academic information.</p>
        </section>

        <section className="dashboard-cards">
          <div className="dash-card">
            <span>📚</span>
            <h3>Subjects</h3>
            <p>Add and manage academic subjects.</p>
            <button>Add Subjects</button>
          </div>

          <div className="dash-card">
            <span>👨‍🏫</span>
            <h3>Faculty</h3>
            <p>Manage faculty and availability.</p>
            <button>Add Faculty</button>
          </div>

          <div className="dash-card">
            <span>🏫</span>
            <h3>Classrooms</h3>
            <p>Manage rooms and capacities.</p>
            <button>Add Classrooms</button>
          </div>

          <div className="dash-card">
            <span>👥</span>
            <h3>Batches</h3>
            <p>Manage student batches.</p>
            <button>Add Batches</button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Dashboard
