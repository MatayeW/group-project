import shared from "../learnerHome/learnerHome.module.css";

// The dark welcome panel at the top of the mentor home page.
const ClassHero = ({ mentor, updatedAt, learnerCount, onlineCount, needHelpCount, averageXp }) => (
    <section className={shared.hero}>
        <p className={shared.eyebrow}>
            {mentor.cohort} · {mentor.role} · Updated {updatedAt}
        </p>
        <h1 className={shared.heroTitle}>Class overview</h1>
        <p>See how the class is doing, who needs help, and who has handed in this week's homework.</p>

        <div className={shared.heroPills}>
            <span className={shared.heroPill}>
                Learners <b className={shared.num}>{learnerCount}</b>
            </span>
            <span className={shared.heroPill}>
                Online now <b className={shared.num}>{onlineCount}</b>
            </span>
            <span className={shared.heroPill}>
                Need help <b className={shared.num}>{needHelpCount}</b>
            </span>
            <span className={shared.heroPill}>
                Avg XP <b className={shared.num}>{averageXp.toLocaleString("en-ZA")}</b>
            </span>
        </div>
    </section>
);

export default ClassHero;
