export function renderLanding(container, { onStart }) {
  container.innerHTML = `
    <div class="text-center max-w-2xl animate-fade-in relative pt-12">
      <button id="logout-btn" class="absolute top-0 right-0 text-xs text-text-secondary hover:text-red-500 uppercase tracking-widest cursor-pointer transition-colors">
        LOGOUT
      </button>
      <h1 class="text-6xl font-bold tracking-tighter mb-6 text-accent">THE CHECKER</h1>
      <p class="text-xl text-text-secondary mb-12">
        The only personality test that tells you the hard truth.<br />
        No letters. No astrology. Just who you actually are.
      </p>
      <button
        id="start-btn"
        class="px-8 py-4 bg-accent text-bg-primary font-bold text-lg tracking-widest hover:scale-105 transition-transform cursor-pointer"
      >
        RUN THE CHECK
      </button>
    </div>
  `;

  container.querySelector('#start-btn').addEventListener('click', onStart);
  container.querySelector('#logout-btn').addEventListener('click', () => {
    localStorage.removeItem('checker_token');
    localStorage.removeItem('checker_result');
    window.location.reload();
  });
}
