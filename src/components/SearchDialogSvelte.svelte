<script lang="ts">
  import { onMount } from 'svelte';
  import * as Dialog from './ui/dialog/index.js';
  import { mountPagefind } from '../utils/pagefind';

  let { searchId = 'search' }: { searchId?: string } = $props();

  let isOpen = $state(false);

  // ⌘/ (or Ctrl+/) toggles the dialog.
  function handleKeydown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key === '/') {
      event.preventDefault();
      isOpen = !isOpen;
    }
  }

  // Mount Pagefind once the container is in the DOM. The dialog content
  // mounts after `isOpen` flips, so this can't run from an effect on `isOpen`.
  function pagefindContainer(node: HTMLElement) {
    mountPagefind(node, { autofocus: true });

    // Close the dialog after following a result.
    const closeOnLink = (event: Event) => {
      if ((event.target as HTMLElement | null)?.closest('a')) {
        setTimeout(() => (isOpen = false), 100);
      }
    };
    node.addEventListener('click', closeOnLink);

    return {
      destroy() {
        node.removeEventListener('click', closeOnLink);
      },
    };
  }

  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  });
</script>

<Dialog.Root bind:open={isOpen}>
  <Dialog.Trigger 
    class="search-trigger border-none bg-none cursor-pointer flex justify-center p-1 text-black hover:text-gray-600 dark:text-white transition-all duration-200 hover:scale-105"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width="24"
      height="20"
      class="dark:fill-white"
    >
      <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
    </svg>
    <span class="sr-only">Open search (⌘/)</span>
  </Dialog.Trigger>

  <Dialog.Content class="max-w-2xl w-[90vw] max-h-[80vh] p-0 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <Dialog.Header class="px-6 pt-4">
      <Dialog.Title class="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Search
      </Dialog.Title>
    </Dialog.Header>
    
    <div class="px-6 pt-2 pb-4 max-h-[60vh] overflow-y-auto">
      <div id={searchId} class="search-container" use:pagefindContainer></div>
    </div>
  </Dialog.Content>
</Dialog.Root>
