import { mobileUiLanguage } from "../../../packages/server-core/src/mobile-ui-copy";

const strings = {
  ja: {
    eyebrow: "IGNIS / バージョンの保護と移行",
    title: "すべて残して、あとから選ぶ",
    intro: "同じ名前でも、別々に作った文書は別物です。先にすべての版を別名で保存し、" +
      "内容を比べてから移行できます。元のファイルは自動で上書きしません。",
    stages: ["01 · 全版を保存", "02 · 比較", "03 · 決定"],
    count: (issues: number, saved: number) =>
      `${issues}件の確認待ち · ${saved}件を保護済み`,
    saveAll: "すべての版を保存",
    saving: "保存中…",
    initialStatus: "元の文書は変更しません。",
    saveProgress: "別名で保存し、サーバーの確認を待っています…",
    verified: "保存を確認しました。元の文書はそのままです。",
    missingCopies: (count: number) =>
      `${count}件はまだ保存できていません。保存済みの版は保持しています。`,
    noIssues: "確認が必要な文書はありません。",
    listLabel: "確認が必要な文書",
    savedEarlier: "別名の保護コピーがあります",
    preservedPair: "両方の版をサーバーに保存済み",
    preservedLocal: "端末側の版をサーバーに保存済み",
    savingItem: "保存・検証中…",
    needsAttention: "未完了：",
    savedHeading: "別々の名前で保存しました",
    openCopy: "開く",
    saveSelected: "この2つの版を保存",
    verifying: "両方の保存結果を検証しています…",
    original: "元の文書を開く",
    comparisonLabel: "文書のバージョン比較",
    localLabel: "この端末の原稿",
    remoteLabel: "サーバーの原稿",
    loading: "内容を読み込んでいます…",
    localUnavailable: "原稿のプレビューはありません。",
    serverUnavailable: "サーバー側の原稿がありません（またはバイナリファイルです）。",
    previewTruncated: "…プレビューはここまで。全文は保存済みファイルで確認できます。",
    previewFailure: "プレビューに失敗しましたが、元の原稿は保持されています。",
    finishNote: "両方の版を確認したら、元の名前をサーバー版へ切り替えられます。" +
      "端末側の原稿は別名で残ります。切り替える前に元のノートを閉じてください。",
    finish: "両方残して移行する",
    confirm: "確認：元の名前をサーバー版へ切り替える",
    back: "戻る",
    finishProgress: "保存内容と文書世代を再確認しています…",
    finished: "移行完了。両方の保護コピーは残しています。",
    finishNoteBoth: "両方の版を別名で保存済みです。どちらを元のファイル名の正本にするか選べます。選ばなかった版も別名コピーとして残ります。切り替える前に元のノートを閉じてください。",
    chooseCanonicalHeading: "正本として残す版を選択",
    finishLocal: "この端末版を正本にする",
    confirmLocal: "確認：この端末版を正本としてサーバーへ反映する",
    finishLocalProgress: "保存内容と世代を確認し、端末版を正本として反映しています…",
    finishedLocal: "この端末版を正本として反映しました。サーバー版の保護コピーも残しています。",
    finishServer: "サーバー版を正本にする",
    confirmServer: "確認：元の名前をサーバー版へ切り替える",
    finishKeepBoth: "両方残して解決済みにする",
    confirmKeepBoth: "確認：両方の保護コピーを残して要対応から外す",
    finishKeepBothProgress: "保護コピーを確認し、解決履歴へ移動しています…",
    finishedKeepBoth: "解決済みにしました。両方の保護コピーは解決履歴から確認できます。",
    tabPending: (count: number) => `要対応 (${count})`,
    tabHistory: (count: number) => `解決履歴 (${count})`,
    historyEmpty: "まだ解決履歴はありません。",
    historyActionLabel: (action: "keep-local" | "keep-server" | "keep-both" | "local-only") =>
      action === "keep-local" ? "この端末版を正本" :
      action === "keep-server" ? "サーバー版を正本" :
      action === "keep-both" ? "両方残して解決" :
      "この端末のみ保持",
    otherNotesSyncing: "未解決の保護は対象ファイルのみです。他のノートは通常どおり同期されます。",
    diffUnified: "Unified",
    diffSplit: "Split",
    diffChangesOnly: "差分のみ",
    diffFullFile: "全文",
    diffRemoteHeader: "サーバー版 (-)",
    diffLocalHeader: "この端末版 (+)",
    diffIdentical: "テキストの内容は同一です（世代・メタデータのみ異なります）。",
    diffTruncated: "ファイルが大きいため先頭1,500行の差分を表示しています。全文は保存済みコピーで確認できます。",
    diffHiddenLines: (count: number) => `⋯ 変更のない ${count} 行を省略 ⋯`,
    diffHunkCount: (count: number) => `${count} ハンク`,
    historyTitle: "サーバーの同期履歴を確認できません",
    recheckHistory: "履歴を再確認して同期を再開",
    recheckingHistory: "接続先の同期履歴を照合中…",
    historyRestored: "元の同期履歴を確認しました。同期を再開します。",
  },
  en: {
    eyebrow: "IGNIS / VERSION MIGRATION",
    title: "Keep every version. Decide when ready.",
    intro: "The same filename does not prove the same document. Save every version " +
      "under a distinct name before comparing. Originals are never overwritten automatically.",
    stages: ["01 · Preserve", "02 · Compare", "03 · Decide"],
    count: (issues: number, saved: number) =>
      `${issues} items to review · ${saved} saved version pairs`,
    saveAll: "Save all versions",
    saving: "Saving versions…",
    initialStatus: "Original files are unchanged.",
    saveProgress: "Saving separate copies and verifying server receipts…",
    verified: "Copies verified. Originals remain untouched.",
    missingCopies: (count: number) =>
      `${count} versions still need attention. Completed copies were kept.`,
    noIssues: "No unresolved migrations.",
    listLabel: "Files needing review",
    savedEarlier: "Saved copies available",
    preservedPair: "Both versions saved on server",
    preservedLocal: "Device version saved on server",
    savingItem: "Saving and verifying…",
    needsAttention: "Needs attention: ",
    savedHeading: "Saved as independent files",
    openCopy: "Open",
    saveSelected: "Save separate copies",
    verifying: "Verifying both server copies…",
    original: "Open original",
    comparisonLabel: "Version comparison",
    localLabel: "This device",
    remoteLabel: "Server original",
    loading: "Loading a read-only preview…",
    localUnavailable: "No local text preview available.",
    serverUnavailable: "No server text preview available (missing or binary).",
    previewTruncated: "…Preview truncated; complete versions are preserved.",
    previewFailure: "Preview unavailable. The original draft is still retained.",
    finishNote: "After comparing both copies, use the server version at the original " +
      "filename. The device version remains saved separately. Close the original note first.",
    finish: "Finish with both versions kept",
    confirm: "Confirm: use server version at original name",
    back: "Go back",
    finishProgress: "Rechecking saved bytes and document generation…",
    finished: "Migration completed. Both copies retained.",
    finishNoteBoth: "Both versions are saved separately. Choose which version becomes canonical at the original filename. The other version remains saved as a separate copy. Close the original note first.",
    chooseCanonicalHeading: "Choose the canonical version",
    finishLocal: "Keep this device version",
    confirmLocal: "Confirm: keep this device version as canonical",
    finishLocalProgress: "Verifying saved copies and publishing this device version…",
    finishedLocal: "This device version is now canonical. The server copy remains preserved.",
    finishServer: "Keep server version",
    confirmServer: "Confirm: use server version at original name",
    finishKeepBoth: "Keep both & mark resolved",
    confirmKeepBoth: "Confirm: keep both copies and clear from review list",
    finishKeepBothProgress: "Recording both copies in resolution history…",
    finishedKeepBoth: "Marked resolved. Both copies remain listed in Resolution History.",
    tabPending: (count: number) => `Pending (${count})`,
    tabHistory: (count: number) => `History (${count})`,
    historyEmpty: "No resolved items yet.",
    historyActionLabel: (action: "keep-local" | "keep-server" | "keep-both" | "local-only") =>
      action === "keep-local" ? "Kept device" :
      action === "keep-server" ? "Kept server" :
      action === "keep-both" ? "Kept both" :
      "Local-only",
    otherNotesSyncing: "Protection only applies to the listed files. Other notes continue syncing normally.",
    diffUnified: "Unified",
    diffSplit: "Split",
    diffChangesOnly: "Changes",
    diffFullFile: "Full",
    diffRemoteHeader: "Server (-)",
    diffLocalHeader: "This device (+)",
    diffIdentical: "Text contents are identical (only generation or metadata differs).",
    diffTruncated: "Large file: showing diff for the first 1,500 lines. Open the saved copies for the full text.",
    diffHiddenLines: (count: number) => `⋯ ${count} unchanged line${count === 1 ? "" : "s"} hidden ⋯`,
    diffHunkCount: (count: number) => `${count} hunk${count === 1 ? "" : "s"}`,
    historyTitle: "Server sync history is not verified",
    recheckHistory: "Recheck history and resume sync",
    recheckingHistory: "Comparing the original server history…",
    historyRestored: "Original server history verified. Sync is resuming.",
  }
} as const;

