<script lang="ts">
  import { onMount } from "svelte";
  import { json, jsonParseLinter } from "@codemirror/lang-json";
  import { linter } from "@codemirror/lint";
  import { EditorView, keymap } from "@codemirror/view";
  import { Prec } from "@codemirror/state";
  import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
  import { tags } from "@lezer/highlight";
  import CodeEditor from "./CodeEditor.svelte";

  type Indent = "2" | "4" | "tab";
  type Tab = "json" | "graphql";

  const STORAGE_KEY = "craftbyzen:json-editor";

  let value = $state("");
  let indent = $state<Indent>("2");
  let tab = $state<Tab>("json");
  let dragging = $state(false);
  let copied = $state(false);
  let loaded = false;

  // ---- Parsing & status ---------------------------------------------------

  type Parsed =
    | { kind: "empty" }
    | { kind: "ok"; data: unknown }
    | { kind: "error"; message: string; line?: number; col?: number };

  function locate(text: string, err: Error) {
    const msg = err.message;
    const lineCol = /line (\d+) column (\d+)/i.exec(msg);
    if (lineCol) return { line: +lineCol[1], col: +lineCol[2] };
    const pos = /position (\d+)/i.exec(msg);
    if (pos) {
      const before = text.slice(0, +pos[1]).split("\n");
      return { line: before.length, col: before[before.length - 1].length + 1 };
    }
    return {};
  }

  function cleanMessage(msg: string) {
    return msg
      .replace(/^JSON\.parse:\s*/i, "")
      .replace(/\s*\(line \d+ column \d+\)/i, "")
      .replace(/\s*(in JSON )?at (line \d+ column \d+|position \d+).*$/i, "")
      .replace(/ of the JSON data$/i, "");
  }

  const parsed: Parsed = $derived.by(() => {
    if (!value.trim()) return { kind: "empty" };
    try {
      return { kind: "ok", data: JSON.parse(value) };
    } catch (e) {
      const err = e as Error;
      return { kind: "error", message: cleanMessage(err.message), ...locate(value, err) };
    }
  });

  const summary = $derived.by(() => {
    if (parsed.kind !== "ok") return "";
    const d = parsed.data;
    if (Array.isArray(d)) return `array of ${d.length} item${d.length === 1 ? "" : "s"}`;
    if (d && typeof d === "object") {
      const n = Object.keys(d).length;
      return `object with ${n} key${n === 1 ? "" : "s"}`;
    }
    return d === null ? "null" : typeof d;
  });

  const graphqlQuery = $derived.by(() => {
    if (parsed.kind !== "ok") return "";
    const d = parsed.data as { query?: unknown } | null;
    return d && typeof d === "object" && typeof d.query === "string" ? d.query : "";
  });

  $effect(() => {
    if (!graphqlQuery && tab === "graphql") tab = "json";
  });

  // ---- Actions -------------------------------------------------------------

  const space = () => (indent === "tab" ? "\t" : Number(indent));

  function sortKeys(v: unknown): unknown {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === "object") {
      return Object.fromEntries(
        Object.keys(v)
          .sort((a, b) => a.localeCompare(b))
          .map((k) => [k, sortKeys((v as Record<string, unknown>)[k])]),
      );
    }
    return v;
  }

  function format() {
    if (parsed.kind === "ok") value = JSON.stringify(parsed.data, null, space());
  }
  function minify() {
    if (parsed.kind === "ok") value = JSON.stringify(parsed.data);
  }
  function sort() {
    if (parsed.kind === "ok") value = JSON.stringify(sortKeys(parsed.data), null, space());
  }
  function setIndent(next: Indent) {
    indent = next;
    format();
  }
  function clear() {
    value = "";
  }

  let copyTimer: ReturnType<typeof setTimeout>;
  async function copy() {
    const text = tab === "graphql" ? graphqlQuery : value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copied = false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  async function loadFile(file: File) {
    value = await file.text();
    tab = "json";
  }

  // ---- Editor extensions ---------------------------------------------------

  const highlight = HighlightStyle.define([
    { tag: tags.propertyName, color: "var(--je-key)" },
    { tag: tags.string, color: "var(--je-string)" },
    { tag: tags.number, color: "var(--je-number)" },
    { tag: [tags.bool, tags.null], color: "var(--je-keyword)" },
    {
      tag: [tags.separator, tags.squareBracket, tags.brace, tags.punctuation],
      color: "var(--je-punct)",
    },
  ]);

  const theme = EditorView.theme({
    "&": {
      backgroundColor: "transparent",
      color: "var(--je-fg)",
      fontSize: "0.875rem",
    },
    ".cm-scroller": {
      fontFamily:
        'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
      lineHeight: "1.65",
      minHeight: "18rem",
      maxHeight: "70vh",
    },
    ".cm-content": { caretColor: "var(--je-caret)", padding: "0.75rem 0" },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--je-caret)" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "var(--je-muted)",
      border: "none",
      borderRight: "1px solid var(--je-border)",
    },
    ".cm-activeLine": { backgroundColor: "var(--je-active)" },
    ".cm-activeLineGutter": {
      backgroundColor: "var(--je-active)",
      color: "var(--je-fg)",
    },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
      { backgroundColor: "var(--je-selection)" },
    ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
      backgroundColor: "var(--je-match)",
      outline: "none",
    },
    ".cm-placeholder": { color: "var(--je-muted)" },
    ".cm-foldPlaceholder": {
      backgroundColor: "var(--je-active)",
      border: "1px solid var(--je-border)",
      color: "var(--je-muted)",
    },
    ".cm-tooltip": {
      backgroundColor: "var(--je-panel)",
      border: "1px solid var(--je-border)",
      color: "var(--je-fg)",
      borderRadius: "0.375rem",
    },
    ".cm-panels": { backgroundColor: "var(--je-panel)", color: "var(--je-fg)" },
  });

  const extensions = [
    json(),
    linter(jsonParseLinter(), { delay: 300 }),
    syntaxHighlighting(highlight),
    theme,
    EditorView.lineWrapping,
    Prec.highest(
      keymap.of([
        {
          key: "Mod-Enter",
          run: () => {
            format();
            return true;
          },
        },
      ]),
    ),
    EditorView.domEventHandlers({
      drop(event) {
        const file = event.dataTransfer?.files?.[0];
        if (!file) return false;
        event.preventDefault();
        dragging = false;
        loadFile(file);
        return true;
      },
    }),
  ];

  // ---- GraphQL highlighting (shiki loaded only when needed) ----------------

  let highlighterPromise: Promise<import("shiki").Highlighter> | undefined;
  async function highlightGraphql(query: string) {
    highlighterPromise ??= import("shiki").then(({ createHighlighter }) =>
      createHighlighter({
        themes: ["github-light", "github-dark"],
        langs: ["graphql"],
      }),
    );
    const highlighter = await highlighterPromise;
    return highlighter.codeToHtml(query, {
      lang: "graphql",
      themes: { light: "github-light", dark: "github-dark" },
    });
  }
  const graphqlHtml = $derived(
    tab === "graphql" && graphqlQuery ? highlightGraphql(graphqlQuery) : null,
  );

  // ---- Persistence ---------------------------------------------------------

  onMount(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved) {
        value = typeof saved.value === "string" ? saved.value : "";
        if (["2", "4", "tab"].includes(saved.indent)) indent = saved.indent;
      }
    } catch {
      /* ignore bad or blocked storage */
    }
    loaded = true;
  });

  $effect(() => {
    const data = JSON.stringify({ value, indent });
    if (!loaded) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, data);
      } catch {
        /* storage full or blocked */
      }
    }, 400);
    return () => clearTimeout(t);
  });
