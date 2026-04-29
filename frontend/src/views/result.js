import { getRelationshipAnalysis, getAnalyzePast } from '../utils/relationships.js';

export function renderResult(container, { result, onRetake }) {
  if (!result) return;

  const relationships = getRelationshipAnalysis(result.core, result.lifePath.number);
  const allTypes = [
    "The Architect", "The Strategist", "The Deep Thinker", "The Connector",
    "The Firestarter", "The Caregiver Leader", "The Executor", "The Independent Flame",
    "The Adaptive Human"
  ];

  // Helper function to safely join arrays
  const safeJoin = (val) => Array.isArray(val) ? val.join('') : (val || '');

  container.innerHTML = `
    <div class="w-full max-w-2xl py-12 animate-fade-in text-left">
      <div class="border border-text-secondary p-8 md:p-12 relative bg-bg-primary">
        <!-- Share Card Header -->
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-20"></div>

        <header class="mb-12 text-center">
          <div class="text-xs font-bold tracking-[0.3em] text-text-secondary mb-4">FINAL IDENTITY SYSTEM</div>
          <h1 class="text-4xl md:text-5xl font-bold text-accent tracking-tighter mb-4">${result.core?.name}</h1>
          <p class="text-lg text-text-secondary italic">"${result.core?.desc}"</p>
        </header>

        <div class="space-y-12">
          <!-- Secondary Layer -->
          <section class="flex flex-col md:flex-row md:items-baseline justify-between border-t border-gray-800 pt-6">
            <span class="text-xs uppercase tracking-widest text-text-secondary mb-2 md:mb-0">Secondary Flavor</span>
            <span class="text-xl font-medium text-text-primary">${result.secondary}</span>
          </section>

          <!-- Shadow Layer -->
          <section class="flex flex-col md:flex-row md:items-center justify-between border-t border-gray-800 pt-6">
            <div class="mb-4 md:mb-0 md:w-1/3">
              <span class="text-xs uppercase tracking-widest text-red-500/80 block">Shadow / Stress Mode</span>
            </div>
            <div class="text-left md:text-right md:w-2/3">
              <span class="text-xl font-medium text-text-primary block">${result.shadow?.mode}</span>
              <span class="text-sm text-text-secondary block mt-1">${result.shadow?.desc}</span>
              <span class="text-xs text-red-400/60 block mt-2 italic">“${result.shadow?.trigger}”</span>
            </div>
          </section>

          <!-- Actionable Direction Layer -->
          <section class="border-t border-gray-800 pt-8 mt-4">
            <div class="bg-bg-secondary/30 p-6 border border-text-secondary/20 text-center">
              <span class="text-xs uppercase tracking-widest text-accent mb-2 block">Your Directive</span>
              <p class="text-lg font-light text-text-primary">
                ${result.core?.direction}
              </p>
            </div>
          </section>

          <!-- RELATIONSHIP & LIFE DYNAMICS -->
          <section class="border-t border-gray-800 pt-10">
            <header class="text-center mb-8">
              <div class="text-xs font-bold tracking-[0.3em] text-accent mb-2">RELATIONSHIP & LIFE DYNAMICS</div>
              <p class="text-sm text-text-secondary italic">Read this when you’re being honest with yourself.</p>
            </header>

            <div class="space-y-8">
              <!-- Mistook For Love -->
              <div class="bg-gray-900 border border-gray-800 p-6 text-center">
                <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Hard Truth</span>
                <p class="text-lg italic text-text-primary">"${relationships.mistookForLove}"</p>
              </div>

              <!-- Compatibility Heat Map -->
              ${relationships.heatMap ? `
                <div class="grid grid-cols-2 gap-4 border-t border-gray-800 pt-6">
                  <div class="text-center">
                    <span class="text-xs uppercase text-text-secondary">Chemistry Need</span>
                    <p class="font-bold text-accent">${relationships.heatMap.chemistry}</p>
                  </div>
                  <div class="text-center">
                    <span class="text-xs uppercase text-text-secondary">Stability Need</span>
                    <p class="font-bold text-accent">${relationships.heatMap.stability}</p>
                  </div>
                  <div class="text-center">
                    <span class="text-xs uppercase text-text-secondary">Communication</span>
                    <p class="font-bold text-accent">${relationships.heatMap.communication}</p>
                  </div>
                  <div class="text-center">
                    <span class="text-xs uppercase text-text-secondary">Direction</span>
                    <p class="font-bold text-accent">${relationships.heatMap.direction}</p>
                  </div>
                </div>
              ` : ''}

              <!-- Trigger Awareness -->
              <div class="border border-red-900/30 bg-red-900/10 p-6">
                <span class="text-xs uppercase tracking-widest text-red-400 block mb-4">Trigger Awareness</span>
                <ul class="space-y-2">
                  ${safeJoin(relationships.triggers?.map(t => `
                    <li class="text-sm text-text-primary flex items-start gap-2">
                      <span class="text-red-500">⚠</span> ${t}
                    </li>
                  `))}
                </ul>
              </div>

              <div>
                <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">Your Dating Pattern</span>
                <p class="text-md text-text-primary leading-relaxed">${relationships.pattern}</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span class="text-xs uppercase tracking-widest text-green-500/80 block mb-2">What You Actually Need</span>
                  <ul class="text-sm text-text-primary space-y-1 list-disc list-inside opacity-90">
                    ${Array.isArray(relationships.needs) ? relationships.needs.map(n => `<li>${n}</li>`).join('') : `<li>${relationships.needs}</li>`}
                  </ul>
                </div>
                <div>
                  <span class="text-xs uppercase tracking-widest text-red-500/80 block mb-2">Your Red Flag</span>
                  <p class="text-sm text-text-primary opacity-90">${relationships.redFlag}</p>
                </div>
              </div>

              <!-- WHY THIS DIDN'T WORK -->
              <div class="border-t border-gray-800 pt-8">
                <span class="text-xs uppercase tracking-widest text-accent mb-4 block text-center">Why It Didn't Work (Analysis)</span>
                <div class="flex flex-col gap-4">
                  <select
                    id="ex-type-select"
                    class="w-full bg-bg-secondary border border-gray-700 text-sm p-3 text-text-primary focus:border-accent outline-none"
                  >
                    <option value="">Select Their Type (Guess if needed)...</option>
                    ${allTypes.map(t => `<option value="${t}">${t}</option>`).join('')}
                  </select>

                  <div id="past-analysis-container" class="hidden bg-bg-secondary p-4 border border-text-secondary/30 animate-fade-in">
                    <p id="past-analysis-text" class="text-sm md:text-base font-medium text-text-primary leading-relaxed"></p>
                  </div>
                </div>
              </div>

              <div class="bg-gray-900/40 p-6 border-l-2 border-accent mt-6">
                <span class="text-xs uppercase tracking-widest text-accent block mb-2">Life Path ${result.lifePath.number} × Dating</span>
                <p class="text-md italic text-text-secondary">${relationships.lifePathInsight}</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">Best Match Energy</span>
                  <div class="flex flex-wrap gap-2">
                    ${safeJoin(relationships.compatible.map(c => `<span class="text-xs bg-green-900/20 text-green-200/80 px-2 py-1 rounded border border-green-900/30">${c}</span>`))}
                  </div>
                </div>
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">Heartbreak Risk</span>
                  <div class="flex flex-wrap gap-2">
                    ${safeJoin(relationships.heartbreak.map(c => `<span class="text-xs bg-red-900/20 text-red-200/80 px-2 py-1 rounded border border-red-900/30">${c}</span>`))}
                  </div>
                </div>
              </div>

              <!-- Pattern Timeline -->
              <div class="border border-gray-800 p-6">
                <span class="text-xs uppercase tracking-widest text-text-secondary block mb-4 text-center">Your Relationship Cycle</span>
                <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm relative">
                  <div class="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gray-800 -z-10"></div>
                  ${safeJoin(relationships.timeline?.map(step => `<div class="bg-bg-primary border border-gray-700 px-3 py-1 rounded text-text-primary text-xs z-10">${step}</div>`))}
                </div>
              </div>

              <!-- Love Language Reality Check -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900/20 p-6 border border-gray-800/50">
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">What You Think You Give</span>
                  <p class="font-bold text-accent">${relationships.loveLanguage?.give}</p>
                </div>
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Reality</span>
                  <p class="text-sm text-text-primary italic opacity-90">${relationships.loveLanguage?.reality}</p>
                </div>
              </div>

              <!-- Career Conflict -->
              <div class="bg-red-900/5 border-l-4 border-red-900/40 p-4">
                <span class="text-xs uppercase tracking-widest text-text-secondary block mb-1">Career × Love Conflict</span>
                <p class="text-sm text-text-primary">${relationships.careerConflict}</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-800 pt-8">
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">
                    Rebound Risk: 
                    <span class="${relationships.rebound?.risk === 'High' || relationships.rebound?.risk === 'Very High' ? 'text-red-500' : 'text-accent'}">
                      ${relationships.rebound?.risk}
                    </span>
                  </span>
                  <p class="text-sm text-text-primary opacity-80">${relationships.rebound?.sign}</p>
                </div>
                <div>
                  <span class="text-xs uppercase tracking-widest text-text-secondary block mb-2">The Quiet Match</span>
                  <p class="text-md text-text-primary font-medium">${relationships.quietMatch}</p>
                  <p class="text-xs text-text-secondary italic mt-1">${relationships.quietMatchDesc}</p>
                </div>
              </div>

              <div class="pt-6 text-center">
                <p class="text-lg font-secondary italic text-accent opacity-90">
                  "${relationships.lateNightTruth}"
                </p>
              </div>
            </div>
          </section>

          <!-- Numerology Basic -->
          <section class="flex flex-col items-center border-t border-gray-800 pt-10 pb-4">
            <span class="text-xs uppercase tracking-widest text-text-secondary mb-4">Life Path ${result.lifePath.number} Meaning</span>
            <div class="text-center">
              <p class="text-xl text-accent font-light opacity-60">${result.lifePath.meaning}</p>
            </div>
          </section>
        </div>

        <footer class="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-xs text-gray-600">ID: ${result.id}</div>

          <div class="flex gap-6">
            <button id="logout-btn" class="text-xs uppercase tracking-widest text-red-500/80 hover:text-red-400 transition-colors">
              LOGOUT
            </button>
            <button id="share-btn" class="text-xs uppercase tracking-widest hover:text-accent transition-colors">
              SHARE RESULT
            </button>
            <button id="retake-btn" class="text-xs uppercase tracking-widest hover:text-accent transition-colors">
              RUN NEW CHECK
            </button>
          </div>
        </footer>
      </div>
    </div>
  `;

  // Event Listeners
  const logoutBtn = container.querySelector('#logout-btn');
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('checker_token');
    localStorage.removeItem('checker_result');
    window.location.reload();
  });

  const shareBtn = container.querySelector('#share-btn');

  shareBtn.addEventListener('click', () => {
    const text = `THE CHECKER ANALYSIS\n\nCORE: ${result.core?.name}\nSECONDARY: ${result.secondary}\nSHADOW: ${result.shadow?.mode}\nDIRECTION: ${result.core?.direction}\n\nRunning the check on myself: [URL]`;
    navigator.clipboard.writeText(text);
    shareBtn.textContent = 'COPIED TO CLIPBOARD';
    setTimeout(() => { shareBtn.textContent = 'SHARE RESULT'; }, 2000);
  });

  const retakeBtn = container.querySelector('#retake-btn');
  retakeBtn.addEventListener('click', onRetake);

  const selectEl = container.querySelector('#ex-type-select');
  const pastAnalysisContainer = container.querySelector('#past-analysis-container');
  const pastAnalysisText = container.querySelector('#past-analysis-text');

  selectEl.addEventListener('change', (e) => {
    const type = e.target.value;
    if (type) {
      const pastAnalysis = getAnalyzePast(result.core?.name, type);
      pastAnalysisText.textContent = `"${pastAnalysis}"`;
      pastAnalysisContainer.classList.remove('hidden');
    } else {
      pastAnalysisContainer.classList.add('hidden');
    }
  });
}
