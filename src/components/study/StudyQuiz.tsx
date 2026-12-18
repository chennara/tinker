import { useId, useLayoutEffect, useRef, useState } from 'react';
import study from './Study.module.css';
import styles from './StudyQuiz.module.css';

export interface StudyQuestion {
  prompt: string;
  answers: readonly string[];
  correctAnswer: number;
  explanation: string;
}

export function StudyQuiz({ questions }: { questions: readonly StudyQuestion[] }) {
  const titleId = useId();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);
  const firstAnswer = useRef<HTMLButtonElement>(null);
  const shouldFocusAnswer = useRef(false);
  const complete = questionIndex === questions.length;
  const question = questions[questionIndex];

  useLayoutEffect(() => {
    if (selectedAnswer !== null) nextButton.current?.focus();
    else if (shouldFocusAnswer.current) {
      firstAnswer.current?.focus();
      shouldFocusAnswer.current = false;
    }
  }, [selectedAnswer, questionIndex]);

  function advance() {
    if (complete) setScore(0);
    setQuestionIndex(complete ? 0 : questionIndex + 1);
    setSelectedAnswer(null);
    shouldFocusAnswer.current = true;
  }

  return <section className={styles.quiz} aria-labelledby={titleId}>
    <p className={study.sectionNumber}>Practice / 01</p>
    <h2 id={titleId}>Check what you noticed</h2>
    <p className={styles.progress}>{complete
      ? `Practice complete · ${score} of ${questions.length} correct`
      : `Question ${questionIndex + 1} of ${questions.length}`}</p>
    {question && <fieldset className={styles.question}>
      <legend>{question.prompt}</legend>
      <div className={styles.answers}>{question.answers.map((answer, index) => <button
        key={index}
        ref={index === 0 ? firstAnswer : undefined}
        type="button"
        className={`${study.textButton} ${selectedAnswer !== null && index === question.correctAnswer ? styles.correct : ''} ${selectedAnswer === index && index !== question.correctAnswer ? styles.incorrect : ''}`}
        disabled={selectedAnswer !== null}
        onClick={() => {
          setSelectedAnswer(index);
          if (index === question.correctAnswer) setScore(score + 1);
        }}
      >{answer}</button>)}</div>
    </fieldset>}
    <p className={styles.feedback} aria-live="polite">{complete
      ? 'Try the drawing again to check anything that surprised you.'
      : selectedAnswer !== null && question
        ? `${selectedAnswer === question.correctAnswer ? 'That’s right.' : 'Take another look.'} ${question.explanation}`
        : ''}</p>
    {(complete || selectedAnswer !== null) && <button ref={nextButton} className={study.textButton} type="button" onClick={advance}>
      {complete ? 'Practice again' : questionIndex === questions.length - 1 ? 'See results' : 'Next question'}
    </button>}
  </section>;
}
