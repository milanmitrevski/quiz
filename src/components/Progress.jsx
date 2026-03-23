import { useContext } from "react";
import { QuizContext } from "../contexts/QuizContext";

function Progress() {
  const { numQuestions, index, points, maxPossiblePoints } =
    useContext(QuizContext);

  return (
    <header className="progress">
      <progress max={numQuestions} value={index} />

      <p>
        Question <strong>{index + 1}</strong> / {numQuestions}
      </p>

      <p>
        <strong>{points}</strong> / {maxPossiblePoints}
      </p>
    </header>
  );
}

export default Progress;
