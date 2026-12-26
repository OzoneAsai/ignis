import { describe, expect, it } from "vitest";
import { buildSplitRows, computeConflictDiff, computeInlineDiff } from "./conflict-diff.ts";

describe("conflict-diff Git-like diff engine", () => {
  it("reports zero diff and no hunks for identical texts", () => {
    const diff = computeConflictDiff("alpha\nbeta\n", "alpha\nbeta\n");
    expect(diff.stats.identical).toBe(true);
    expect(diff.stats.additions).toBe(0);
    expect(diff.stats.deletions).toBe(0);
    expect(diff.stats.unchanged).toBe(2);
    expect(diff.hunks.length).toBe(0);
  });

  it("computes hunk header and inline word spans for single-line edits", () => {
    const diff = computeConflictDiff(
      "line 1\nhello world\nline 3\n",
      "line 1\nhello ignis\nline 3\n"
    );
    expect(diff.stats.identical).toBe(false);
    expect(diff.stats.deletions).toBe(1);
    expect(diff.stats.additions).toBe(1);
    expect(diff.hunks.length).toBe(1);
    expect(diff.hunks[0].header).toBe("@@ -1,3 +1,3 @@");
    const delOp = diff.ops.find(op => op.kind === "del");
    const addOp = diff.ops.find(op => op.kind === "add");
    expect(delOp?.inline?.some(s => s.kind === "del" && s.text === "world")).toBe(true);
    expect(addOp?.inline?.some(s => s.kind === "add" && s.text === "ignis")).toBe(true);
  });

  it("highlights only modified characters in Japanese inline diff", () => {
    const { oldSpans, newSpans } = computeInlineDiff(
      "本日はサーバー版を正本にする",
      "本日は端末版を正本にする"
    );
    expect(oldSpans.filter(s => s.kind === "del").map(s => s.text).join("")).toBe("サーバー");
    expect(newSpans.filter(s => s.kind === "add").map(s => s.text).join("")).toBe("端末");
  });

  it("splits distant changes into separate hunks with hiddenBefore counts", () => {
    const base = Array.from({ length: 20 }, (_, i) => `row ${i + 1}`);
    const local = [...base];
    local[1] = "row 2 modified";
    local[18] = "row 19 modified";
    const diff = computeConflictDiff(base.join("\n"), local.join("\n"), 2);
    expect(diff.hunks.length).toBe(2);
    expect(diff.hunks[0].hiddenBefore).toBe(0);
    expect(diff.hunks[1].hiddenBefore).toBeGreaterThan(0);
  });

  it("pairs deletions and additions side by side in split rows", () => {
    const diff = computeConflictDiff(
      "keep\nold 1\nold 2\ntail",
      "keep\nnew 1\ntail"
    );
    const split = buildSplitRows(diff.ops);
    expect(split.length).toBe(4);
    expect(split[0].left?.kind).toBe("equal");
    expect(split[0].right?.kind).toBe("equal");
    expect(split[1].left?.text).toBe("old 1");
    expect(split[1].right?.text).toBe("new 1");
    expect(split[2].left?.text).toBe("old 2");
    expect(split[2].right).toBeNull();
    expect(split[3].left?.text).toBe("tail");
  });

  it("truncates safely on very large inputs without crashing", () => {
    const bigA = Array.from({ length: 1600 }, (_, i) => `a${i}`).join("\n");
    const bigB = Array.from({ length: 1600 }, (_, i) => `b${i}`).join("\n");
    const diff = computeConflictDiff(bigA, bigB);
    expect(diff.stats.truncated).toBe(true);
  });
});
