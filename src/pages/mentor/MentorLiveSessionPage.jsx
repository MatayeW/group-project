import { useState } from "react";
import MentorNavbar from "../../components/mentor/MentorNavbar";
import MentorTopBar from "../../components/mentor/MentorTopBar";
import MentorLiveSessions from "../../components/mentor/MentorLiveSessions";
import useTheme from "../../hooks/useTheme";
import { LEARNER_ALERTS } from "../../data/mentorClass";
import styles from "../../components/mentor/MentorLiveSessions.module.css";

// The mentor's Live sessions page: create a problem during a Google Meet call and
// send it to one learner. The search box in the top bar filters the Sent problems list.
const MentorLiveSessionPage = () => {
    const { theme, toggleTheme } = useTheme();
    const [query, setQuery] = useState("");

    return (
        <div className="layout">
            <MentorNavbar alertCount={LEARNER_ALERTS.length} />

            <div className={styles.page} data-theme={theme}>
                <MentorTopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search sent problems"
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
                <MentorLiveSessions search={query} />
            </div>
        </div>
    );
};

export default MentorLiveSessionPage;