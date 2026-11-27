import React, { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Boxes,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Code2,
  Compass,
  Filter,
  Flame,
  LayoutGrid,
  Menu,
  MessageCircle,
  Play,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  UserPlus,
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

function Sidebar({ open, onClose, activeView, onNavigate }) {
  const nav = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "learning", label: "My learning", icon: BookOpen },
    { id: "explore", label: "Explore", icon: Compass },
    { id: "community", label: "Community", icon: Users },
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
          {nav.map(({ id, label, icon: Icon }) => (
            <button
              className={`nav-item ${activeView === id ? "active" : ""}`}
              onClick={() => onNavigate(id)}
              key={id}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {activeView === id && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="pro-card">
            <span className="mini-spark"><Sparkles size={15} /></span>
            <strong>Unlock your potential</strong>
            <p>Get unlimited access to every path and workshop.</p>
            <button>Explore Orbit Pro <ArrowUpRight size={14} /></button>
          </div>
          <button
            className={`nav-item ${activeView === "settings" ? "active" : ""}`}
            onClick={() => onNavigate("settings")}
          >
            <Settings size={18} strokeWidth={1.8} />
            <span>Settings</span>
            {activeView === "settings" && <span className="nav-dot" />}
          </button>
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

function PageIntro({ eyebrow, title, description, action }) {
  return (
    <section className="page-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </section>
  );
}

function Overview() {
  const [started, setStarted] = useState(false);

  return (
    <>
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
    </>
  );
}

function MyLearning() {
  const [filter, setFilter] = useState("All courses");
  const filters = ["All courses", "In progress", "Completed", "Saved"];

  return (
    <>
      <PageIntro
        eyebrow="Your library"
        title="My learning"
        description="Pick up where you left off and keep building your craft."
        action={<button className="outline-button"><CalendarDays size={16} /> Learning plan</button>}
      />
      <section className="learning-summary">
        <div className="summary-stat"><span className="summary-icon lime"><BookOpen size={19} /></span><div><strong>7</strong><small>Active courses</small></div></div>
        <div className="summary-stat"><span className="summary-icon violet"><Clock3 size={19} /></span><div><strong>38h</strong><small>Total learning</small></div></div>
        <div className="summary-stat"><span className="summary-icon orange"><Trophy size={19} /></span><div><strong>12</strong><small>Certificates</small></div></div>
      </section>
      <section className="library-section">
        <div className="filter-row">
          <div className="filter-tabs">
            {filters.map((item) => (
              <button className={filter === item ? "selected" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>
            ))}
          </div>
          <button className="filter-button"><Filter size={15} /> Filter</button>
        </div>
        <div className="learning-list">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <article className="learning-row" key={course.title}>
                <div className={`learning-thumb ${course.tone}`}><Icon size={24} /></div>
                <div className="learning-copy">
                  <span>{course.category} · {course.lessons} lessons</span>
                  <h3>{course.title}</h3>
                  <div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div>
                </div>
                <div className="learning-progress"><strong>{course.progress}%</strong><span>{index === 0 ? "2 lessons left" : "Continue course"}</span></div>
                <button className="round-action" aria-label={`Continue ${course.title}`}><Play size={15} fill="currentColor" /></button>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

function Explore() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Design", "Development", "Business", "AI tools"];

  return (
    <>
      <PageIntro
        eyebrow="Course catalog"
        title="Explore new paths"
        description="Curated courses for curious people who want to make better things."
        action={<button className="outline-button"><Sparkles size={16} /> Surprise me</button>}
      />
      <section className="explore-feature">
        <div>
          <span className="feature-kicker"><TrendingUp size={14} /> Trending path</span>
          <h2>Build digital products<br />people remember.</h2>
          <p>A six-week path combining product strategy, interface craft, and modern frontend development.</p>
          <button className="primary-button">Explore the path <ArrowUpRight size={16} /></button>
        </div>
        <div className="feature-art" aria-hidden="true">
          <span className="feature-orbit one" />
          <span className="feature-orbit two" />
          <div className="feature-tile"><Code2 size={32} /></div>
          <div className="feature-tile secondary"><LayoutGrid size={28} /></div>
        </div>
      </section>
      <div className="category-row">
        {categories.map((item) => <button className={category === item ? "selected" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>)}
      </div>
      <section className="explore-grid">
        {[...courses, ...courses.slice(0, 2)].map((course, index) => (
          <CourseCard key={`${course.title}-${index}`} course={{ ...course, title: index > 2 ? `${course.title}: workshop` : course.title }} />
        ))}
      </section>
    </>
  );
}

function Community() {
  const discussions = [
    { tag: "Feedback", title: "How do you know when an interface is truly finished?", author: "Maya Chen", replies: 28, color: "violet" },
    { tag: "Showcase", title: "I rebuilt my portfolio after the visual rhythm lesson", author: "Noah Williams", replies: 41, color: "lime" },
    { tag: "Resources", title: "A practical reading list for early product designers", author: "Priya Shah", replies: 16, color: "orange" },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Orbit community"
        title="Learn out loud"
        description="Share your work, trade thoughtful feedback, and grow alongside other makers."
        action={<button className="primary-button"><Plus size={16} /> New post</button>}
      />
      <section className="community-layout">
        <div className="discussion-panel">
          <div className="section-heading">
            <div><p className="eyebrow">Conversations</p><h2>Trending discussions</h2></div>
            <button className="text-button">See all <ArrowUpRight size={15} /></button>
          </div>
          <div className="discussion-list">
            {discussions.map((item) => (
              <article className="discussion-card" key={item.title}>
                <span className={`discussion-mark ${item.color}`} />
                <div>
                  <span className="discussion-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>Started by <strong>{item.author}</strong> · 2h ago</p>
                </div>
                <div className="reply-count"><MessageCircle size={16} /><span>{item.replies}</span></div>
              </article>
            ))}
          </div>
        </div>
        <aside className="people-panel">
          <p className="eyebrow">People to meet</p>
          <h2>Active this week</h2>
          {["Jordan Lee", "Amina Yusuf", "Theo Martin", "Sofia Rossi"].map((name, index) => (
            <div className="person-row" key={name}>
              <div className={`person-avatar avatar-${index}`}>{name.split(" ").map((part) => part[0]).join("")}</div>
              <div><strong>{name}</strong><span>{index % 2 ? "Frontend developer" : "Product designer"}</span></div>
              <button aria-label={`Follow ${name}`}><UserPlus size={15} /></button>
            </div>
          ))}
          <div className="community-note"><Star size={17} fill="currentColor" /><p><strong>Community challenge</strong><br />Share one small thing you made this week.</p></div>
        </aside>
      </section>
    </>
  );
}

function SettingsView() {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  return (
    <>
      <PageIntro eyebrow="Preferences" title="Settings" description="Manage your profile, notifications, and learning experience." />
      <section className="settings-layout">
        <nav className="settings-nav">
          <button className="active">Profile</button>
          <button>Notifications</button>
          <button>Appearance</button>
          <button>Privacy</button>
        </nav>
        <div className="settings-card">
          <div className="settings-heading"><div className="avatar large">AM</div><div><h2>Profile information</h2><p>Update how you appear across Orbit.</p></div><button className="outline-button">Change photo</button></div>
          <div className="form-grid">
            <label>First name<input defaultValue="Alex" /></label>
            <label>Last name<input defaultValue="Morgan" /></label>
            <label className="full">Email address<input defaultValue="alex@orbit.demo" type="email" /></label>
            <label className="full">About<textarea defaultValue="Product learner exploring the intersection of design and code." /></label>
          </div>
          <div className="preference-row"><div><strong>Email updates</strong><span>News about your courses and learning paths.</span></div><button className={`toggle ${emailUpdates ? "on" : ""}`} onClick={() => setEmailUpdates((value) => !value)}><span /></button></div>
          <div className="preference-row"><div><strong>Weekly digest</strong><span>A summary of progress and community highlights.</span></div><button className={`toggle ${weeklyDigest ? "on" : ""}`} onClick={() => setWeeklyDigest((value) => !value)}><span /></button></div>
          <div className="settings-actions"><button className="primary-button">Save changes</button></div>
        </div>
      </section>
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState("overview");
  const views = {
    overview: <Overview />,
    learning: <MyLearning />,
    explore: <Explore />,
    community: <Community />,
    settings: <SettingsView />,
  };

  const navigate = (view) => {
    setActiveView(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activeView={activeView} onNavigate={navigate} />
      <main className="main">
        <Header onMenu={() => setMenuOpen(true)} />
        <div className="page" key={activeView}>{views[activeView]}</div>
      </main>
    </div>
  );
}

export default App;
