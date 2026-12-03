import { useState } from "react";
import { ArrowLeft, Check, CircleHelp, RotateCcw, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LessonQuizQuestion } from "@/lib/lessons";
import { cn } from "@/lib/utils";

export function LessonQuiz({ questions }: { questions: LessonQuizQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const selected = answers[index];
  const answered = selected !== undefined;
  const score = answers.reduce((total, answer, i) => total + (answer === questions[i]?.correctIndex ? 1 : 0), 0);

  if (!question) return null;

  function restart() {
    setIndex(0);
    setAnswers([]);
    setFinished(false);
  }

  return (
    <section aria-labelledby="lesson-quiz-title" className="border-t border-border pt-6">
      <h2 id="lesson-quiz-title" className="mb-4 flex items-center gap-2 text-xl text-primary">
        <CircleHelp className="size-5" /> اختبار نهاية الدرس
      </h2>
      {finished ? (
        <div className="space-y-4 bg-primary-soft p-5 text-center" role="status">
          <Trophy className="mx-auto size-8 text-shafatan" />
          <h3 className="text-xl">{score === questions.length ? "أحسنت! أتقنت أسئلة الدرس" : "أكملت الاختبار"}</h3>
          <p className="text-lg font-semibold text-primary">
            نتيجتك: {score.toLocaleString("ar-EG")} من {questions.length.toLocaleString("ar-EG")}
          </p>
          {score < questions.length && <p className="text-sm text-muted-foreground">راجع النقاط التي أخطأت فيها ثم حاول مرة أخرى.</p>}
          <Button variant="outline" onClick={restart}><RotateCcw /> إعادة الاختبار</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">السؤال {(index + 1).toLocaleString("ar-EG")} من {questions.length.toLocaleString("ar-EG")}</p>
          <h3 className="text-lg leading-8">{question.prompt}</h3>
          <div className="grid gap-2" role="group" aria-label={question.prompt}>
            {question.options.map((option, i) => {
              const correct = answered && i === question.correctIndex;
              const wrong = answered && selected === i && !correct;
              return (
                <Button
                  key={option}
                  variant="outline"
                  disabled={answered}
                  aria-pressed={selected === i}
                  onClick={() => { if (!answered) setAnswers([...answers, i]); }}
                  className={cn(
                    "h-auto min-h-12 justify-start whitespace-normal rounded-lg px-4 py-3 text-start leading-7 disabled:opacity-100",
                    correct && "border-success bg-success-soft text-foreground",
                    wrong && "border-destructive bg-destructive-soft text-foreground",
                  )}
                >
                  <span className="grid size-5 shrink-0 place-items-center">
                    {correct ? <Check className="text-success" /> : wrong ? <X className="text-destructive" /> : <span className="size-4 rounded-full border border-border" />}
                  </span>
                  <span>{option}</span>
                </Button>
              );
            })}
          </div>
          {answered && (
            <div role="status" className="space-y-2 border-s-2 border-primary bg-primary-soft p-4">
              <p className="font-semibold text-primary">{selected === question.correctIndex ? "إجابة صحيحة، أحسنت!" : "ليست الإجابة الصحيحة"}</p>
              {selected !== question.correctIndex && <p className="text-sm leading-7">الإجابة الصحيحة: {question.options[question.correctIndex]}</p>}
              <p className="text-sm leading-7">{question.explanation}</p>
            </div>
          )}
          <div className="flex justify-end">
            <Button disabled={!answered} onClick={() => {
              if (!answered) return;
              if (index + 1 === questions.length) setFinished(true);
              else setIndex(index + 1);
            }}>
              {index + 1 === questions.length ? "عرض النتيجة" : "السؤال التالي"}<ArrowLeft />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}