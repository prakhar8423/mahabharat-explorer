import { useCallback, useMemo, useState } from "react";
import { quizBank } from "@/data/quiz";

const QUESTION_COUNT = 10;

function pickQuestions() {
  const pool = [...quizBank];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, QUESTION_COUNT);
}

export function useQuiz() {
  const [questions, setQuestions] = useState(pickQuestions);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(false);

  const total = questions.length;
  const question = questions[current];

  const score = useMemo(
    () =>
      questions.reduce(
        (acc, q, idx) => acc + (answers[idx] === q.answer ? 1 : 0),
        0,
      ),
    [questions, answers],
  );

  const select = useCallback(
    (optionIndex) => {
      if (revealed) return;
      setSelected(optionIndex);
      setRevealed(true);
      setAnswers((prev) => ({ ...prev, [current]: optionIndex }));
    },
    [revealed, current],
  );

  const next = useCallback(() => {
    if (current + 1 >= total) {
      setCompleted(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
    setRevealed(false);
  }, [current, total]);

  const restart = useCallback(() => {
    setQuestions(pickQuestions());
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setRevealed(false);
    setCompleted(false);
  }, []);

  return {
    questions,
    question,
    current,
    total,
    selected,
    revealed,
    completed,
    score,
    answers,
    select,
    next,
    restart,
  };
}
