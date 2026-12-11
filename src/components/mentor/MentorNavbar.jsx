import { NavLink } from "react-router-dom";
import {
    Home,
    ClipboardList,
    Video,
    BookOpen,
    Megaphone,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";
import logo from "../../assets/cohort51-lightbackground.png";
import "../Navbar.css";
import useSidebarCollapsed from "../../hooks/useSidebarCollapsed";
import { MENTOR_USER } from "../../data/mentorClass";
import { getInitials } from "../../utils/getInitials";

// The mentor's sidebar. It uses the same styles (Navbar.css) and the same remembered
// open / collapsed state as the learner Navbar, but links to the mentor routes in App.jsx.
const NAV_ITEMS = [
    { id: "home", label: "Home", icon: Home, to: "/mentor", end: true },
    { id: "homework", label: "Homework", icon: ClipboardList, to: "/mentor-homework" },
    { id: "live-session", label: "Live sessions", icon: Video, to: "/mentor-live-session" },
    { id: "notes", label: "Learning", icon: BookOpen, to: "/mentor-learning" },
    { id: "announcements", label: "Announcements", icon: Megaphone, to: "/mentor-announcements" },
];

const MentorNavbar = ({ user = MENTOR_USER, homework, alertCount = 0 }) => {
    const [collapsed, toggleCollapsed] = useSidebarCollapsed();

    const handedIn = homework?.handedIn ?? 0;
    const total = homework?.total ?? 0;
    const percent = total > 0 ? Math.round((handedIn / total) * 100) : 0;
    const remaining = Math.max(total - handedIn, 0);

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            <div className="sidebar-header">
                <div className="brand">
                    <span className="brand-mark">
                        <img src={logo} alt="A logo for the company cohort 51" />
                    </span>
                    <span className="brand-name">
                        Cohort<span className="brand-accent">51</span>
                    </span>
                </div>
                <button
                    type="button"
                    className="toggle"
                    onClick={toggleCollapsed}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded={!collapsed}
                >
                    {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
                </button>
            </div>

            <nav aria-label="Main">
                <ul className="nav">
                    {NAV_ITEMS.map(({ id, label, icon: Icon, to, end }) => {
                        const badge = id === "home" ? alertCount : 0;

                        return (
                            <li key={id}>
                                <NavLink
                                    to={to}
                                    end={end}
                                    className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                    aria-label={collapsed ? label : undefined}
                                    title={collapsed ? label : undefined}
                                >
                                    <Icon size={20} aria-hidden="true" />
                                    <span className="nav-label">{label}</span>
                                    {badge > 0 && (
                                        <span className="nav-badge" aria-label={`${badge} learners need help`}>
                                            {badge}
                                        </span>
                                    )}
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {homework && (
                <section className="homework" aria-label="Homework handed in">
                    <div className="homework-top">
                        <span className="homework-label">Homework handed in</span>
                        <span className="homework-count">
                            {handedIn}/{total}
                        </span>
                    </div>
                    <div
                        className="homework-bar"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={total}
                        aria-valuenow={handedIn}
                        aria-valuetext={`${handedIn} of ${total} learners handed in all homework`}
                    >
                        <div className="homework-fill" style={{ width: `${percent}%` }} />
                    </div>
                    <p className="homework-note">
                        {remaining === 0
                            ? "Everyone has handed in this week's homework."
                            : `${remaining} ${remaining === 1 ? "learner" : "learners"} still to finish. Due ${homework.due}.`}
                    </p>
                </section>
            )}

            <div className="user" title={collapsed ? user.name : undefined}>
                <div className="avatar" aria-hidden="true">
                    {getInitials(user.name)}
                    <span className="status-dot" />
                </div>
                <div className="user-info">
                    <p className="user-name">{user.name}</p>
                    <p className="user-meta">
                        {user.role} · {user.cohort} · {user.status}
                    </p>
                </div>
            </div>
        </aside>
    );
};

export default MentorNavbar;
