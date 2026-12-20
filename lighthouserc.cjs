// Lighthouse CI: mobile, simulated Slow 4G. Budgets from the project brief (section 10).
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm start',
      startServerReadyPattern: 'Ready',
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/programmes',
        'http://localhost:3000/programmes/master-of-education',
        'http://localhost:3000/faculties/education',
        'http://localhost:3000/admissions',
        'http://localhost:3000/contact',
        'http://localhost:3000/fees',
        'http://localhost:3000/gallery',
      ],
      numberOfRuns: 4, // assertions use the best run (lhci default), so more runs smooth out CI machine noise
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        // JS budget (130 KB, brotli like Cloudflare) is enforced by `pnpm budget`.
        'resource-summary:font:size': ['error', { maxNumericValue: 70000 }],
        'resource-summary:total:size': ['error', { maxNumericValue: 700000 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci' },
  },
}
