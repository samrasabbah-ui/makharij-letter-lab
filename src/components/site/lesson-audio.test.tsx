import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LessonAudio, LessonText } from "./lesson-audio";
import { letterAudio } from "@/lib/letter-media";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("lesson recordings", () => {
  it("plays the requested recording, replaces it on another click, and stops on leaving", () => {
    const recordings: { url: string; play: ReturnType<typeof vi.fn>; pause: ReturnType<typeof vi.fn> }[] = [];
    vi.stubGlobal("Audio", class {
      play = vi.fn().mockResolvedValue(undefined);
      pause = vi.fn();
      constructor(public url: string) { recordings.push(this); }
    });
    const view = render(<LessonAudio><LessonText text="وسط الحلق: (العين، الحاء)" /></LessonAudio>);
    fireEvent.click(screen.getByRole("button", { name: "استمع إلى العين" }));
    expect(recordings[0]?.url).toBe(letterAudio("ayn"));
    expect(recordings[0]?.play).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "استمع إلى الحاء" }));
    expect(recordings[0]?.pause).toHaveBeenCalledOnce();
    expect(recordings[1]?.url).toBe(letterAudio("hha"));
    expect(recordings[1]?.play).toHaveBeenCalledOnce();
    view.unmount();
    expect(recordings[1]?.pause).toHaveBeenCalledOnce();
  });
  it("allows retrying when playback fails", async () => {
    const play = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue(undefined);
    vi.stubGlobal("Audio", class { play = play; pause = vi.fn(); });
    render(<LessonAudio><LessonText text="الضاد" /></LessonAudio>);
    fireEvent.click(screen.getByRole("button", { name: "استمع إلى الضاد" }));
    await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "استمع إلى الضاد" }));
    expect(play).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});