import { NavLink } from "react-router-dom";
import {
    Users,
    ClipboardCheck,
    Video,
    BookOpen,
    Megaphone,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";
import logo from "../../assets/cohort51-lightbackground.png";
// the mentor sidebar looks the same as the learner one, so it shares the same stylesheet
import "../Navbar.css";
import useSidebarCollapsed from "../../hooks/useSidebarCollapsed";
import { CURRENT_TEACHER } from "../../data/currentUser";
import { getInitials } from "../../utils/getInitials";

const NAV_ITEMS = [
    { id: "class", label: "Class", icon: Users, to: "/mentor", end: true },
    { id: "homework", label: "Homework", icon: ClipboardCheck, to: "/mentor-homework" },
    { id: "live-session", label: "Live sessions", icon: Video, to: "/mentor-live-session" },
    { id: "learning", label: "Learning", icon: BookOpen, to: "/mentor-learning" },
    { id: "announcements", label: "Announcements", icon: Megaphone, to: "/mentor-announcements" },
];

const LEARNER_COUNT = 24

const MentorNavbar = ({
    homework = { handedIn: 9, total: LEARNER_COUNT },
    badges = { class: 3 },
    user = CURRENT_TEACHER,
}) => {
    // remembered between pages (every page renders its own navbar)
    const [collapsed, toggleCollapsed] = useSidebarCollapsed();

    const { handedIn, total } = homework;
    const stillToSubmit = Math.max(total - handedIn, 0);
    const percent = total > 0 ? Math.round((handedIn / total) * 100) : 0;

    const homeworkMessage =
        stillToSubmit === 0
            ? "Everyone has handed in."
            : `${stillToSubmit} ${stillToSubmit === 1 ? "learner" : "learners"} still to submit.`;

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

            <p className="section-label">Workspace</p>

            <nav aria-label="Main">
                <ul className="nav">
                    {NAV_ITEMS.map(({ id, label, icon: Icon, to, end }) => {
                        const badge = badges[id] ?? 0;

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
                                        <span className="nav-badge" aria-label={`${badge} new`}>
                                            {badge}
                                        </span>
                                    )}
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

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
                    aria-valuetext={`${handedIn} of ${total} learners have handed in`}
                >
                    <div className="homework-fill" style={{ width: `${percent}%` }} />
                </div>
                <p className="homework-note">{homeworkMessage}</p>
            </section>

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