/** Teacher-provided recordings per letter id; letters without one fall back to the device voice. */
type Pointer = { url: string };
const audio = import.meta.glob<Pointer>("../assets/audio/*.mp3.asset.json", { eager: true, import: "default" });
const video = import.meta.glob<Pointer>("../assets/video/*.mp4.asset.json", { eager: true, import: "default" });
const byId = (m: Record<string, Pointer>) =>
  Object.fromEntries(Object.entries(m).map(([p, v]) => [p.split("/").pop()!.split(".")[0]!, v.url]));
const AUDIO = byId(audio);
const VIDEO = byId(video);
export const letterAudio = (id: string): string | undefined => AUDIO[id];
export const letterVideo = (id: string): string | undefined => VIDEO[id];
