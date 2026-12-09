<script lang="ts">
  // Thin Svelte 5 wrapper around a CodeMirror 6 editor.
  import { onDestroy, onMount } from "svelte";
  import { basicSetup } from "codemirror";
  import {
    EditorView,
    keymap,
    placeholder as placeholderExt,
  } from "@codemirror/view";
  import { Compartment, EditorState, type Extension } from "@codemirror/state";
  import { indentUnit, type LanguageSupport } from "@codemirror/language";
  import { indentWithTab } from "@codemirror/commands";

  interface Props {
    class?: string;
    value?: string;
    lang?: LanguageSupport;
    extensions?: Extension[];
    tabSize?: number;
    placeholder?: string;
    label?: string;
    onchange?: (value: string) => void;
  }

  let {
    class: classes = "",
    value = $bindable(""),
    lang,
    extensions = [],
    tabSize = 2,
    placeholder,
    label,
    onchange,
  }: Props = $props();

  let element: HTMLDivElement;
  let view: EditorView | undefined;
  const config = new Compartment();

  const configured = (): Extension[] => [
    indentUnit.of(" ".repeat(tabSize)),
    lang ?? [],
    placeholder ? placeholderExt(placeholder) : [],
    label ? EditorView.contentAttributes.of({ "aria-label": label }) : [],
    ...extensions,
  ];

  onMount(() => {
    view = new EditorView({
      parent: element,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          keymap.of([indentWithTab]),
          config.of(configured()),
          EditorView.updateListener.of((update) => {
            if (!update.docChanged) return;
            value = update.state.doc.toString();
            onchange?.(value);
          }),
        ],
      }),
    });
  });

  onDestroy(() => view?.destroy());

  // Push outside changes to `value` (e.g. Format, Clear) into the editor,
  // as a normal transaction so they can be undone.
  $effect(() => {
    const next = value;
    if (!view) return;
    const current = view.state.doc.toString();
    if (next !== current) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: next },
      });
    }
  });

  // Reconfigure when language, extensions or tab size change.
  $effect(() => {
    const ext = configured();
    view?.dispatch({ effects: config.reconfigure(ext) });
  });
</script>

<div class="codemirror-wrapper {classes}" bind:this={element}></div>

<style>
  .codemirror-wrapper :global(.cm-focused) {
    outline: none;
  }
</style>
