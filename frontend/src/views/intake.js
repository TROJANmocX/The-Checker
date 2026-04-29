export function renderIntake(container, { name, dob, onSubmit }) {
  container.innerHTML = `
    <form id="intake-form" class="w-full max-w-md space-y-8 animate-fade-in">
      <div class="space-y-2">
        <label class="text-sm uppercase tracking-widest text-text-secondary" for="intake-name">
          Identify Yourself
        </label>
        <input
          id="intake-name"
          type="text"
          value="${name || ''}"
          placeholder="First Name"
          class="w-full bg-transparent border-b border-text-secondary text-3xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
          required
          autocomplete="given-name"
        />
      </div>

      <div class="space-y-2">
        <label class="text-sm uppercase tracking-widest text-text-secondary" for="intake-dob">
          Date of Birth (For Pattern Analysis)
        </label>
        <input
          id="intake-dob"
          type="date"
          value="${dob || ''}"
          class="w-full bg-transparent border-b border-text-secondary text-xl py-2 focus:outline-none focus:border-accent text-accent"
          required
        />
      </div>

      <button
        type="submit"
        class="w-full py-4 bg-bg-secondary border border-text-secondary text-text-primary font-bold tracking-widest hover:bg-text-secondary hover:text-bg-primary transition-colors mt-8 cursor-pointer"
      >
        BEGIN ANALYSIS
      </button>
    </form>
  `;

  container.querySelector('#intake-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#intake-name').value.trim();
    const dob = container.querySelector('#intake-dob').value;
    if (name && dob) {
      onSubmit({ name, dob });
    }
  });
}
