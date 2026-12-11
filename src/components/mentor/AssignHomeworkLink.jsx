import { Link } from "react-router-dom";
import styles from "./AssignHomeworkLink.module.css";

// The dark "Assign homework →" button on the right of the mentor TopBar.
// Pass it to <TopBar> as a child, so every mentor page gets the same button.
const AssignHomeworkLink = () => (
    <Link to="/mentor-homework" className={styles.link}>
        Assign homework <span aria-hidden="true">→</span>
    </Link>
);

export default AssignHomeworkLink;