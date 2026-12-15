import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./AnxietyScreening.module.css";

// GAD-7 generalised anxiety screening. Everything happens in the browser:
// answers live in component state only and are gone when the page is closed.

const TITLE = "გენერალიზებული შფოთვითი აშლილობის სკრინინგი GAD-7";

const PROMPT =
  "ბოლო 2 კვირის განმავლობაში რამდენად ხშირად შეგაწუხათ ქვემოთ ჩამოთვლილმა პრობლემებმა:";

const QUESTIONS = [
  "ნერვიულობა, შფოთვა, განცდა იმისა, რომ უკიდურესობამდე ხართ მისული - „წკიპზე ხართ“",
  "უუნარობა შეგეწყვიტათ ან გეკონტროლებინათ შფოთვა",
  "ზედმეტი ნერვიულობა სხვადასხვა საკითხებზე",
  "განტვირთვის/სიმშვიდის მოპოვების სირთულე",
  "ისეთი მოუსვენრობა, რომ ჭირს ერთ ადგილას ჯდომა",
  "ადვილად წყენა ან გაღიზიანებადობა",
  "შიში იმისა, რომ რაიმე საშინელება შეიძლება მოხდეს",
];

// The position of an option is its score: 0, 1, 2, 3.
const FREQUENCY = [
  "საერთოდ არა",
  "ზოგიერთ დღეებში",
  "უმეტესი დღის განმავლობაში",
  "თითქმის ყოველ დღე",
];

// Asked only when at least one answer scores 2 or more. It is not part of
// the total score.
const DIFFICULTY_QUESTION =
  "რამდენად გაართულა ამ პრობლემებმა სამუშაოს შესრულება, საშინაო საქმის კეთება ან სხვებთან ურთიერთობა?";

const DIFFICULTY = [
  "სრულებით არ გაართულა",
  "ერთგვარად გაართულა",
  "გაართულა",
  "ძალიან გაართულა",
];

const FOLLOW_UP_FROM = 2;
const MAX_SCORE = QUESTIONS.length * (FREQUENCY.length - 1);

