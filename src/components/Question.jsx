import { useContext } from "react";
import { QuizContext } from "../contexts/QuizContext";

import Options from "./Options";

function Question() {
  const { index, questions } = useContext(QuizContext);
  const question = questions[index];

  return (
    <div>
      <h4>{question.question}</h4>
      <Options question={question} />
    </div>
  );
}

export default Question;
