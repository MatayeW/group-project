import { useState } from "react";
import MentorNavbar from "../../components/mentor/MentorNavbar";
import AssignHomeworkLink from "../../components/mentor/AssignHomeworkLink";
import AnnouncementForm from "../../components/mentorAnnouncements/AnnouncementForm";
import MentorAnnouncementCard from "../../components/mentorAnnouncements/MentorAnnouncementCard";
import TopBar from "../../components/TopBar";
import PageHeader from "../../components/shared/PageHeader";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import useMentorAnnouncements from "../../hooks/useMentorAnnouncements";
import useTheme from "../../hooks/useTheme";
import { LEARNER_COUNT } from "../../data/cohort";
import styles from "./MentorAnnouncementPage.module.css";

const MentorAnnouncementPage = () => {
    const [query, setQuery] = useState("");
    const [toDelete, setToDelete] = useState(null); // the announcement waiting for a yes / no
    const { announcements, postAnnouncement, deleteAnnouncement } = useMentorAnnouncements();
    const { theme, toggleTheme } = useTheme();

    // the TopBar search box filters the posted announcements
    const search = query.trim().toLowerCase();
    const visible = search
        ? announcements.filter((item) => `${item.title} ${item.body}`.toLowerCase().includes(search))
        : announcements;

    const confirmDelete = () => {
        deleteAnnouncement(toDelete.id);
        setToDelete(null);
    };

    return (
        <div className="layout">
            <MentorNavbar showToggle={false} />

            <div className={styles.page} data-theme={theme}>
                <TopBar
                    showSidebarToggle
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search announcements"
                    unreadCount={3} // placeholder until learner replies reach the mentor
                    announcementsPath="/mentor-announcements"
                    theme={theme}
                    onToggleTheme={toggleTheme}
                >
                    <AssignHomeworkLink />
                </TopBar>

                <main className={styles.main}>
                    <div className={styles.content}>
                        <PageHeader
                            title="Announcements"
                            subtitle="Post updates for the whole class. Learners see them on their Announcements page and on Home."
                        />

                        <div className={styles.workspace}>
                            {/* LEFT: write a new announcement */}
                            <div className={styles.formSlot}>
                                <AnnouncementForm learnerCount={LEARNER_COUNT} onSubmit={postAnnouncement} />
                            </div>

                            {/* RIGHT: everything already posted */}
                            <section aria-labelledby="posted-heading">
                                <div className={styles.listHeader}>
                                    <h2 id="posted-heading" className={styles.listHeading}>Posted</h2>
                                    <span className={styles.count} aria-live="polite">
                                        {announcements.length} posted
                                    </span>
                                </div>

                                {visible.length ? (
                                    <ul className={styles.list}>
                                        {visible.map((item) => (
                                            <li key={item.id}>
                                                <MentorAnnouncementCard
                                                    announcement={item}
                                                    learnerCount={LEARNER_COUNT}
                                                    onDelete={setToDelete}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className={styles.empty}>
                                        {search
                                            ? `No announcements match "${query.trim()}".`
                                            : "You haven't posted any announcements yet. Write your first one on the left."}
                                    </p>
                                )}
                            </section>
                        </div>
                    </div>
                </main>

                <ConfirmDialog
                    open={toDelete !== null}
                    title="Delete this announcement?"
                    message={
                        toDelete
                            ? `"${toDelete.title}" will be permanently deleted and learners will no longer see it. This can't be undone.`
                            : ""
                    }
                    confirmLabel="Delete"
                    onConfirm={confirmDelete}
                    onCancel={() => setToDelete(null)}
                />
            </div>
        </div>
    );
};

export default MentorAnnouncementPage;