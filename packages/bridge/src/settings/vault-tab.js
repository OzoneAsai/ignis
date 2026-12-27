import { vaultService } from "@ignis/services";
import * as serverSettings from "./server-settings.js";
import { messageDefinition, blockDefinition } from "./settings-ui.js";

function settingDefinitions() {
  return [
    {
      type: "group",
      items: [
        messageDefinition(
          "Settings for the currently active vault. " +
            "These settings are not stored in the vault itself, unlike Obsidian's native settings; they apply to all browsers and devices that open this vault.",
        ),
      ],
    },
    { type: "group", items: [vaultSettingDefinition()] },
    {
      type: "group",
      heading: "Synced devices",
      items: [blockDefinition(addDevicesPanel)],
    },
  ];
}

function vaultSettingDefinition() {
  if (!serverSettings.get()) {
    return messageDefinition(
      serverSettings.loadFailed()
        ? "Failed to load server settings."
        : "Loading server settings...",
    );
  }

  return trustDefinition();
}

function getTrustedVaults() {
  return serverSettings.get().trustedVaults || [];
}

function trustDefinition() {
  return {
    name: "Always trust plugins for this vault",
    desc: "Enable community plugins for this vault in every browser that opens it, so the restricted-mode prompt does not appear on a new device or after clearing site data.",
    render: (setting) => {
      const vaultId = vaultService.getCurrentVaultId();

      setting.addToggle((toggle) => {
        toggle.setValue(getTrustedVaults().includes(vaultId));

        toggle.onChange(async (value) => {
          const trustedVaults = getTrustedVaults();

          if (value === trustedVaults.includes(vaultId)) {
            return;
          }

          const saved = await serverSettings.save({
            trustedVaults: value
              ? [...trustedVaults, vaultId]
              : trustedVaults.filter((id) => id !== vaultId),
          });

          if (!saved) {
            toggle.setValue(!value);
            return;
          }

          if (value) {
            vaultService.setVaultTrust(vaultId);
          }
        });
      });
    },
  };
}

function formatRelativeTime(ms) {
  const diff = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diff < 60) return `${diff}秒前`;
  if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
  return `${Math.floor(diff / 86400)}日前`;
}

function addDevicesPanel(containerEl) {
  const vaultId = vaultService.getCurrentVaultId();
  const encoded = encodeURIComponent(vaultId || "");
  const pageUrl = `/sync/devices/${encoded}`;
  const jsonUrl = `/sync/devices/${encoded}.json`;

  const wrap = containerEl.createDiv({ cls: "ignis-devices-settings-panel" });
  const header = wrap.createDiv();
  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.style.flexWrap = "wrap";
  header.style.gap = "8px";
  header.style.marginBottom = "10px";

  const summary = header.createSpan({ text: "Loading devices..." });
  summary.style.fontSize = "var(--font-ui-small)";
  summary.style.color = "var(--text-muted)";

  const actions = header.createDiv();
  actions.style.display = "flex";
  actions.style.gap = "8px";

  const refreshBtn = actions.createEl("button", { text: "Refresh" });
  refreshBtn.type = "button";
  const openLink = actions.createEl("a", {
    text: "Open page",
    href: pageUrl,
    attr: { target: "_blank", rel: "noopener noreferrer" },
  });
  openLink.style.fontSize = "var(--font-ui-small)";
  openLink.style.alignSelf = "center";

  const listEl = wrap.createDiv();
  listEl.style.display = "grid";
  listEl.style.gap = "6px";

  async function loadDevices() {
    summary.textContent = "Loading devices...";
    refreshBtn.disabled = true;
    try {
      const res = await fetch(jsonUrl, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const devices = Array.isArray(data.devices) ? data.devices : [];
      const active = devices.filter((d) => d.revokedAt === null).length;
      const revoked = devices.length - active;
      summary.textContent = `Active: ${active} · Revoked: ${revoked}`;
      listEl.empty();
      if (!devices.length) {
        const empty = listEl.createDiv({ text: "No enrolled devices yet." });
        empty.style.fontSize = "var(--font-ui-small)";
        empty.style.color = "var(--text-muted)";
        return;
      }
      for (const d of devices) {
        const row = listEl.createDiv();
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.flexWrap = "wrap";
        row.style.gap = "8px";
        row.style.padding = "8px 10px";
        row.style.borderRadius = "8px";
        row.style.border = "1px solid var(--background-modifier-border)";
        row.style.background = "var(--background-secondary)";

        const left = row.createDiv();
        const title = left.createEl("strong", { text: d.label || d.deviceId });
        title.style.fontSize = "var(--font-ui-small)";
        const sub = left.createDiv({
          text: `${d.revokedAt === null ? "Active" : "Revoked"} · ${String(d.deviceId || "").slice(0, 8)}…`,
        });
        sub.style.fontSize = "11px";
        sub.style.color = d.revokedAt === null ? "var(--text-muted)" : "var(--text-error)";

        const right = row.createDiv();
        right.style.textAlign = "right";
        right.style.fontSize = "12px";
        if (d.lastSeenAt) {
          const dt = right.createDiv({
            text: new Date(d.lastSeenAt).toLocaleString("ja-JP", { hour12: false }),
          });
          dt.style.fontVariantNumeric = "tabular-nums";
          const rel = right.createDiv({ text: formatRelativeTime(d.lastSeenAt) });
          rel.style.fontSize = "11px";
          rel.style.color = "var(--text-muted)";
        } else {
          const never = right.createDiv({ text: "Never" });
          never.style.color = "var(--text-faint)";
        }
      }
    } catch (err) {
      summary.textContent = "Could not load devices.";
      listEl.empty();
      const note = listEl.createDiv({
        text: err instanceof Error ? err.message : String(err),
      });
      note.style.fontSize = "var(--font-ui-small)";
      note.style.color = "var(--text-muted)";
    } finally {
      refreshBtn.disabled = false;
    }
  }

  refreshBtn.addEventListener("click", () => {
    void loadDevices();
  });
  void loadDevices();
}

export { settingDefinitions };
