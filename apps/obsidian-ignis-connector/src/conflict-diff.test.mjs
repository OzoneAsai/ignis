import test from "node:test";
import assert from "node:assert/strict";
import { buildSplitRows, computeConflictDiff, computeInlineDiff } from "./conflict-diff.ts";

test("identical texts report zero diff and no hunks", () => {
  const diff = computeConflictDiff("alpha\nbeta\n", "alpha\nbeta\n");
  assert.equal(diff.stats.identical, true);
  assert.equal(diff.stats.additions, 0);
  assert.equal(diff.stats.deletions, 0);
  assert.equal(diff.stats.unchanged, 2);
  assert.equal(diff.hunks.length, 0);
});

test("single-line modification computes hunk header and inline word spans", () => {
  const diff = computeConflictDiff(
    "line 1\nhello world\nline 3\n",
    "line 1\nhello ignis\nline 3\n"
  );
  assert.equal(diff.stats.identical, false);
  assert.equal(diff.stats.deletions, 1);
  assert.equal(diff.stats.additions, 1);
  assert.equal(diff.hunks.length, 1);
  assert.equal(diff.hunks[0].header, "@@ -1,3 +1,3 @@");
  const delOp = diff.ops.find(op => op.kind === "del");
  const addOp = diff.ops.find(op => op.kind === "add");
  assert.ok(delOp?.inline?.some(s => s.kind === "del" && s.text === "world"));
  assert.ok(addOp?.inline?.some(s => s.kind === "add" && s.text === "ignis"));
});

test("Japanese inline diff highlights only modified characters", () => {
  const { oldSpans, newSpans } = computeInlineDiff(
    "本日はサーバー版を正本にする",
    "本日は端末版を正本にする"
  );
  assert.deepEqual(
    oldSpans.filter(s => s.kind === "del").map(s => s.text).join(""),
    "サーバー"
  );
  assert.deepEqual(
    newSpans.filter(s => s.kind === "add").map(s => s.text).join(""),
    "端末"
  );
});

test("distant changes split into separate hunks with hiddenBefore counts", () => {
  const base = Array.from({ length: 20 }, (_, i) => `row ${i + 1}`);
  const local = [...base];
  local[1] = "row 2 modified";
  local[18] = "row 19 modified";
  const diff = computeConflictDiff(base.join("\n"), local.join("\n"), 2);
  assert.equal(diff.hunks.length, 2);
  assert.equal(diff.hunks[0].hiddenBefore, 0);
  assert.ok(diff.hunks[1].hiddenBefore > 0);
});

test("buildSplitRows pairs deletions and additions side by side", () => {
  const diff = computeConflictDiff(
    "keep\nold 1\nold 2\ntail",
    "keep\nnew 1\ntail"
  );
  const split = buildSplitRows(diff.ops);
  assert.equal(split.length, 4);
  assert.equal(split[0].left?.kind, "equal");
  assert.equal(split[0].right?.kind, "equal");
  assert.equal(split[1].left?.text, "old 1");
  assert.equal(split[1].right?.text, "new 1");
  assert.equal(split[2].left?.text, "old 2");
  assert.equal(split[2].right, null);
  assert.equal(split[3].left?.text, "tail");
});

test("very large inputs truncate safely without crashing", () => {
  const bigA = Array.from({ length: 1600 }, (_, i) => `a${i}`).join("\n");
  const bigB = Array.from({ length: 1600 }, (_, i) => `b${i}`).join("\n");
  const diff = computeConflictDiff(bigA, bigB);
  assert.equal(diff.stats.truncated, true);
});
