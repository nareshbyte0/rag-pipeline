import { describe, expect, it } from "vitest";
import { buildContext } from "../src/basic-rag/buildContext.js";
import { chunkDocument } from "../src/basic-rag/chunkDocument.js";
import { DOCUMENT_PATHS } from "../src/basic-rag/config.js";
import { retrieveBM25 } from "../src/basic-rag/retrieveBM25.js";
import { rrf } from "../src/basic-rag/rrf.js";
import { tokenizeText } from "../src/basic-rag/tokenizeText.js";

describe("basic-rag helpers", () => {
  it("splits documents into trimmed, non-empty paragraphs", () => {
    expect(chunkDocument("  First paragraph. \r\n\r\nSecond paragraph.\n\n"))
      .toEqual(["First paragraph.", "Second paragraph."]);
  });

  it("tokenizes case-insensitively and ignores punctuation", () => {
    expect(tokenizeText("Virat Kohli, scored 100!")).toEqual([
      "virat",
      "kohli",
      "scored",
      "100",
    ]);
  });

  it("formats retrieved chunks with their source metadata", () => {
    expect(
      buildContext([
        {
          payload: {
            text: "Virat Kohli is a cricketer.",
            filePath: "virat.txt",
            paragraphIndex: 1,
          },
        },
      ]),
    ).toContain("File: virat.txt -  Pragraph 1");
  });

  it("fuses ranked results and keeps the highest-scoring unique chunks", () => {
    const first = { filePath: "virat.txt", paragraphIndex: 1 };
    const second = { filePath: "sam.txt", paragraphIndex: 1 };
    const results = rrf(
      [
        [{ payload: first }, { payload: second }],
        [{ payload: first }],
      ],
      1,
    );

    expect(results).toHaveLength(1);
    expect(results[0].payload).toEqual(first);
  });
});

describe("BM25 retrieval", () => {
  it("returns the most relevant configured document chunk", async () => {
    const results = await retrieveBM25("Virat Kohli");

    expect(DOCUMENT_PATHS).toHaveLength(5);
    expect(results.length).toBeGreaterThan(0);
    expect(results.length).toBeLessThanOrEqual(7);
    expect(results[0].payload.filePath).toMatch(/[\\/]virat\.txt$/);
    expect(results[0].score).toBeGreaterThan(0);
  });

  it("returns no results for a query with no matching terms", async () => {
    await expect(retrieveBM25("xyzzyquux")).resolves.toEqual([]);
  });
});
