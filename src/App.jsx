import { useContext } from "react";
import { QuizContext } from "./contexts/QuizContext.jsx";

import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import Error from "./components/Error.jsx";
import StartScreen from "./components/StartScreen.jsx";
import Question from "./components/Question.jsx";
import NextButton from "./components/NextButton.jsx";
import Progress from "./components/Progress.jsx";
import FinishScreen from "./components/FinishScreen.jsx";

function App() {
  const { status } = useContext(QuizContext);

  return (
    <div className="app">
      <Header />

      <Main>
        {status === "error" && <Error />}
        {status === "ready" && <StartScreen />}
        {status === "active" && (
          <>
            <Progress />
            <Question />
            <NextButton />
          </>
        )}
        {status === "finished" && <FinishScreen />}
      </Main>
    </div>
  );
}

export default App;
