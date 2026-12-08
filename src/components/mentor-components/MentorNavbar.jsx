import { NavLink } from "react-router-dom";
import { Home, Video, BookOpen, Megaphone, PanelLeftOpen, PanelLeftClose, BookUp2 } from "lucide-react";
import { CURRENT_TEACHER } from "../../data/currentUser";
import logo from '../../assets/cohort51-lightbackground.png';
import useSidebarCollapsed from '../../hooks/useSidebarCollapsed';
import { useState } from "react";

const NAV_ITEMS = [
    { id: "class", label: "Class", icon: Home, to: "/mentor", end: true },
    { id: "homework", label: "Homework", icon: BookUp2, to: "/homework"},
    { id: "live-session", label: "Live sessions", icon: Video, to: "/mentor-live-session" },
    { id: "learning", label: "Learning", icon: BookOpen, to: "/mentor-learning" },
    { id: "announcements", label: "Announcements", icon: Megaphone, to: "/mentor-announcements" },
];

const MentorNavbar = ({
    workDue = {completed: 9, totalStudents: 24},
    user = CURRENT_TEACHER,
}) => {
    const [collapsed, setCollapsed] = useState(false);
    const {completed, totalStudents} = workDue;

    const handleCollapsed = () => {
        let toggle = !collapsed;
        setCollapsed(toggle)
    }

    return (
        <aside className="">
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
                    onClick={handleCollapsed}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded={!collapsed}
                >
                    {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
                </button>
            </div>

            <nav>
                <ul>
                    {NAV_ITEMS.map(({id, label, icon: Icon, to, end}) => {

                        return (
                            <li key={id}>
                                <NavLink
                                    to={to}
                                    end={end}
                                    title={collapsed ? label : undefined}
                                >
                                    <Icon size={20} />
                                    <span>{label}</span>
                                    {badge > 0 && (
                                        <span>{badge}</span>
                                    )}
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
            </nav>

            <section>
                <div>
                    <span>Homework completed by students</span>
                    <span>
                        {completed} / {totalStudents}
                    </span>
                </div>
            </section>
        </aside>
    );
}

export default Navbar;