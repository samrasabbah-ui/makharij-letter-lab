import { describe, expect, it } from "vitest";
import { letterAudio } from "./letter-media";

describe("uploaded letter recordings", () => {
  it.each([
    "tta", "ta", "lam", "dad", "shin", "ya", "jim", "kaf", "qaf",
    "kha", "hha", "ayn", "ha", "hamza", "ya-madd", "waw-madd", "alif",
    "dal", "dhal", "nun", "ra", "sad", "sin", "tha", "zay", "zza",
  ])("resolves the recording for %s", (id) => {
    expect(letterAudio(id)).toMatch(new RegExp(`/__l5e/assets-v1/[^/]+/(makhraj_)?${id}\\.mp3$`));
  });

  it("leaves unprovided letters on the existing fallback", () => {
    expect(letterAudio("ghayn")).toBeUndefined();
    expect(letterAudio("ba")).toBeUndefined();
    expect(letterAudio("mim")).toBeUndefined();
    expect(letterAudio("fa")).toBeUndefined();
    expect(letterAudio("waw")).toBeUndefined();
  });
});