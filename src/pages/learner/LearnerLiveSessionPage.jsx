import { useState } from "react";
import Navbar from "../../components/Navbar";
import TopBar from "../../components/TopBar";
import LiveSessions from "../../components/LiveSessions";
import useAnnouncements from "../../hooks/useAnnouncements";
import useTheme from "../../hooks/useTheme";
import { LEARNER_PROGRESS } from "../../data/learnerProgress";
import styles from "./LearnerLiveSessionPage.module.css";

const LearnerLiveSessionPage = () => {
    const { theme, toggleTheme } = useTheme();
    const { unreadCount } = useAnnouncements();
    const [query, setQuery] = useState("");

    return (
        <div className="layout">
            <Navbar />

            <div className={styles.page} data-theme={theme}>
                <TopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search problems"
                    streak={LEARNER_PROGRESS.streakDays}
                    unreadCount={unreadCount}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
                <LiveSessions search={query} />
            </div>
        </div>
    );
};

export default LearnerLiveSessionPage;