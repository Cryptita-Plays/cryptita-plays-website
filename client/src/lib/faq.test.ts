import { describe, expect, it } from "vitest";
import { contactFaqItems, faqItems } from "./faq";

describe("contact FAQ preview", () => {
  it("keeps all seven questions in the full FAQ", () => {
    expect(faqItems).toHaveLength(7);
  });

  it("shows only the three contact-oriented questions", () => {
    expect(contactFaqItems.map(([question]) => question)).toEqual([
      "What is Cryptita Plays?",
      "Who are the programs for?",
      "How can my school or organization work with Cryptita Plays?",
    ]);
  });
});
