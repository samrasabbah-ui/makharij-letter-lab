import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LessonQuiz } from "./lesson-quiz";
import { LESSONS } from "@/lib/lessons";

afterEach(cleanup);

describe("lesson quiz interaction", () => {
  it("locks the first answer and requires an answer before advancing", () => {
    const lesson = LESSONS.find((item) => item.id === "definition");
    if (!lesson) throw new Error("Missing definition lesson");
    render(<LessonQuiz questions={lesson.quiz} />);
    const next = screen.getByRole("button", { name: "السؤال التالي" });
    expect(next).toBeDisabled();
    const options = within(screen.getByRole("group")).getAllByRole("button");
    const first = options[0];
    if (!first) throw new Error("Missing option");
    fireEvent.click(first);
    for (const option of options) expect(option).toBeDisabled();
    expect(next).toBeEnabled();
    fireEvent.click(next);
    expect(screen.getByRole("button", { name: "السؤال التالي" })).toBeDisabled();
    for (const option of within(screen.getByRole("group")).getAllByRole("button")) expect(option).toBeEnabled();
  });
});