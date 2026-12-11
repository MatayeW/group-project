import { useState } from "react";
import MentorNavbar from "../../components/mentor/MentorNavbar";
import MentorTopBar from "../../components/mentor/MentorTopBar";
import AssignHomework from "../../components/mentor/AssignHomework";
import useTheme from "../../hooks/useTheme";
import { LEARNER_ALERTS } from "../../data/mentorClass";
import styles from "../../components/mentor/AssignHomework.module.css";

// The page where a mentor picks challenges (or creates a custom one) and assigns them to the class.
// The search box in the top bar filters the challenge list.
const MentorHomeworkPage = () => {
    const { theme, toggleTheme } = useTheme();
    const [query, setQuery] = useState("");

    return (
        <div className="layout">
            <MentorNavbar alertCount={LEARNER_ALERTS.length} />

            <div className={styles.page} data-theme={theme}>
                <MentorTopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search challenges"
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
                <AssignHomework search={query} />
            </div>
        </div>
    );
};

export default MentorHomeworkPage;