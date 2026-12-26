// Pure, zero-dependency Git-like diff engine for conflict review.
// Convention: "remote" (server original) is the old/base side (-),
// "local" (this device) is the new side (+).

export type InlineSpan = {
  kind: "equal" | "del" | "add";
  text: string;
};

export type DiffOp = {
  kind: "equal" | "del" | "add";
  text: string;
  oldLine: number | null;
  newLine: number | null;
  inline?: InlineSpan[];
};

export type DiffHunk = {
  header: string;
  oldStart: number;
  oldCount: number;
  newStart: number;
  newCount: number;
  lines: DiffOp[];
  hiddenBefore: number;
};

export type SplitRow = {
  left: DiffOp | null;
  right: DiffOp | null;
};

export type DiffStats = {
  additions: number;
  deletions: number;
  unchanged: number;
  hunks: number;
  identical: boolean;
  truncated: boolean;
};

export type ConflictDiff = {
  ops: DiffOp[];
  hunks: DiffHunk[];
  stats: DiffStats;
};

const MAX_LCS_CELLS = 300_000;
const MAX_DIFF_LINES = 1500;
const MAX_INLINE_CHARS = 400;

export function splitLines(text: string): string[] {
  if (text === "") return [];
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = normalized.split("\n");
  // Drop a single trailing empty element only when text ends with \n so
  // "a\nb\n" represents 2 lines ("a", "b") like git diff.
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines;
}

function lcsOps<T>(a: T[], b: T[]): Array<{ kind: "equal" | "del" | "add"; aIdx?: number; bIdx?: number }> {
  const m = a.length;
  const n = b.length;
  if (m === 0 && n === 0) return [];
  if (m === 0) return b.map((_, bIdx) => ({ kind: "add" as const, bIdx }));
  if (n === 0) return a.map((_, aIdx) => ({ kind: "del" as const, aIdx }));

  // Trim common prefix and suffix to keep the DP matrix minimal.
  let prefix = 0;
  while (prefix < m && prefix < n && a[prefix] === b[prefix]) prefix++;
  let suffix = 0;
  while (suffix < m - prefix && suffix < n - prefix && a[m - 1 - suffix] === b[n - 1 - suffix]) {
    suffix++;
  }

  const midA = a.slice(prefix, m - suffix);
  const midB = b.slice(prefix, n - suffix);
  const mm = midA.length;
  const mn = midB.length;

  const result: Array<{ kind: "equal" | "del" | "add"; aIdx?: number; bIdx?: number }> = [];
  for (let i = 0; i < prefix; i++) result.push({ kind: "equal", aIdx: i, bIdx: i });

  if (mm === 0) {
    for (let j = 0; j < mn; j++) result.push({ kind: "add", bIdx: prefix + j });
  } else if (mn === 0) {
    for (let i = 0; i < mm; i++) result.push({ kind: "del", aIdx: prefix + i });
  } else if (mm * mn > MAX_LCS_CELLS) {
    // Fallback for huge files: emit changed middle cleanly without OOM/freeze.
    for (let i = 0; i < mm; i++) result.push({ kind: "del", aIdx: prefix + i });
    for (let j = 0; j < mn; j++) result.push({ kind: "add", bIdx: prefix + j });
  } else {
    const dp = new Int32Array((mm + 1) * (mn + 1));
    const width = mn + 1;
    for (let i = mm - 1; i >= 0; i--) {
      for (let j = mn - 1; j >= 0; j--) {
        if (midA[i] === midB[j]) {
          dp[i * width + j] = dp[(i + 1) * width + (j + 1)] + 1;
        } else {
          const down = dp[(i + 1) * width + j];
          const right = dp[i * width + (j + 1)];
          dp[i * width + j] = down >= right ? down : right;
        }
      }
    }
    let i = 0;
    let j = 0;
    while (i < mm && j < mn) {
      if (midA[i] === midB[j]) {
        result.push({ kind: "equal", aIdx: prefix + i, bIdx: prefix + j });
        i++;
        j++;
      } else if (dp[(i + 1) * width + j] >= dp[i * width + (j + 1)]) {
        result.push({ kind: "del", aIdx: prefix + i });
        i++;
      } else {
        result.push({ kind: "add", bIdx: prefix + j });
        j++;
      }
    }
    while (i < mm) {
      result.push({ kind: "del", aIdx: prefix + i });
      i++;
    }
    while (j < mn) {
      result.push({ kind: "add", bIdx: prefix + j });
      j++;
    }
  }

  for (let s = 0; s < suffix; s++) {
    result.push({ kind: "equal", aIdx: m - suffix + s, bIdx: n - suffix + s });
  }
  return result;
}

