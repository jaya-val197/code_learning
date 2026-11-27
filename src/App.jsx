import React, { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Boxes,
  Check,
  ChevronRight,
  Code2,
  Compass,
  Flame,
  LayoutGrid,
  Menu,
  Play,
  Search,
  Settings,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";

const courses = [
  {
    title: "The craft of interfaces",
    category: "Product design",
    lessons: 18,
    progress: 72,
    tone: "lime",
    icon: LayoutGrid,
  },
  {
    title: "React, from first principles",
    category: "Development",
    lessons: 24,
    progress: 46,
    tone: "violet",
    icon: Code2,
  },
  {
    title: "Systems that scale",
    category: "Design systems",
    lessons: 15,
    progress: 21,
    tone: "orange",
    icon: Boxes,
  },
];

const activity = [
  { day: "M", value: 52 },
  { day: "T", value: 76 },
  { day: "W", value: 44 },
  { day: "T", value: 90 },
  { day: "F", value: 64 },
  { day: "S", value: 30 },
  { day: "S", value: 72 },
];

function Brand() {
  return (
    <a className="brand" href="#" aria-label="Orbit home">
      <span className="brand-mark">
        <span />
        <span />
      </span>
      <span>orbit</span>
    </a>
  );
}

function Sidebar({ open, onClose }) {
  const nav = [
    { label: "Overview", icon: LayoutGrid, active: true },
    { label: "My learning", icon: BookOpen },
    { label: "Explore", icon: Compass },
    { label: "Community", icon: Users },
  ];

  return (
    <>
      <button
        className={`sidebar-scrim ${open ? "visible" : ""}`}
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <Brand />
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          <p className="eyebrow">Workspace</p>
          {nav.map(({ label, icon: Icon, active }) => (
            <a className={`nav-item ${active ? "active" : ""}`} href={`#${label.toLowerCase()}`} key={label}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {active && <span className="nav-dot" />}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="pro-card">
            <span className="mini-spark"><Sparkles size={15} /></span>
            <strong>Unlock your potential</strong>
            <p>Get unlimited access to every path and workshop.</p>
            <button>Explore Orbit Pro <ArrowUpRight size={14} /></button>
          </div>
          <a className="nav-item" href="#settings">
            <Settings size={18} strokeWidth={1.8} />
            <span>Settings</span>
          </a>
          <div className="profile">
            <div className="avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <span>Product learner</span>
            </div>
            <ChevronRight size={16} />
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({ onMenu }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open menu">
        <Menu size={20} />
      </button>
      <div className={`search ${searchOpen ? "expanded" : ""}`}>
        <Search size={17} />
        <input aria-label="Search courses" placeholder="Search anything" />
        <kbd>⌘ K</kbd>
      </div>
      <div className="top-actions">
        <button
          className="icon-button search-toggle"
          onClick={() => setSearchOpen((value) => !value)}
          aria-label="Toggle search"
        >
          <Search size={18} />
        </button>
        <button className="icon-button notification" aria-label="Notifications">
          <Bell size={18} />
          <span />
        </button>
        <button className="streak"><Flame size={16} fill="currentColor" /> 12 day streak</button>
      </div>
    </header>
  );
}

function CourseCard({ course }) {
  const Icon = course.icon;
  const [saved, setSaved] = useState(false);

  return (
    <article className="course-card">
      <div className={`course-art ${course.tone}`}>
        <span className="course-grid" />
        <div className="course-icon"><Icon size={26} strokeWidth={1.6} /></div>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={() => setSaved((value) => !value)}
          aria-label={saved ? "Remove from saved" : "Save course"}
        >
          <Check size={14} />
        </button>
      </div>
      <div className="course-content">
        <span className="course-category">{course.category}</span>
        <h3>{course.title}</h3>
        <div className="course-meta">
          <span>{course.lessons} lessons</span>
          <span>{course.progress}% complete</span>
        </div>
        <div className="progress-track">
          <span style={{ width: `${course.progress}%` }} />
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [started, setStarted] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main">
        <Header onMenu={() => setMenuOpen(true)} />

        <div className="page">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">Tuesday, October 15</p>
              <h1>Keep your momentum, Alex.</h1>
              <p>Small steps, thoughtfully repeated, turn into remarkable work.</p>
            </div>
            <div className="level-pill">
              <Trophy size={17} />
              <span><strong>Level 8</strong> · 1,840 XP</span>
            </div>
          </section>

          <section className="hero-card">
            <div className="hero-copy">
              <div className="hero-label"><span /> Continue learning</div>
              <h2>Designing with<br /><em>intention.</em></h2>
              <p>Lesson 8 of 12 · Creating visual rhythm</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => setStarted(true)}>
                  {started ? <Check size={17} /> : <Play size={16} fill="currentColor" />}
                  {started ? "Lesson started" : "Resume lesson"}
                </button>
                <span>18 min</span>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="orbital-ring ring-one" />
              <div className="orbital-ring ring-two" />
              <div className="orbital-ring ring-three" />
              <div className="hero-shape shape-one" />
              <div className="hero-shape shape-two" />
              <span className="visual-caption">FORM / 08</span>
            </div>
          </section>

          <div className="content-grid">
            <section className="courses-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Your library</p>
                  <h2>In progress</h2>
                </div>
                <a href="#all-courses">View all <ArrowUpRight size={15} /></a>
              </div>
              <div className="course-grid-list">
                {courses.map((course) => <CourseCard key={course.title} course={course} />)}
              </div>
            </section>

            <aside className="insights">
              <div className="section-heading compact">
                <div>
                  <p className="eyebrow">Learning pulse</p>
                  <h2>This week</h2>
                </div>
                <span className="week-chip">Oct 14–20</span>
              </div>
              <div className="chart">
                {activity.map((item, index) => (
                  <div className="chart-column" key={`${item.day}-${index}`}>
                    <div className="bar-track">
                      <span style={{ height: `${item.value}%` }} className={index === 3 ? "highlight" : ""} />
                    </div>
                    <small>{item.day}</small>
                  </div>
                ))}
              </div>
              <div className="stats">
                <div><strong>4.8h</strong><span>Focused time</span></div>
                <div><strong>9</strong><span>Lessons done</span></div>
              </div>
              <div className="insight-note">
                <div><Sparkles size={16} /></div>
                <p><strong>Your best week yet.</strong><br />You learned 24% more than last week.</p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
