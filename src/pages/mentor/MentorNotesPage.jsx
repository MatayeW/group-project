import { useState } from "react";
import { Link } from "react-router-dom";
import MentorNavbar from "../../components/mentorNotes/MentorNavbar";
import MentorNoteForm from "../../components/mentorNotes/MentorNoteForm";
import MentorNoteCard from "../../components/mentorNotes/MentorNoteCard";
import TopBar from "../../components/mentor/TopBar";
import PageHeader from "../../components/shared/PageHeader";
import ConfirmDialog from "../../components/shared/ConfirmDialog";
import useMentorNotes from "../../hooks/useMentorNotes";
import useTheme from "../../hooks/useTheme";
import styles from "./MentorNotesPage.module.css";

const CONCEPTS = ["Strings", "Arrays", "Loops", "Functions", "Objects", "OOP", "Recursion"];
const FILTERS = ["All", ...CONCEPTS];

const MentorNotesPage = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [query, setQuery] = useState("");
    const [noteToEdit, setNoteToEdit] = useState(null); // the note loaded into the form
    const [noteToDelete, setNoteToDelete] = useState(null); // the note waiting for a yes / no
    const { notes, saveNote, deleteNote } = useMentorNotes();
    const { theme, toggleTheme } = useTheme();

    // the TopBar search box filters the posted notes
    const search = query.trim().toLowerCase();

    const visibleNotes = notes.filter(
        (note) =>
            (activeFilter === "All" || note.label === activeFilter) &&
            (!search || `${note.title} ${note.label} ${note.message}`.toLowerCase().includes(search))
    );

    const handleSubmit = (note) => {
        saveNote(note);
        setNoteToEdit(null);
    };

    const confirmDelete = () => {
        deleteNote(noteToDelete.id);
        if (noteToEdit?.id === noteToDelete.id) setNoteToEdit(null);
        setNoteToDelete(null);
    };

    return (
        <div className="layout">
            <MentorNavbar />

            <div className={styles.page} data-theme={theme}>
                <TopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search notes"
                    unreadCount={3} // placeholder until the mentor announcements exist
                    announcementsPath="/mentor-announcements"
                    theme={theme}
                    onToggleTheme={toggleTheme}
                >
                    <Link to="/mentor-homework" className={styles.assign}>
                        Assign homework <span aria-hidden="true">→</span>
                    </Link>
                </TopBar>

                <main className={styles.main}>
                    <div className={styles.content}>
                        <PageHeader
                            title="Learning"
                            subtitle="Post notes on JavaScript concepts and share them with your learners."
                        />

                        <div className={styles.workspace}>
                            {/* LEFT: write a new note, or edit one */}
                            <div className={styles.formSlot}>
                                <MentorNoteForm
                                    key={noteToEdit?.id ?? "new"}
                                    note={noteToEdit}
                                    onSubmit={handleSubmit}
                                    onCancelEdit={() => setNoteToEdit(null)}
                                />
                            </div>

                            {/* RIGHT: everything already posted */}
                            <section aria-labelledby="posted-notes-heading">
                                <div className={styles.listHeader}>
                                    <h2 id="posted-notes-heading" className={styles.listHeading}>
                                        Posted notes
                                    </h2>

                                    <div className={styles.filters} role="group" aria-label="Filter notes by concept">
                                        {FILTERS.map((filter) => (
                                            <button
                                                key={filter}
                                                type="button"
                                                className={styles.filter}
                                                aria-pressed={activeFilter === filter}
                                                onClick={() => setActiveFilter(filter)}
                                            >
                                                {filter}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {visibleNotes.length ? (
                                    <ul className={styles.list}>
                                        {visibleNotes.map((note) => (
                                            <li key={note.id}>
                                                <MentorNoteCard
                                                    note={note}
                                                    onEdit={setNoteToEdit}
                                                    onDelete={setNoteToDelete}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className={styles.empty}>
                                        {search
                                            ? `No notes match "${query.trim()}".`
                                            : activeFilter === "All"
                                              ? "You haven't posted any notes yet. Write your first one on the left."
                                              : `No ${activeFilter} notes yet.`}
                                    </p>
                                )}
                            </section>
                        </div>
                    </div>
                </main>

                <ConfirmDialog
                    open={noteToDelete !== null}
                    title="Delete this note?"
                    message={
                        noteToDelete
                            ? `"${noteToDelete.title}" will be permanently deleted and learners will no longer see it. This can't be undone.`
                            : ""
                    }
                    confirmLabel="Delete"
                    onConfirm={confirmDelete}
                    onCancel={() => setNoteToDelete(null)}
                />
            </div>
        </div>
    );
};

export default MentorNotesPage;