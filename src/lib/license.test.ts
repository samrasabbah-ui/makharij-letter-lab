import { describe, expect, it } from "vitest";

import { AUDIO_SOURCE, CODE_LICENSE, CONTENT_LICENSE, RESOURCE } from "./license";

describe("Open educational resource licensing", () => {
  it("uses the official CC BY-SA 4.0 license and all four required conditions", () => {
    expect(CONTENT_LICENSE.shortName).toBe("CC BY-SA 4.0");
    expect(CONTENT_LICENSE.url).toBe("https://creativecommons.org/licenses/by-sa/4.0/");
    expect(CONTENT_LICENSE.conditions).toHaveLength(4);
    expect(CONTENT_LICENSE.conditions[0]).toContain("سمراء صباح");
  });

  it("attributes the 2026 resource citation to سمراء صباح", () => {
    expect(RESOURCE.citation).toBe(
      "سمراء صباح. (2026). مورد مخارج الحروف التفاعلي – الصف التاسع. مورد تعليمي رقمي تفاعلي مفتوح، وفق رخصة المشاع الإبداعي CC BY-SA 4.0.",
    );
  });

  it("does not place third-party audio under the resource's open content license", () => {
    expect(AUDIO_SOURCE.coveredByContentLicense).toBe(false);
    expect(AUDIO_SOURCE.url).toBe("https://t.me/CollectionOfAriculationpoints");
  });

  it("does not claim the AGPL-licensed source repository is already published", () => {
    expect(CODE_LICENSE.shortName).toBe("AGPL-3.0");
    expect(CODE_LICENSE.repositoryPublished).toBe(false);
  });
});
