// Lighthouse CI: mobile, simulated Slow 4G. Budgets from the project brief (section 10).
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm start',
      startServerReadyPattern: 'Ready',
      url: ['http://localhost:3000/', 'http://localhost:3000/programmes'],
      numberOfRuns: 3,
      settings: { preset: 'perf' },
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
