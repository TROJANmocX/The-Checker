export function renderLogin(container, { onLogin }) {
  container.innerHTML = `
    <form id="login-form" class="w-full max-w-md space-y-8 animate-fade-in flex flex-col justify-center" style="min-height:50vh">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold tracking-tighter uppercase mb-2">ACCESS TERMINAL</h1>
        <p class="text-text-secondary tracking-widest text-sm">IDENTIFY YOURSELF TO PROCEED</p>
      </div>

      <div id="login-error" class="hidden bg-red-900/50 border border-red-500 text-red-200 p-3 rounded text-center text-sm"></div>

      <div class="space-y-2">
        <label class="text-sm uppercase tracking-widest text-text-secondary" for="login-username">Username</label>
        <input
          id="login-username"
          type="text"
          placeholder="Enter username"
          class="w-full bg-transparent border-b border-text-secondary text-2xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
          required
          autocomplete="username"
        />
      </div>

      <div class="space-y-2">
        <label class="text-sm uppercase tracking-widest text-text-secondary" for="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          placeholder="Enter password"
          class="w-full bg-transparent border-b border-text-secondary text-2xl py-2 focus:outline-none focus:border-accent text-accent placeholder-gray-700"
          required
          autocomplete="current-password"
        />
      </div>

      <button
        id="login-btn"
        type="submit"
        class="w-full py-4 bg-bg-secondary border border-text-secondary text-text-primary font-bold tracking-widest hover:bg-text-secondary hover:text-bg-primary transition-colors mt-8 cursor-pointer"
      >
        LOGIN
      </button>

      <p class="text-center text-xs text-text-secondary mt-4 opacity-50">Hint: admin / password</p>
    </form>
  `;

  const form = container.querySelector('#login-form');
  const errorBox = container.querySelector('#login-error');
  const btn = container.querySelector('#login-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = container.querySelector('#login-username').value.trim();
    const password = container.querySelector('#login-password').value;

    errorBox.classList.add('hidden');
    btn.textContent = 'AUTHENTICATING...';
    btn.disabled = true;

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem('checker_token', data.token);
        onLogin();
      } else {
        errorBox.textContent = data.message || 'Invalid credentials';
        errorBox.classList.remove('hidden');
        btn.textContent = 'LOGIN';
        btn.disabled = false;
      }
    } catch {
      errorBox.textContent = 'Server error. Please try again.';
      errorBox.classList.remove('hidden');
      btn.textContent = 'LOGIN';
      btn.disabled = false;
    }
  });
}