export function migrationUiCopy(language: "ja" | "en" = mobileUiLanguage()) {
  return strings[language];
}

export function migrationReason(reason: string, language: "ja" | "en" = mobileUiLanguage()): string {
  if (language === "en") return reason;
  if (/Existing on both devices/i.test(reason)) return "同じ名前の別文書があります";
  if (/Replaced document generation/i.test(reason)) return "文書の世代が変わっています";
  if (/Live editor blocked/i.test(reason)) return "編集中の履歴が異なるため、原稿を保護中";
  if (/Concurrent edit/i.test(reason)) return "変更が競合しています";
  if (/Server journal identity requires review/i.test(reason)) {
    return "接続先の同期履歴が以前の履歴と一致するか確認できません。端末の原稿は保持中です";
  }
  if (/Open editor has uncommitted or unverified text/i.test(reason)) {
    return "開いているノートに未保存の内容があります。保存後に再同期できます";
  }
  if (/Attachment exceeds preview size limit|Size limit/i.test(reason)) {
    return "ファイルが現在の転送上限（1件4MiB）を超えています。端末側のファイルは保持中です";
  }
  if (/Unsent (?:create|modify|rename|delete)/i.test(reason)) {
    return "サーバーの保存確認がまだありません。端末に変更を保持しています";
  }
  if (/Remote missing|Remote deleted/i.test(reason)) return "サーバー側で削除された可能性があります";
  return reason;
}
