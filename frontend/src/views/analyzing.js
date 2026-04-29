export function renderAnalyzing(container) {
  container.innerHTML = `
    <div class="text-center w-full max-w-md animate-fade-in">
      <div class="mb-8 relative h-1 bg-gray-800 w-full overflow-hidden">
        <div class="absolute top-0 left-0 h-full w-1/3 bg-accent animate-[slide_1s_ease-in-out_infinite]"></div>
      </div>
      <div id="analyzing-text" class="text-2xl font-light tracking-widest animate-pulse min-h-[40px]">
        CALCULATING VECTORS
      </div>
    </div>
  `;

  const messages = [
    "Detecting cognitive bias...",
    "Cross-checking behavioral patterns...",
    "Resolving internal contradictions...",
    "Mapping shadow archetypes...",
    "Finalizing identity matrix..."
  ];

  let i = 0;
  const textEl = container.querySelector('#analyzing-text');
  
  const interval = setInterval(() => {
    // Check if the element is still in the DOM
    if (!document.body.contains(textEl)) {
      clearInterval(interval);
      return;
    }
    textEl.textContent = messages[i];
    i = (i + 1) % messages.length;
  }, 600);

  // Return a cleanup function in case it's needed manually
  return () => clearInterval(interval);
}
