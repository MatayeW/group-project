import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import CodeEditor from "../../components/CodeEditor";

const LearnerCodeEnvironmentPage = () => {
    // links from the home page look like /code-env?question=22
    const [searchParams] = useSearchParams();
    const questionId = Number(searchParams.get("question"));

    return (
        <div className="layout">
            <Navbar />
            {/* the key makes the editor start fresh if the question in the link changes */}
            <CodeEditor key={questionId} startQuestionId={questionId} />
        </div>
    );
};

export default LearnerCodeEnvironmentPage;
