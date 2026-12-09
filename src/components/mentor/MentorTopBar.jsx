import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Megaphone, Moon, Search, Sun } from "lucide-react";
import styles from "../TopBar.module.css";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

// The mentor's top bar. It uses the same styles as the learner TopBar (TopBar.module.css);
// the difference is that its button goes to the mentor Announcements page, where mentors post.
const MentorTopBar = ({
    searchValue,
    onSearchChange,
    searchPlaceholder = "Search learners",
    theme,
    onToggleTheme,
}) => {
    const searchRef = useRef(null);

    // Ctrl K / ⌘K jumps to the search box
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                searchRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <header className={styles.topBar}>
            <div className={styles.search}>
                <Search size={16} aria-hidden="true" />
                <input
                    ref={searchRef}
                    type="text"
                    value={searchValue}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") {
                            onSearchChange("");
                            e.currentTarget.blur();
                        }
                    }}
                />
                <kbd className={styles.shortcut}>{isMac ? "⌘K" : "Ctrl K"}</kbd>
            </div>

            <div className={styles.right}>
                <button
                    type="button"
                    className={styles.iconButton}
                    onClick={onToggleTheme}
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    title={theme === "dark" ? "Light mode" : "Dark mode"}
                >
                    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <Link
                    to="/mentor-announcement"
                    className={styles.iconButton}
                    aria-label="Post an announcement"
                    title="Post an announcement"
                >
                    <Megaphone size={16} aria-hidden="true" />
                </Link>
            </div>
        </header>
    );
};

export default MentorTopBar;
