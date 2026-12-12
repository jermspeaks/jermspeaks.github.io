// Loads Pagefind's default UI from the index generated at build time
// (`pagefind --site dist`, see the `build` script) and mounts it in an element.
const BASE = "/pagefind/";

let assetsLoaded: Promise<void> | null = null;

function loadAssets(): Promise<void> {
  assetsLoaded ??= new Promise<void>((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${BASE}pagefind-ui.css`;
    document.head.append(link);

    const script = document.createElement("script");
    script.src = `${BASE}pagefind-ui.js`;
    script.onload = () => resolve();
    script.onerror = () => {
      assetsLoaded = null;
      reject(new Error("Pagefind index not found"));
    };
    document.head.append(script);
  });
  return assetsLoaded;
}

export async function mountPagefind(
  element: HTMLElement,
  options: Record<string, unknown> = {},
) {
  try {
    await loadAssets();
    new (window as any).PagefindUI({
      element,
      showImages: false,
      showSubResults: true,
      ...options,
    });
  } catch {
    // The index only exists after a production build.
    element.textContent =
      "Search is only available in a production build (npm run build, then npm run preview).";
  }
}