function tokenizeInline(line: string): string[] {
  // Split into words, punctuation, whitespace, or CJK characters so both
  // Japanese and English edits highlight cleanly.
  const tokens = line.match(/(\s+|[A-Za-z0-9_]+|[^\sA-Za-z0-9_])/g);
  return tokens || [];
}

function coalesceSpans(spans: InlineSpan[]): InlineSpan[] {
  const out: InlineSpan[] = [];
  for (const span of spans) {
    if (!span.text) continue;
    const prev = out[out.length - 1];
    if (prev && prev.kind === span.kind) prev.text += span.text;
    else out.push({ ...span });
  }
  return out;
}

export function computeInlineDiff(
  oldLine: string, newLine: string
): { oldSpans: InlineSpan[]; newSpans: InlineSpan[] } {
  if (oldLine === newLine) {
    return {
      oldSpans: [{ kind: "equal", text: oldLine }],
      newSpans: [{ kind: "equal", text: newLine }],
    };
  }
  if (oldLine.length > MAX_INLINE_CHARS || newLine.length > MAX_INLINE_CHARS) {
    return {
      oldSpans: [{ kind: "del", text: oldLine }],
      newSpans: [{ kind: "add", text: newLine }],
    };
  }
  const a = tokenizeInline(oldLine);
  const b = tokenizeInline(newLine);
  if (a.length * b.length > 40_000) {
    return {
      oldSpans: [{ kind: "del", text: oldLine }],
      newSpans: [{ kind: "add", text: newLine }],
    };
  }
  const ops = lcsOps(a, b);
  const oldSpans: InlineSpan[] = [];
  const newSpans: InlineSpan[] = [];
  for (const op of ops) {
    if (op.kind === "equal") {
      oldSpans.push({ kind: "equal", text: a[op.aIdx!] });
      newSpans.push({ kind: "equal", text: b[op.bIdx!] });
    } else if (op.kind === "del") {
      oldSpans.push({ kind: "del", text: a[op.aIdx!] });
    } else {
      newSpans.push({ kind: "add", text: b[op.bIdx!] });
    }
  }
  return {
    oldSpans: coalesceSpans(oldSpans),
    newSpans: coalesceSpans(newSpans),
  };
}

function attachInlineDiffs(ops: DiffOp[]): void {
  let i = 0;
  while (i < ops.length) {
    if (ops[i].kind !== "del") {
      i++;
      continue;
    }
    const delStart = i;
    while (i < ops.length && ops[i].kind === "del") i++;
    const addStart = i;
    while (i < ops.length && ops[i].kind === "add") i++;
    const delCount = addStart - delStart;
    const addCount = i - addStart;
    const pairs = Math.min(delCount, addCount);
    for (let k = 0; k < pairs; k++) {
      const delOp = ops[delStart + k];
      const addOp = ops[addStart + k];
      const { oldSpans, newSpans } = computeInlineDiff(delOp.text, addOp.text);
      delOp.inline = oldSpans;
      addOp.inline = newSpans;
    }
  }
}