// Score bands and their interpretation. The source lists "11–15" and
// "15 or more"; a score of exactly 15 is placed in the higher band.
const LEVELS = [
  {
    key: "minimal",
    from: 0,
    to: 5,
    title: "თქვენ გაქვთ შფოთვის მინიმალური დონე ან საერთოდ არ გაქვთ შფოთვა",
    text: "გილოცავთ და გირჩევთ, გაეცნოთ თვითზრუნვის განყოფილებას, სადაც შეგიძლიათ იპოვოთ სასარგებლო რჩევები, თუ როგორ გააუმჯობესოთ თქვენი ფსიქიკური კეთილდღეობა.",
  },
  {
    key: "mild",
    from: 6,
    to: 10,
    title: "თქვენ ავლენთ მსუბუქ ან საშუალო სიმძიმის შფოთვას",
    text: "გირჩევთ, გააგრძელოთ თქვენი ფსიქიკური ჯანმრთელობის მონიტორინგი (იხილეთ ნიშნები და სიმპტომების სექცია). ასევე შეგიძლიათ განიხილოთ პროფესიონალური ფსიქოლოგიური და ფსიქოთერაპიული კონსულტაცია. ასევე გირჩევთ, გადახედოთ თვითზრუნვის განყოფილებას, სადაც შეგიძლიათ იპოვოთ სასარგებლო რჩევები, თუ როგორ გააუმჯობესოთ თქვენი ფსიქიკური კეთილდღეობა.",
  },
  {
    key: "moderate",
    from: 11,
    to: 14,
    title: "თქვენ ავლენთ ზომიერ შფოთვას",
    text: "გირჩევთ, მიმართოთ პროფესიონალურ დახმარებას. აუცილებლად გააგრძელეთ თქვენი ფსიქიკური ჯანმრთელობის მონიტორინგი. ასევე გირჩევთ, გაეცნოთ თვითზრუნვის განყოფილებას, სადაც შეგიძლიათ იპოვოთ სასარგებლო რჩევები, თუ როგორ გააუმჯობესოთ თქვენი ფსიქიკური კეთილდღეობა.",
  },
  {
    key: "severe",
    from: 15,
    to: MAX_SCORE,
    title: "თქვენ ავლენთ ძლიერ შფოთვას",
    text: (
      <>
        გირჩევთ, <strong>რაც შეიძლება მალე</strong> მიმართოთ პროფესიონალურ
        დახმარებას (ფსიქოლოგი, ფსიქიატრი და ა.შ.), შემდგომი შეფასებისა და
        ჩარევის დაგეგმვისთვის.
      </>
    ),
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts from 0 up to the target once, when the component appears.
function useCountUp(target) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === 0 || prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }

    const duration = 900;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function Options({ labels, selected, labelledBy, onChoose }) {
  return (
    <div className={styles.options} role="radiogroup" aria-labelledby={labelledBy}>
      {labels.map((label, value) => (
        <button
          type="button"
          role="radio"
          aria-checked={selected === value}
          className={`${styles.option} ${
            selected === value ? styles.optionSelected : ""
          }`}
          style={{ "--order": value }}
          onClick={() => onChoose(value)}
          key={label}
        >
          <span className={styles.dot} aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  );
}

function Result({ score, difficulty, stepClass, headingRef, onBack, onRestart }) {
  const level = LEVELS.find((band) => score <= band.to);
  const shownScore = useCountUp(score);
  const [drawn, setDrawn] = useState(false);

  // The ring starts empty and fills to the score on the next frame.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const offset = drawn ? circumference * (1 - score / MAX_SCORE) : circumference;

  return (
    <div className={`${stepClass} ${styles.result} ${styles[level.key]}`}>
      <p className={styles.eyebrow}>შედეგის ინტერპრეტაცია</p>

      <div
        className={styles.gauge}
        role="img"
        aria-label={`ქულა: ${score} / ${MAX_SCORE}`}
      >
        <svg viewBox="0 0 176 176">
          <circle
            className={styles.ringTrack}
            cx="88"
            cy="88"
            r={radius}
            fill="none"
            strokeWidth="14"
          />
          <circle
            className={styles.ringValue}
            cx="88"
            cy="88"
            r={radius}
            fill="none"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className={styles.gaugeLabel} aria-hidden="true">
          <span className={styles.score}>{shownScore}</span>
          <span className={styles.scoreMax}>/ {MAX_SCORE}</span>
        </div>
      </div>

      <h2 className={styles.resultTitle} ref={headingRef} tabIndex={-1}>
        {level.title}
      </h2>
      <p className={styles.resultText}>{level.text}</p>

      <ul className={styles.scale} aria-hidden="true">
        {LEVELS.map((band) => (
          <li
            className={band.key === level.key ? styles.scaleActive : undefined}
            key={band.key}
          >
            {band.from}–{band.to}
          </li>
        ))}
      </ul>

      {difficulty !== null && (
        <p className={styles.recap}>
          {DIFFICULTY_QUESTION}
          <strong>{DIFFICULTY[difficulty]}</strong>
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.button} ${styles.ghost}`}
          onClick={onBack}
        >
          პასუხების შეცვლა
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.primary}`}
          onClick={onRestart}
        >
          თავიდან გავლა
        </button>
      </div>

      <Link className={styles.more} href="/psychoeducation/anxiety">
        შფოთვა და პანიკური შეტევები →
      </Link>
    </div>
  );
}

export default function AnxietyScreening() {
  const [answers, setAnswers] = useState(() => QUESTIONS.map(() => null));
  const [difficulty, setDifficulty] = useState(null);
  // "intro", a question index, "difficulty" or "result".
  const [step, setStep] = useState("intro");
  const [direction, setDirection] = useState("forward");

  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const isFirstRender = useRef(true);

  const needsFollowUp = answers.some(
    (answer) => answer !== null && answer >= FOLLOW_UP_FROM
  );
  const steps = [
    "intro",
    ...QUESTIONS.map((_, index) => index),
    ...(needsFollowUp ? ["difficulty"] : []),
    "result",
  ];
  const position = steps.indexOf(step);
  const questionCount = steps.length - 2;
  const progress = step === "result" ? 100 : ((position - 1) / questionCount) * 100;
  const score = answers.reduce((sum, answer) => sum + (answer ?? 0), 0);

  const go = (target, towards) => {
    setDirection(towards);
    setStep(target);
  };
  const next = () => go(steps[position + 1], "forward");
  const back = () => go(steps[position - 1], "back");
  const restart = () => {
    setAnswers(QUESTIONS.map(() => null));
    setDifficulty(null);
    go("intro", "back");
  };

  // Choosing an answer only marks it; the test moves on with the button.
  const chooseFrequency = (value) => {
    setAnswers((previous) =>
      previous.map((answer, index) => (index === step ? value : answer))
    );
  };

  // Forget the follow-up answer when the follow-up is no longer asked.
  useEffect(() => {
    if (!needsFollowUp && difficulty !== null) setDifficulty(null);
  }, [needsFollowUp, difficulty]);

  // After each move, put keyboard focus on the new heading and bring the
  // card back into view if it has scrolled under the sticky header.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 170) {
      card.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [step]);

  const stepClass = `${styles.step} ${direction === "back" ? styles.stepBack : ""}`;
  const isQuestion = typeof step === "number";

  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.card} ref={cardRef}>
          <div
            className={styles.progress}
            role="progressbar"
            aria-label="პროგრესი"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(Math.max(0, progress))}
          >
            <div
              className={styles.progressFill}
              style={{ width: `${Math.max(0, progress)}%` }}
            />
          </div>

          <div className={styles.body}>
            {step === "intro" && (
              <div className={`${stepClass} ${styles.intro}`} key="intro">
                <h2 className={styles.title} ref={headingRef} tabIndex={-1}>
                  {TITLE}
                </h2>
                <p className={styles.lead}>
                  ტესტი შედგება {QUESTIONS.length} მოკლე კითხვისგან და ბოლო 2
                  კვირის განმავლობაში თქვენს მდგომარეობას ეხება.
                </p>
                <span className={styles.meta}>{QUESTIONS.length} კითხვა</span>
                <button
                  type="button"
                  className={`${styles.button} ${styles.primary}`}
                  onClick={next}
                >
                  დაწყება
                </button>
                <p className={styles.notes}>
                  თქვენი პასუხები არსად ინახება. ეს სკრინინგის ინსტრუმენტია
                  და დიაგნოზს არ წარმოადგენს.
                </p>
              </div>
            )}

            {isQuestion && (
              <div className={stepClass} key={step}>
                <p className={styles.eyebrow}>
                  კითხვა {step + 1} / {QUESTIONS.length}
                </p>
                <p className={styles.prompt}>{PROMPT}</p>
                <h2
                  className={styles.question}
                  id="screening-question"
                  ref={headingRef}
                  tabIndex={-1}
                >
                  {QUESTIONS[step]}
                </h2>

                <Options
                  labels={FREQUENCY}
                  selected={answers[step]}
                  labelledBy="screening-question"
                  onChoose={chooseFrequency}
                />

                <div className={styles.nav}>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.ghost}`}
                    onClick={back}
                  >
                    უკან
                  </button>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.primary}`}
                    disabled={answers[step] === null}
                    onClick={next}
                  >
                    {steps[position + 1] === "result" ? "შედეგის ნახვა" : "შემდეგი"}
                  </button>
                </div>
              </div>
            )}

            {step === "difficulty" && (
              <div className={stepClass} key="difficulty">
                <p className={styles.eyebrow}>დამატებითი კითხვა</p>
                <h2
                  className={styles.question}
                  id="screening-question"
                  ref={headingRef}
                  tabIndex={-1}
                >
                  {DIFFICULTY_QUESTION}
                </h2>

                <Options
                  labels={DIFFICULTY}
                  selected={difficulty}
                  labelledBy="screening-question"
                  onChoose={setDifficulty}
                />

                <div className={styles.nav}>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.ghost}`}
                    onClick={back}
                  >
                    უკან
                  </button>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.primary}`}
                    disabled={difficulty === null}
                    onClick={next}
                  >
                    შედეგის ნახვა
                  </button>
                </div>
              </div>
            )}

            {step === "result" && (
              <Result
                key="result"
                score={score}
                difficulty={difficulty}
                stepClass={stepClass}
                headingRef={headingRef}
                onBack={back}
                onRestart={restart}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
