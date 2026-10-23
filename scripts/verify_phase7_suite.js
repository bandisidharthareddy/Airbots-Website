const http = require('http');

async function testRoutes() {
  console.log('=== VERIFYING PHASE 7 ERROR SUITE & CADRE ECOSYSTEM ===\n');

  const routes = [
    { path: '/telemetry/errors', expected: 200, label: '12-State Error Harness Page' },
    { path: '/cadre-intake', expected: 200, label: 'Cadre Intake (Locked Notice & Candidate Workspace)' },
    { path: '/api/cadre-intake/candidate-tasks', expected: 200, label: 'Candidate Tasks API' },
    { path: '/api/portal/cadre-applications', expected: 200, label: 'Reviewer Applications API' },
  ];

  for (const r of routes) {
    await new Promise((resolve) => {
      http.get('http://localhost:3000' + r.path, (res) => {
        const pass = res.statusCode === r.expected;
        console.log(`${pass ? '✓ PASS' : '✗ FAIL'} [${res.statusCode}] ${r.label} (${r.path})`);
        resolve();
      }).on('error', (err) => {
        console.log(`✗ FAIL [ERROR] ${r.label}: ${err.message}`);
        resolve();
      });
    });
  }

  // Verify POST to /api/cadre-intake is strictly blocked with 403
  await new Promise((resolve) => {
    const postReq = http.request(
      'http://localhost:3000/api/cadre-intake',
      { method: 'POST', headers: { 'Content-Type': 'application/json' } },
      (res) => {
        const pass = res.statusCode === 403;
        console.log(`${pass ? '✓ PASS' : '✗ FAIL'} [${res.statusCode}] Cadre Intake Public Registration Blocked (Expected 403)`);
        resolve();
      }
    );
    postReq.write(JSON.stringify({ name: 'Late Candidate' }));
    postReq.end();
  });

  console.log('\n=== VERIFICATION COMPLETE ===');
}

testRoutes();