function buildHunks(ops: DiffOp[], contextLines: number): DiffHunk[] {
  if (ops.length === 0) return [];
  const changeIndices: number[] = [];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i].kind !== "equal") changeIndices.push(i);
  }
  if (changeIndices.length === 0) return [];

  const ranges: Array<{ start: number; end: number }> = [];
  for (const idx of changeIndices) {
    const start = Math.max(0, idx - contextLines);
    const end = Math.min(ops.length - 1, idx + contextLines);
    const prev = ranges[ranges.length - 1];
    if (prev && start <= prev.end + 1) {
      prev.end = Math.max(prev.end, end);
    } else {
      ranges.push({ start, end });
    }
  }

  let prevEnd = -1;
  return ranges.map(range => {
    const lines = ops.slice(range.start, range.end + 1);
    const firstOld = lines.find(l => l.oldLine !== null)?.oldLine ?? 1;
    const firstNew = lines.find(l => l.newLine !== null)?.newLine ?? 1;
    const oldCount = lines.filter(l => l.oldLine !== null).length;
    const newCount = lines.filter(l => l.newLine !== null).length;
    const oldStart = oldCount === 0 ? Math.max(0, firstOld - 1) : firstOld;
    const newStart = newCount === 0 ? Math.max(0, firstNew - 1) : firstNew;
    const hiddenBefore = range.start - (prevEnd + 1);
    prevEnd = range.end;
    return {
      header: `@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`,
      oldStart,
      oldCount,
      newStart,
      newCount,
      lines,
      hiddenBefore,
    };
  });
}

export function buildSplitRows(ops: DiffOp[]): SplitRow[] {
  const rows: SplitRow[] = [];
  let i = 0;
  while (i < ops.length) {
    const op = ops[i];
    if (op.kind === "equal") {
      rows.push({ left: op, right: op });
      i++;
      continue;
    }
    const dels: DiffOp[] = [];
    const adds: DiffOp[] = [];
    while (i < ops.length && ops[i].kind === "del") {
      dels.push(ops[i]);
      i++;
    }
    while (i < ops.length && ops[i].kind === "add") {
      adds.push(ops[i]);
      i++;
    }
    const maxLen = Math.max(dels.length, adds.length);
    for (let k = 0; k < maxLen; k++) {
      rows.push({
        left: k < dels.length ? dels[k] : null,
        right: k < adds.length ? adds[k] : null,
      });
    }
  }
  return rows;
}

export function computeConflictDiff(
  remoteText: string, localText: string, contextLines = 3
): ConflictDiff {
  const remoteRaw = splitLines(remoteText);
  const localRaw = splitLines(localText);
  const truncated = remoteRaw.length > MAX_DIFF_LINES || localRaw.length > MAX_DIFF_LINES;
  const remoteLines = truncated ? remoteRaw.slice(0, MAX_DIFF_LINES) : remoteRaw;
  const localLines = truncated ? localRaw.slice(0, MAX_DIFF_LINES) : localRaw;

  const raw = lcsOps(remoteLines, localLines);
  const ops: DiffOp[] = [];
  let oldLine = 1;
  let newLine = 1;
  let additions = 0;
  let deletions = 0;
  let unchanged = 0;

  for (const step of raw) {
    if (step.kind === "equal") {
      ops.push({ kind: "equal", text: remoteLines[step.aIdx!], oldLine, newLine });
      oldLine++;
      newLine++;
      unchanged++;
    } else if (step.kind === "del") {
      ops.push({ kind: "del", text: remoteLines[step.aIdx!], oldLine, newLine: null });
      oldLine++;
      deletions++;
    } else {
      ops.push({ kind: "add", text: localLines[step.bIdx!], oldLine: null, newLine });
      newLine++;
      additions++;
    }
  }

  attachInlineDiffs(ops);
  const hunks = buildHunks(ops, Math.max(0, contextLines));
  return {
    ops,
    hunks,
    stats: {
      additions,
      deletions,
      unchanged,
      hunks: hunks.length,
      identical: !truncated && additions === 0 && deletions === 0,
      truncated,
    },
  };
}
