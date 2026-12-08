import styles from "./learnerHome.module.css";

// The dark welcome panel at the top of the home page.
const HomeHero = ({ user, yearCompleted, yearTotal, focusConcept, homeworkDone, homeworkTotal }) => {
    const firstName = user.name.split(" ")[0];

    return (
        <section className={styles.hero}>
            <p className={styles.eyebrow}>
                Cohort 51 · {user.role} · Rank {user.rank} · {user.xp} XP
            </p>
            <h1 className={styles.heroTitle}>Welcome back, {firstName}</h1>
            <p>Finish the year questions to be ready for employment assessments.</p>

            <div className={styles.heroPills}>
                <span className={styles.heroPill}>
                    Year <b className={styles.num}>{yearCompleted} of {yearTotal}</b>
                </span>
                {focusConcept && (
                    <span className={styles.heroPill}>
                        {focusConcept.name} <b className={styles.num}>{focusConcept.percent}%</b>
                    </span>
                )}
                <span className={styles.heroPill}>
                    Homework <b className={styles.num}>{homeworkDone} of {homeworkTotal}</b>
                </span>
            </div>
        </section>
    );
};

export default HomeHero;
