import "./App.css";
import WeeklyActivityChart from "./components/dashboard/WeeklyActivityChart";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  CreditCard,
  Settings,
  Bell,
  Search,
  Plus,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  Circle,
  ArrowUpRight,
} from "lucide-react";

function App() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <h2>TaskFlow</h2>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">
          <a className="nav-item active" href="#">
            <LayoutDashboard size={19} /> Dashboard
          </a>
          <a className="nav-item" href="#">
            <FolderKanban size={19} /> Projects
          </a>
          <a className="nav-item" href="#">
            <CheckSquare size={19} /> My Tasks
          </a>
          <a className="nav-item" href="#">
            <Users size={19} /> Team
          </a>
        </nav>

        <p className="menu-label">GENERAL</p>

        <nav className="navigation">
          <a className="nav-item" href="#">
            <CreditCard size={19} /> Billing
          </a>
          <a className="nav-item" href="#">
            <Settings size={19} /> Settings
          </a>
        </nav>

        <div className="upgrade-card">
          <h3>Upgrade your plan ✨</h3>
          <p>Unlock more projects and powerful features.</p>
          <button>Explore Plans</button>
        </div>

        <div className="profile">
          <div className="avatar">U</div>
          <div>
            <strong>My Workspace</strong>
            <small>Free Plan</small>
          </div>
          <MoreHorizontal size={20} />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search anything..." />
          </div>

          <button className="notification">
            <Bell size={20} />
            <span></span>
          </button>
        </header>

        <section className="welcome-section">
          <div>
            <p className="date-label">YOUR WORKSPACE</p>
            <h1>Welcome back! 👋</h1>
            <p className="subtitle">
              Here's what's happening with your projects today.
            </p>
          </div>

          <button className="primary-button">
            <Plus size={18} /> Create Project
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Projects</span>
              <FolderKanban />
            </div>
            <h2>12</h2>
            <p className="positive">
              <ArrowUpRight size={15} /> 2 this month
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Tasks Completed</span>
              <CheckCircle2 />
            </div>
            <h2>48</h2>
            <p className="positive">
              <ArrowUpRight size={15} /> 12 this week
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending Tasks</span>
              <Clock />
            </div>
            <h2>08</h2>
            <p className="neutral">Needs your attention</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Team Members</span>
              <Users />
            </div>
            <h2>06</h2>
            <p className="neutral">Across your workspace</p>
          </div>
        </section>
        <WeeklyActivityChart />
        <section className="content-grid">
          <div className="panel projects-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Projects</h2>
                <p>Keep track of your ongoing work.</p>
              </div>
              <button className="text-button">View all</button>
            </div>

            <div className="project-item">
              <div className="project-icon purple">W</div>
              <div className="project-info">
                <h3>Website Redesign</h3>
                <p>12 tasks · Updated today</p>
                <div className="progress-track">
                  <div className="progress purple-progress"></div>
                </div>
              </div>
              <strong>75%</strong>
            </div>

            <div className="project-item">
              <div className="project-icon orange">M</div>
              <div className="project-info">
                <h3>Marketing Campaign</h3>
                <p>8 tasks · Updated yesterday</p>
                <div className="progress-track">
                  <div className="progress orange-progress"></div>
                </div>
              </div>
              <strong>45%</strong>
            </div>

            <div className="project-item">
              <div className="project-icon green">A</div>
              <div className="project-info">
                <h3>Mobile App Development</h3>
                <p>16 tasks · Updated 2 days ago</p>
                <div className="progress-track">
                  <div className="progress green-progress"></div>
                </div>
              </div>
              <strong>60%</strong>
            </div>
          </div>

          <div className="panel tasks-panel">
            <div className="panel-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Your upcoming tasks.</p>
              </div>
              <MoreHorizontal size={21} />
            </div>

            <div className="task-item">
              <Circle size={19} />
              <div>
                <h3>Finalize homepage design</h3>
                <p>Website Redesign</p>
              </div>
              <span className="priority high">High</span>
            </div>

            <div className="task-item">
              <Circle size={19} />
              <div>
                <h3>Prepare campaign report</h3>
                <p>Marketing Campaign</p>
              </div>
              <span className="priority medium">Medium</span>
            </div>

            <div className="task-item">
              <CheckCircle2 size={19} />
              <div>
                <h3>Review project proposal</h3>
                <p>Mobile App</p>
              </div>
              <span className="priority low">Done</span>
            </div>
          </div>
        </section>

        <footer className="footer">
          © 2026 TaskFlow. Manage work beautifully.
        </footer>
      </main>
    </div>
  );
}

export default App;
