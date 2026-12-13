// Figma plugin entry point.

import { importTokens } from "./importer/import-tokens";

figma.showUI(__html__, { width: 420, height: 340 });

// Large bundles arrive from the UI in ordered chunks; reassemble before import.
var chunkBuffer: { total: number; parts: string[]; received: number } | null =
  null;

figma.ui.onmessage = async function (t) {
  try {
    if (t && t.__irohaChunk) {
      var info = t.__irohaChunk;
      if (!chunkBuffer || chunkBuffer.total !== info.total) {
        chunkBuffer = { total: info.total, parts: [], received: 0 };
      }
      chunkBuffer.parts[info.index] = String(info.data || "");
      chunkBuffer.received++;
      if (chunkBuffer.received < chunkBuffer.total) return;
      var raw = chunkBuffer.parts.join("");
      chunkBuffer = null;
      t = JSON.parse(raw);
    }
    await importTokens(t);
    figma.notify("Design system imported ✓");
    figma.closePlugin();
  } catch (e: any) {
    chunkBuffer = null;
    figma.notify("Gagal: " + (e && e.message ? e.message : e), { error: true });
  }
};

// Exposed for the local mock harness; has no effect inside Figma.
(globalThis as any).__irohaImportTokens = importTokens;