</script>

<div
  class="je"
  class:je--dragging={dragging}
  role="group"
  aria-label="JSON editor"
  ondragenter={(e) => {
    if (e.dataTransfer?.types.includes("Files")) dragging = true;
  }}
  ondragleave={(e) => {
    if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
      dragging = false;
    }
  }}
  ondrop={() => (dragging = false)}
>
  <div class="je__bar">
    <div class="je__tabs" role="tablist" aria-label="View">
      <button
        role="tab"
        aria-selected={tab === "json"}
        class="je__tab"
        onclick={() => (tab = "json")}>JSON</button
      >
      <button
        role="tab"
        aria-selected={tab === "graphql"}
        class="je__tab"
        disabled={!graphqlQuery}
        title={graphqlQuery ? "Show the GraphQL query" : "Shown when the JSON has a \"query\" string"}
        onclick={() => (tab = "graphql")}>GraphQL</button
      >
    </div>
    <div class="je__group">
      <button class="je__btn" onclick={copy} disabled={!value}>
        {copied ? "Copied ✓" : "Copy"}
      </button>
      {#if tab === "json"}
        <button class="je__btn" onclick={clear} disabled={!value}>Clear</button>
      {/if}
    </div>
  </div>

  {#if tab === "json"}
    <div class="je__toolbar">
      <div class="je__group">
        <button
          class="je__btn je__btn--primary"
          onclick={format}
          disabled={parsed.kind !== "ok"}
          title="Format (⌘/Ctrl + Enter)">Format</button
        >
        <button class="je__btn" onclick={minify} disabled={parsed.kind !== "ok"}
          >Minify</button
        >
        <button class="je__btn" onclick={sort} disabled={parsed.kind !== "ok"}
          >Sort keys</button
        >
      </div>
      <div class="je__segmented" role="radiogroup" aria-label="Indent">
        <span class="je__label">Indent</span>
        {#each [["2", "2"], ["4", "4"], ["tab", "Tab"]] as [key, text] (key)}
          <button
            role="radio"
            aria-checked={indent === key}
            class="je__seg"
            onclick={() => setIndent(key as Indent)}>{text}</button
          >
        {/each}
      </div>
    </div>
  {/if}

  <div class="je__body" hidden={tab !== "json"}>
    <CodeEditor
      bind:value
      {extensions}
      label="JSON input"
      placeholder="Paste JSON here, or drop a .json file…"
    />
  </div>

  {#if tab === "graphql"}
    <div class="je__graphql">
      {#await graphqlHtml}
        <p class="je__muted">Highlighting…</p>
      {:then html}
        {@html html}
      {:catch}
        <pre>{graphqlQuery}</pre>
      {/await}
    </div>
  {/if}

  <div class="je__status" aria-live="polite">
    {#if parsed.kind === "empty"}
      <span class="je__muted">Paste or drop JSON to start</span>
    {:else if parsed.kind === "ok"}
      <span class="je__chip je__chip--ok">✓ Valid JSON</span>
      <span class="je__muted">{summary}</span>
    {:else}
      <span class="je__chip je__chip--error">✕ Invalid</span>
      <span class="je__error">
        {#if parsed.line}{`Line ${parsed.line}, col ${parsed.col}: `}{/if}{parsed.message}
      </span>
    {/if}
    <span class="je__hint">⌘/Ctrl + Enter to format · saved in this browser</span>
  </div>
</div>

<style>
  .je {
    --je-bg: #fffdfa;
    --je-panel: #f4efe8;
    --je-border: rgb(0 0 0 / 0.12);
    --je-fg: #1f2937;
    --je-muted: #6b7280;
    --je-caret: #7c3aed;
    --je-active: rgb(124 58 237 / 0.06);
    --je-selection: rgb(124 58 237 / 0.18);
    --je-match: rgb(124 58 237 / 0.18);
    --je-accent: #7c3aed;
    --je-accent-fg: #fff;
    --je-ok: #047857;
    --je-error: #b91c1c;
    --je-key: #7c3aed;
    --je-string: #047857;
    --je-number: #c2410c;
    --je-keyword: #2563eb;
    --je-punct: #64748b;

    background: var(--je-bg);
    border: 1px solid var(--je-border);
    border-radius: 0.75rem;
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
    color: var(--je-fg);
    font-family: "Brother 1816", Verdana, sans-serif;
    margin: 1.5rem 0;
    overflow: hidden;
    transition: box-shadow 150ms ease-out, border-color 150ms ease-out;
  }

  @media (prefers-color-scheme: dark) {
    .je {
      --je-bg: #252321;
      --je-panel: #2e2b28;
      --je-border: rgb(255 255 255 / 0.1);
      --je-fg: #e5e7eb;
      --je-muted: #9ca3af;
      --je-caret: #c4b5fd;
      --je-active: rgb(196 181 253 / 0.07);
      --je-selection: rgb(196 181 253 / 0.22);
      --je-match: rgb(196 181 253 / 0.22);
      --je-accent: #c4b5fd;
      --je-accent-fg: #1c1b1a;
      --je-ok: #6ee7b7;
      --je-error: #fca5a5;
      --je-key: #c4b5fd;
      --je-string: #6ee7b7;
      --je-number: #fdba74;
      --je-keyword: #93c5fd;
      --je-punct: #94a3b8;
    }
  }

  .je:focus-within {
    border-color: color-mix(in srgb, var(--je-accent) 45%, transparent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--je-accent) 15%, transparent);
  }

  .je--dragging {
    border-color: var(--je-accent);
    border-style: dashed;
  }

  .je__bar,
  .je__toolbar,
  .je__status {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
  }

  .je__bar {
    background: var(--je-panel);
    border-bottom: 1px solid var(--je-border);
  }

  .je__toolbar {
    border-bottom: 1px solid var(--je-border);
  }

  .je__status {
    background: var(--je-panel);
    border-top: 1px solid var(--je-border);
    font-size: 0.8rem;
    justify-content: flex-start;
    min-height: 2.5rem;
  }

  .je__group,
  .je__tabs,
  .je__segmented {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
  }

  button {
    font: inherit;
  }

  .je__tab {
    background: none;
    border: none;
    border-radius: 0.375rem;
    color: var(--je-muted);
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 0.3rem 0.65rem;
  }

  .je__tab[aria-selected="true"] {
    background: var(--je-bg);
    box-shadow: 0 0 0 1px var(--je-border);
    color: var(--je-fg);
  }

  .je__tab:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  .je__btn {
    background: var(--je-bg);
    border: 1px solid var(--je-border);
    border-radius: 0.375rem;
    color: var(--je-fg);
    cursor: pointer;
    font-size: 0.85rem;
    line-height: 1.2;
    padding: 0.4rem 0.75rem;
    transition: background-color 120ms, border-color 120ms, color 120ms;
  }

  .je__btn:hover:not(:disabled) {
    border-color: var(--je-accent);
    color: var(--je-accent);
  }

  .je__btn--primary {
    background: var(--je-accent);
    border-color: var(--je-accent);
    color: var(--je-accent-fg);
    font-weight: 600;
  }

  .je__btn--primary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--je-accent) 85%, black);
    color: var(--je-accent-fg);
  }

  .je__btn:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  .je__label {
    color: var(--je-muted);
    font-size: 0.8rem;
    margin-right: 0.25rem;
  }

  .je__segmented {
    gap: 0;
  }

  .je__seg {
    background: var(--je-bg);
    border: 1px solid var(--je-border);
    color: var(--je-muted);
    cursor: pointer;
    font-size: 0.8rem;
    margin-left: -1px;
    min-width: 2.5rem;
    padding: 0.35rem 0.6rem;
  }

  .je__seg:first-of-type {
    border-radius: 0.375rem 0 0 0.375rem;
  }

  .je__seg:last-of-type {
    border-radius: 0 0.375rem 0.375rem 0;
  }

  .je__seg[aria-checked="true"] {
    background: var(--je-panel);
    color: var(--je-fg);
    font-weight: 600;
  }

  .je button:focus-visible {
    outline: 2px solid var(--je-accent);
    outline-offset: 2px;
  }

  .je__body[hidden] {
    display: none;
  }

  .je__graphql {
    max-height: 70vh;
    min-height: 18rem;
    overflow: auto;
  }

  .je__graphql :global(pre) {
    background: transparent !important;
    border-radius: 0;
    font-size: 0.875rem;
    line-height: 1.65;
    margin: 0;
    padding: 0.75rem 1rem;
  }

  @media (prefers-color-scheme: dark) {
    .je__graphql :global(.shiki),
    .je__graphql :global(.shiki span) {
      color: var(--shiki-dark) !important;
    }
  }

  .je__muted {
    color: var(--je-muted);
  }

  .je__graphql > .je__muted {
    padding: 0.75rem 1rem;
  }

  .je__chip {
    border-radius: 9999px;
    font-weight: 600;
    padding: 0.1rem 0.55rem;
  }

  .je__chip--ok {
    background: color-mix(in srgb, var(--je-ok) 14%, transparent);
    color: var(--je-ok);
  }

  .je__chip--error {
    background: color-mix(in srgb, var(--je-error) 14%, transparent);
    color: var(--je-error);
  }

  .je__error {
    color: var(--je-error);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }

  .je__hint {
    color: var(--je-muted);
    margin-left: auto;
  }

  @media (max-width: 640px) {
    .je__hint {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .je,
    .je__btn {
      transition: none;
    }
  }
</style>
